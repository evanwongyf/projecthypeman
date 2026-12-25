import digitsUrl from '../lessons/lx-digits.woff2?url'
import minusUrl from '../lessons/lx-minus.woff2?url'
import qtypesJson from './worksheet-qtypes.json'
import { renderFigure } from './worksheet-figs'
import { blockHtml, englishCss, inline, optionsHtml, questionTextHtml, type EBlock } from './english'

export type QType = 'mcq' | 'short' | 'long'
export type Difficulty = 'easy' | 'medium' | 'hard'

export type SpecRow = { chapter: string; chapterPart: string; concept: string; type: QType; difficulty: Difficulty; /** A reference question to write a close variant of. */ uid?: string }
export type SpecPart = { label: string; type: QType | 'mixed'; count: number; rows: SpecRow[]; /** English: copied from a TSS book section or a STELLAR learning sheet. */ source?: 'tss' | 'stellar'; /** English: the TSS chapter, or the STELLAR sheet type. */ chapter?: string; /** English: the TSS section or STELLAR sheet (or a question UID in it) to model the section on. */ ref?: string }
export type WorksheetSpec = {
  level: string
  mode: 'topic' | 'mixed' | 'custom'
  topics: string[]
  difficulty: Difficulty | 'mixed'
  /** Several chapters: a difficulty for each chapter, overriding `difficulty` for its questions. */
  topicDifficulty?: Record<string, Difficulty>
  parts: SpecPart[]
  notes: string
  /** Draw diagrams where questions call for them (default on). */
  diagrams?: boolean
  /** Print marks and the score box (default on). */
  marks?: boolean
  /** Typeface of the printout: the house pixel font, Arial or Calibri. */
  font?: WorksheetFont
  /** A box round each question. Unset: boxed for maths, open for English. */
  boxes?: boolean
  /** The subtitle line under the title in the worksheet's header (default on). */
  showSubtitle?: boolean
  /** The blanks under the header. Any left unset are printed. */
  fields?: HeaderFields
  /** The school logo from Settings, in the header (default on, when there is one). */
  logo?: boolean
  /** Maths (the default) or English, written from the TSS books. */
  subject?: 'maths' | 'english'
}

export type Step = { left: string; right: string; why: string }
export type Sub = { label: string; text: string; marks: number; answer: string; steps: Step[] }
export type Question = {
  type: QType
  concept: string
  text: string
  marks: number
  options: string[]
  correctOption: number
  workingLines: number
  subparts: Sub[]
  answer: string
  steps: Step[]
  /** An SVG the question needs, or empty. Older worksheets have none. */
  diagram?: string
  diagramSize?: 'none' | 'small' | 'medium' | 'large'
  /** English: why the answer is right, for the answer key. */
  explanation?: string
}
export type Worksheet = { subject?: 'english'; parts: { label: string; /** English: the kind of section, e.g. Grammar Cloze. */ title?: string; instructions: string; questions: Question[]; /** English: the passage, word box, notice or table the questions share. */ stimulus?: EBlock[] }[] }

export type ChatMessage = { role: 'user' | 'assistant'; text: string; at: string }
export type WorksheetJob = {
  id: string
  status: 'pending' | 'running' | 'done' | 'error'
  task?: 'generate' | 'edit'
  projectName?: string
  title?: string
  subtitle?: string
  createdAt?: string
  updatedAt?: string
  spec?: WorksheetSpec
  worksheet?: Worksheet
  chat?: ChatMessage[]
  versions?: { at: string; note: string }[]
  error?: string
  startedAt?: string
  finishedAt?: string
}
export type ProjectEntry = {
  id: string
  projectName: string
  title: string
  subtitle?: string
  status: string
  updatedAt: string
  createdAt?: string
  level?: string
  subject?: string
  questions?: number
}

export const LEVELS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'] as const

export const CHAPTERS: Record<(typeof LEVELS)[number], string[]> = {
  P1: ['Numbers up to 20', 'Number Bonds', 'Addition and Subtraction within 20', 'Ordinal Numbers and Position', 'Numbers up to 100', 'Addition and Subtraction within 100', 'Multiplication and Division', 'Money', 'Length', 'Time', '2D Shapes', 'Picture Graphs'],
  P2: ['Numbers up to 1000', 'Addition and Subtraction', 'Multiplication and Division', 'Fractions', 'Money', 'Length', 'Mass', 'Volume of Liquid', 'Time', '2D and 3D Shapes', 'Picture Graphs'],
  P3: ['Numbers to 10 000', 'Addition and Subtraction', 'Multiplication and Division', 'Fractions', 'Money', 'Length, Mass and Volume', 'Time', 'Area and Perimeter', 'Angles', 'Perpendicular and Parallel Lines', 'Bar Graphs'],
  P4: ['Numbers up to 100 000', 'Factors and Multiples', 'Four Operations: Multiplication and Division', 'Mixed Numbers and Improper Fractions', 'Fraction of a Set', 'Decimals up to 3 Decimal Places', 'Four Operations on Decimals', 'Area and Perimeter', 'Angles', 'Rectangle and Square', 'Line Symmetry', 'Nets', 'Tables, Line Graphs and Pie Charts'],
  P5: ['Numbers to 10 Million and Order of Operations', 'Fractions: Four Operations', 'Decimals and Conversion of Units', 'Percentage', 'Rate', 'Area of Triangle', 'Volume of Cube and Cuboid', 'Angles on Lines and at a Point', 'Properties of Triangles', 'Parallelogram, Rhombus and Trapezium'],
  P6: ['Fractions: Division', 'Percentage', 'Ratio', 'Algebra', 'Area and Circumference of Circle', 'Volume of Cube and Cuboid', 'Special Quadrilaterals', 'Average'],
}

/** Question types per chapter, sorted from the assessment books (scripts/av1/categorise.mjs). */
export type QTypeInfo = { name: string; description: string; count: number }
const QTYPES = qtypesJson as Record<string, Record<string, QTypeInfo[]>>
export const qtypes = (level: string, chapter: string): QTypeInfo[] => QTYPES[level]?.[chapter] ?? []

export const TYPE_LABEL:Record<QType | 'mixed', string> = { mcq: 'Multiple choice', short: 'Short answer', long: 'Long answer', mixed: 'Mixed' }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** [a/b] and [w a/b] become stacked fractions; everything else is escaped text. */
function fr(s: string): string {
  // A fraction keeps the bracket or stop after it on its own line: "(Take π = 22/7)" never breaks before ")".
  return esc(s).replace(/(\d) : (?=\d)/g, '$1\u00a0:\u00a0').replace(/(\(?)\[(\d+ )?(\d+)\/(\d+)\]([)\].,;:?!%]*)/g, (_, pre: string, w: string | undefined, a: string, b: string, post: string) => {
    const f = `<span class="fr"><span>${a}</span><span>${b}</span></span>`
    const body = w ? `${w.trim()}${f}` : f
    return pre || post || w ? `<span class="mx">${pre}${body}${post}</span>` : f
  })
}

/** Consecutive "=" steps share one table so every "=" lines up; sentences break the run. */
function stepsHtml(steps: Step[]): string {
  const out: string[] = []
  let rows: string[] = []
  const flush = () => {
    if (rows.length) out.push(`<table class="eq">${rows.join('')}</table>`)
    rows = []
  }
  for (const s of steps) {
    const why = s.why.trim() ? `<td class="w">${fr(s.why)}</td>` : '<td class="w"></td>'
    if (s.right.trim()) {
      // One "=" per line: a chained right side ("5 × 8 = 40") carries on below.
      const chain = s.right.split(/\s=\s/).map((x) => x.trim()).filter(Boolean)
      chain.forEach((r, i) =>
        rows.push(`<tr><td class="l">${i ? '' : fr(s.left)}</td><td class="e">=</td><td class="r">${fr(r)}</td>${i ? '<td class="w"></td>' : why}</tr>`)
      )
    } else {
      flush()
      out.push(`<div class="kt"><span>${fr(s.left)}</span>${s.why.trim() ? `<span class="why">${fr(s.why)}</span>` : ''}</div>`)
    }
  }
  flush()
  return out.join('')
}


/** The most a diagram may take up on the page, by its size, in mm. */
const DIAGRAM_BOX = { small: [80, 56], medium: [110, 72], large: [150, 95] } as const
const SVG_TAGS = new Set(['svg', 'g', 'line', 'polyline', 'polygon', 'rect', 'circle', 'ellipse', 'path', 'text', 'tspan', 'title'])
const SVG_ATTRS = /^(viewBox|x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|width|height|points|d|fill|stroke|stroke-width|stroke-dasharray|stroke-linecap|stroke-linejoin|fill-opacity|stroke-opacity|opacity|font-size|font-weight|font-style|font-family|text-anchor|dominant-baseline|transform|xmlns)$/

/**
 * The writer's SVG, cleaned and sized: only drawing elements and plain
 * attributes survive, and it is scaled to fit its size box without
 * changing shape, centred under the question.
 */
/** A kit figure laid out in mm, so it prints at its own size; '' when it cannot be drawn. */
function specHtml(spec: unknown, size: string | undefined, maxH = 62): string {
  const svg = renderFigure(spec, size)
  const m = /data-w="([\d.]+)" data-h="([\d.]+)"/.exec(svg)
  if (!svg || !m) return ''
  const w = Number(m[1])
  const h = Number(m[2])
  const k = Math.min(1, 150 / w, maxH / h)
  return `<div class="diagram">${svg.replace('<svg ', `<svg style="width:${(w * k).toFixed(1)}mm;height:${(h * k).toFixed(1)}mm" `)}</div>`
}

function diagramHtml(q: Question): string {
  const src = (q.diagram ?? '').trim()
  if (!src || q.diagramSize === 'none') return ''
  // A diagram description: drawn by the figure kit, laid out in mm, so it prints at its own size.
  if (src.startsWith('{')) {
    let spec: unknown
    try {
      spec = JSON.parse(src)
    } catch {
      return ''
    }
    // An MCQ gets a third of a page, so its figure is kept short.
    return specHtml(spec, q.diagramSize, q.type === 'mcq' ? 36 : 62)
  }
  if (typeof DOMParser === 'undefined') return ''
  const doc = new DOMParser().parseFromString(src, 'image/svg+xml')
  const svg = doc.documentElement
  if (svg.nodeName !== 'svg' || doc.getElementsByTagName('parsererror').length) return ''
  const clean = (el: Element) => {
    for (const child of [...el.children]) {
      if (!SVG_TAGS.has(child.nodeName)) child.remove()
      else clean(child)
    }
    for (const a of [...el.attributes]) if (!SVG_ATTRS.test(a.name) || /url\(|javascript:/i.test(a.value)) el.removeAttribute(a.name)
  }
  clean(svg)
  let [, , w, h] = (svg.getAttribute('viewBox') ?? '').split(/[\s,]+/).map(Number)
  if (!(w > 0 && h > 0)) {
    w = Number(svg.getAttribute('width')) || 300
    h = Number(svg.getAttribute('height')) || 200
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
  }
  svg.removeAttribute('width')
  svg.removeAttribute('height')
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  const [maxW, maxH] = DIAGRAM_BOX[q.diagramSize && q.diagramSize in DIAGRAM_BOX ? (q.diagramSize as keyof typeof DIAGRAM_BOX) : 'medium']
  // Big enough that its labels (13-16 units) print at about 10pt or more, never wider than the question or taller than 110mm.
  const width = Math.min(170, (110 * w) / h, Math.max(Math.min(maxW, (maxH * w) / h), w * 0.24))
  svg.setAttribute('style', `width:${width.toFixed(1)}mm;height:${((width * h) / w).toFixed(1)}mm`)
  return `<div class="diagram">${new XMLSerializer().serializeToString(svg)}</div>`
}

/**
 * One question as it prints (text, fractions, diagram, options), without its
 * number, marks or answer lines: for showing a question outside a worksheet,
 * such as a References card. Style it with the .ref-paper rules in index.css.
 */
/** A printed figure as an image, at print size (mm). */
type FigImage = { src: string; w: number; h: number; at?: number }
const figImg = (f: FigImage, maxMm?: number) =>
  `<img class="rq-img" src="${esc(f.src)}" alt="" loading="lazy" style="width:${Math.min(f.w, maxMm ?? f.w)}mm;aspect-ratio:${f.w}/${f.h}">`

/**
 * Where each printed figure goes. Picture options (as many figures as options, or one more for the question's own)
 * take the last ones. The rest go to the text's markers: by `at`, else by [FIG n], else in order with any extra
 * at the first marker; no marker at all puts them after the first paragraph (-1).
 */
function placeFigs(figs: FigImage[], nOptions: number, markers: (string | undefined)[]) {
  const optFigs = nOptions > 1 && (figs.length === nOptions || figs.length === nOptions + 1) ? figs.slice(figs.length - nOptions) : null
  const own = optFigs ? figs.slice(0, figs.length - nOptions) : figs
  const at = new Map<number, FigImage[]>()
  const put = (m: number, f: FigImage) => at.set(m, [...(at.get(m) ?? []), f])
  if (!markers.length) own.forEach((f) => put(-1, f))
  else if (own.some((f) => f.at)) own.forEach((f) => put(Math.min((f.at ?? 1) - 1, markers.length - 1), f))
  else if (markers.every((n) => n && Number(n) <= own.length)) {
    const used = new Set(markers.map(Number))
    markers.forEach((n, m) => put(m, own[Number(n) - 1]))
    own.forEach((f, i) => used.has(i + 1) || put(markers.length - 1, f))
  } else {
    const extra = Math.max(0, own.length - markers.length)
    own.forEach((f, i) => put(Math.max(0, i - extra), f))
  }
  return { optFigs, at }
}

export function questionPreviewHtml(q: { text: string; options: string[]; diagram?: string; diagramSize?: Question['diagramSize']; number?: string; figs?: FigImage[] }): string {
  if (q.figs?.length) return figsPreviewHtml(q as typeof q & { figs: FigImage[] })
  const opts = q.options.length ? `<div class="opts">${q.options.map((o, i) => `<span><b>(${i + 1})</b> ${fr(o)}</span>`).join('')}</div>` : ''
  // The figure, whole or split: a column "group" can be placed piece by piece with [FIG 1], [FIG 2]… in the text.
  let spec: Record<string, unknown> | null = null
  try {
    const src = (q.diagram ?? '').trim()
    if (src.startsWith('{') && q.diagramSize !== 'none') spec = JSON.parse(src)
  } catch {
    spec = null
  }
  const pieces = spec?.kind === 'group' && spec.direction === 'column' && Array.isArray(spec.items) ? (spec.items as Record<string, unknown>[]) : null
  const used = new Set<string>()
  const figAt = (n: string | undefined): string => {
    used.add(n ?? 'all')
    if (n && pieces) {
      const it = pieces[Number(n) - 1]
      const fig = it && typeof it === 'object' && it.figure && typeof it.figure === 'object' ? it.figure : it
      return fig ? specHtml(fig, q.diagramSize, 90) : ''
    }
    return diagramHtml(q as Question)
  }
  const text = q.text.replace(/\r/g, '').replace(/[\ufb00-\ufb06]/g, (c) => c.normalize('NFKC'))
  const rows = text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const fig = /^\[FIG(?:URE)?\s*(\d+)?\]$/i.exec(line)
      if (fig) return figAt(fig[1])
      const mk = /\s*\[(\d+)\]$/.exec(line)
      const body = mk ? line.slice(0, mk.index) : line
      const marks = mk ? `<span class="rq-m">[${mk[1]}]</span>` : ''
      const part = /^\(([a-z]|[ivx]+)\)\s*/i.exec(body)
      return part
        ? `<div class="rq-part"><b>(${esc(part[1])})</b><span>${fr(body.slice(part[0].length))}</span>${marks}</div>`
        : `<div class="rq-p"><span>${fr(body)}</span>${marks}</div>`
    })
  // Text with no marker (older reads): the figure goes after the first paragraph, as most books print it.
  if (!used.size && spec !== null) rows.splice(Math.min(1, rows.length), 0, figAt(undefined))
  else if (!used.size && (q.diagram ?? '').trim()) rows.push(diagramHtml(q as Question))
  const num = q.number ? `<span class="rq-n">${esc(q.number.replace(/\(.*$/, ''))}.</span>` : ''
  return `<div class="rq">${num}<div class="rq-body">${rows.join('')}${opts}</div></div>`
}

/** One line of a question's text: a paragraph, or a part "(a) …", with its marks on the right. */
function textRowHtml(line: string): string {
  const mk = /\s*\[(\d+)\]$/.exec(line)
  const body = mk ? line.slice(0, mk.index) : line
  const marks = mk ? `<span class="rq-m">[${mk[1]}]</span>` : ''
  const part = /^\(([a-z]|[ivx]+)\)\s*/i.exec(body)
  return part
    ? `<div class="rq-part"><b>(${esc(part[1])})</b><span>${fr(body.slice(part[0].length))}</span>${marks}</div>`
    : `<div class="rq-p"><span>${fr(body)}</span>${marks}</div>`
}

/** A question whose figures are images cut from the printed page. */
function figsPreviewHtml(q: { text: string; options: string[]; number?: string; figs: FigImage[] }): string {
  const lines = q.text
    .replace(/\r/g, '')
    .replace(/[ﬀ-ﬆ]/g, (c) => c.normalize('NFKC'))
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
  const MARK = /^\[FIG(?:URE)?\s*(\d+)?\](?:\s*\[(\d+)\])?$/i
  const markers = lines.flatMap((l) => {
    const m = MARK.exec(l)
    return m ? [m[1]] : []
  })
  const { optFigs, at } = placeFigs(q.figs, q.options.length, markers)
  const group = (fs: FigImage[] | undefined, marks?: string) =>
    fs?.length ? `<div class="rq-figs">${fs.map((f) => figImg(f)).join('')}${marks ? `<span class="rq-m">[${marks}]</span>` : ''}</div>` : marks ? `<div class="rq-p"><span></span><span class="rq-m">[${marks}]</span></div>` : ''
  let m = 0
  const rows = lines.map((line) => {
    const mk = MARK.exec(line)
    return mk ? group(at.get(m++), mk[2]) : textRowHtml(line)
  })
  if (at.has(-1)) rows.splice(Math.min(1, rows.length), 0, group(at.get(-1)))
  const opts = q.options.length
    ? `<div class="opts${optFigs ? ' opts-figs' : ''}">${q.options.map((o, i) => `<span><b>(${i + 1})</b> ${optFigs ? figImg(optFigs[i], 80) : fr(o)}</span>`).join('')}</div>`
    : ''
  const num = q.number ? `<span class="rq-n">${esc(q.number.replace(/\(.*$/, ''))}.</span>` : ''
  return `<div class="rq">${num}<div class="rq-body">${rows.join('')}${opts}</div></div>`
}

/** The worksheet's own number font, for previews in the app. */
export const DIGITS_FONT_URL = digitsUrl

/** The stem of a question with parts: the parts are printed below it, so any copy of them in the text is cut off. */
function stemOf(q: Question): string {
  const first = q.subparts[0]
  if (!first) return q.text
  const flat = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim()
  const head = flat(first.text).slice(0, 12)
  let at = q.text.indexOf(`(${first.label})`)
  while (at >= 0) {
    if (flat(q.text.slice(at + first.label.length + 2)).startsWith(head)) return q.text.slice(0, at).trim()
    at = q.text.indexOf(`(${first.label})`, at + 1)
  }
  return q.text
}

function questionHtml(q: Question, n: number, marks: boolean): string {
  const opts =
    q.type === 'mcq' && q.options.length
      ? `<div class="opts">${q.options.map((o, i) => `<span><b>(${i + 1})</b> ${fr(o)}</span>`).join('')}</div>`
      : ''
  const subs = q.subparts.map((s) => `<div class="part"><b>(${esc(s.label)})</b> ${fr(s.text)} ${marks ? `<span class="pm">[${s.marks}]</span>` : ''}</div>`).join('')
  const lines = q.type === 'mcq' ? Math.min(3, Math.max(2, q.workingLines || 0)) : Math.min(16, Math.max(3, q.workingLines || 0, q.subparts.length * 4 + 2 * (q.subparts.length ? 1 : 0), q.type === 'long' ? 7 : 0))
  const ans =
    q.type === 'mcq'
      ? '<span class="ansline">ANS: ( &nbsp;&nbsp;&nbsp; )</span>'
      : q.subparts.length
        ? q.subparts.map((s) => `<span class="ansline"><b>(${esc(s.label)})</b> ANS: __________</span>`).join('')
        : '<span class="ansline">ANS: ______________</span>'
  // Share of an A4 page: three MCQs to a page, half a page for a one-part question, a whole page for two or more parts.
  const slot = q.type === 'mcq' ? '0.3333' : q.subparts.length >= 2 ? '1' : '0.5'
  return `<div class="q" data-slot="${slot}">
  <div class="qhead"><span class="qn">${String(n).padStart(2, '0')}</span>${marks ? `<span class="marks">[${q.marks}]</span>` : ''}</div>
  <div class="qtext">${q.type === 'mcq' ? `${diagramHtml(q).replace('class="diagram"', 'class="diagram side"')}${fr(stemOf(q))}` : `${fr(stemOf(q))}${diagramHtml(q)}`}${opts}${subs}</div>
  <div class="work" style="height:${(lines * 1.65).toFixed(2)}em"></div>
  <div class="ansrow">${ans}</div>
</div>`
}

function keyHtml(q: Question, n: number): string {
  const body = q.subparts.length
    ? q.subparts.map((s) => `<div class="kh">(${esc(s.label)})</div>${stepsHtml(s.steps)}<div class="kans"><b>ANS</b> (${esc(s.label)}) ${fr(s.answer)}</div>`).join('')
    : `${stepsHtml(q.steps)}<div class="kans"><b>ANS</b> ${fr(q.answer)}${q.type === 'mcq' && q.correctOption >= 0 ? `<span class="kopt">Option ${q.correctOption + 1}</span>` : ''}</div>`
  return `<div class="k"><div class="khead"><span class="qn">${String(n).padStart(2, '0')}</span><span class="kq">${fr(stemOf(q))}</span><span class="kc">${esc(q.concept)}</span></div>${body}</div>`
}

export type HeaderFields = { name?: boolean; class?: boolean; date?: boolean; score?: boolean; /** Blanks of the teacher's own, e.g. Register No. */ extra?: string[] }
/** At most this many blanks of the teacher's own, each this long. */
export const EXTRA_FIELDS = 3
export const EXTRA_FIELD_MAX = 24

/** How a worksheet is printed; every option is kept on the project's spec. */
export type PrintOpts = {
  marks?: boolean
  font?: WorksheetFont
  boxes?: boolean
  showSubtitle?: boolean
  fields?: HeaderFields
  /** Address of the school logo to print in the header, if any. */
  logo?: string
}

/** Where the school logo is served, versioned by when it was uploaded. */
export const logoUrl = (logoAt: string) => `${location.origin}/api/settings/logo?v=${encodeURIComponent(logoAt)}`

/** The print options a saved spec asks for; `logoAt` is the teacher's logo, from Settings. */
export const printOpts = (spec?: Partial<WorksheetSpec>, logoAt?: string): PrintOpts => ({
  marks: spec?.marks !== false,
  font: spec?.font,
  boxes: spec?.boxes,
  showSubtitle: spec?.showSubtitle !== false,
  fields: spec?.fields,
  logo: logoAt && spec?.logo !== false ? logoUrl(logoAt) : undefined,
})

/** The header: tag and title, the logo at the far end, and the subtitle line under them unless it is left out. */
const header = (tag: string, title: string, sub: string | null, logo?: string) =>
  `<header class="top"><div class="title"><span class="px">${esc(tag)}</span><span class="tt">${esc(title || 'WORKSHEET')}</span>${logo ? `<span class="logo"><img src="${esc(logo)}" alt=""></span>` : ''}</div>${sub === null ? '' : `<div class="sub">${esc(sub)}</div>`}</header>`

/** The blanks under the header, and the score box when marks are printed. Nothing at all when every one is off. */
function whoHtml(opts: PrintOpts, total: number): string {
  const f = opts.fields ?? {}
  const blank = (label: string, cls = '') => `<span${cls ? ` class="${cls}"` : ''}>${esc(label)} <i></i></span>`
  const items = [
    f.name !== false ? blank('NAME', 'name') : '',
    f.class !== false ? blank('CLASS') : '',
    f.date !== false ? blank('DATE') : '',
    ...(f.extra ?? []).map((x) => x.trim().slice(0, EXTRA_FIELD_MAX)).filter(Boolean).slice(0, EXTRA_FIELDS).map((x) => blank(x.toUpperCase())),
  ].filter(Boolean)
  const score = opts.marks !== false && f.score !== false
  if (!items.length && !score) return ''
  return `<div class="who"><div class="fields">${items.join('')}</div>${score ? `<span class="score"><b>SCORE</b><span class="out"><i></i>/ ${total}</span></span>` : ''}</div>`
}

/** The marks a question is worth: its own, or its parts' added up when it has none. */
export const marksOf = (q: Question) => q.marks || q.subparts.reduce((m, s) => m + (s.marks || 0), 0)

/**
 * The paper for item analysis: one entry per numbered question, with its full
 * marks and the concept it tests (an English question takes its section's kind).
 */
export function paperOf(ws: Worksheet): { marks: number; concept?: string }[] {
  return ws.parts.flatMap((p) =>
    p.questions.map((q) => {
      const concept = (q.concept || p.title || '').trim().slice(0, 80)
      // Item analysis needs full marks above 0; a question with none counts as 1.
      return { marks: Math.round(marksOf(q) * 100) / 100 || 1, ...(concept ? { concept } : {}) }
    }),
  )
}

/**
 * A worksheet's questions moved and removed by hand: for each section, in
 * order, which questions it now holds, as [section, question] in the
 * original. Sections left empty are dropped. Sections with a shared passage
 * (English) keep their questions as they are. The server applies the same
 * rules to its own copy, so a plan can only rearrange, never add.
 */
export type Arrangement = [number, number][][]

export function arrange(ws: Worksheet, plan: Arrangement): Worksheet {
  const parts = ws.parts
    .map((p, i) => (p.stimulus?.length ? p : { ...p, questions: (plan[i] ?? []).map(([s, q]) => ws.parts[s]?.questions[q]).filter((q): q is Question => !!q) }))
    .filter((p) => p.questions.length || p.stimulus?.length)
  return { ...ws, parts }
}

/** The arrangement a worksheet has before anything is moved. */
export const asArranged = (ws: Worksheet): Arrangement => ws.parts.map((p, s) => p.questions.map((_, q) => [s, q] as [number, number]))

/** The whole printable document: worksheet pages, then the answer key from a new page. */
export function worksheetHtml(ws: Worksheet, title: string, subtitle: string, tag: string, opts: PrintOpts = {}): string {
  if (ws.subject === 'english' || ws.parts.some((p) => p.stimulus?.length)) return englishWorksheetHtml(ws, title, subtitle, tag.replace(/MATHS/, 'ENGLISH'), opts)
  const showMarks = opts.marks !== false
  // Maths questions are boxed unless asked otherwise.
  const open = opts.boxes === false ? ' class="open"' : ''
  const total = ws.parts.reduce((n, p) => n + p.questions.reduce((m, q) => m + q.marks, 0), 0)
  let n = 0
  const parts = ws.parts
    .map((p) => {
      const qs = p.questions.map((q) => questionHtml(q, ++n, showMarks)).join('')
      const marks = p.questions.reduce((m, q) => m + q.marks, 0)
      return `<h2 class="sec"><span>${esc(p.label.toUpperCase())}</span> ${fr(p.instructions)}${showMarks ? ` <em>${marks} mark${marks === 1 ? '' : 's'}</em>` : ''}</h2>${qs}`
    })
    .join('')
  n = 0
  const keys = ws.parts.map((p) => `<h2 class="sec"><span>${esc(p.label.toUpperCase())}</span></h2>${p.questions.map((q) => keyHtml(q, ++n)).join('')}`).join('')
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title || 'Worksheet')}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&display=swap">
<style>${CSS.replace('DIGITS_URL', new URL(digitsUrl, location.href).href).replace('MINUS_URL', new URL(minusUrl, location.href).href)}</style>${fontCss(opts.font)}</head><body${open}>
<div class="flow" data-label="${esc((title || 'Worksheet').toUpperCase())}">
${header(tag, title, opts.showSubtitle === false ? null : subtitle || 'WORKSHEET', opts.logo)}
${whoHtml(opts, total)}
<div class="tip">▶ Show your working clearly, one step per line. Give fractions in their simplest form.</div>
${parts}
<div class="end">★ GAME OVER · CHECK YOUR ANSWERS ★</div>
</div>
<div class="flow key" data-label="${esc((title || 'Worksheet').toUpperCase())}">
${header(tag, title, 'ANSWER KEY · STEP BY STEP', opts.logo)}
<div class="tip">One step per line. Each "=" sits under the one above it. Notes on the right say why.</div>
${keys}
</div>
<div id="pages"></div>
<script>${PAGINATE}</script>
</body></html>`
}

export type WorksheetFont = 'pixel' | 'arial' | 'calibri'
export const WORKSHEET_FONTS: { id: WorksheetFont; label: string }[] = [
  { id: 'pixel', label: 'Pixel' },
  { id: 'arial', label: 'Arial' },
  { id: 'calibri', label: 'Calibri' },
]

/**
 * Arial or Calibri replace every face on the page, diagram labels included. The
 * pixel display face is drawn tiny (8px) because it is so wide, so those badges
 * grow back to a normal size in a plain font.
 */
function fontCss(font?: WorksheetFont): string {
  if (!font || font === 'pixel') return ''
  const face = font === 'calibri' ? "Calibri, Carlito, 'Segoe UI', Arial, sans-serif" : "Arial, 'Helvetica Neue', Helvetica, sans-serif"
  return `<style>
body, .px, .qn, .sec span, .end, .kh, .title .tt, .kans b, .diagram svg, .diagram svg text { font-family: ${face} !important; }
body { font-weight: 400; letter-spacing: 0; ${font === 'calibri' ? 'font-size: 12.5pt;' : ''} }
.title .px, .title .tt { font-size: 20px; font-weight: 700; letter-spacing: 0.02em; }
.qn, .sec span, .kh, .kans b { font-size: 10pt; font-weight: 700; }
.end { font-size: 10.5pt; font-weight: 700; }
.foot, .sub, .who { letter-spacing: 0.04em; }
</style>`
}

/**
 * Flows each part (worksheet, then answer key) onto fixed A4 pages, so the
 * preview shows exactly what prints, and numbers the pages of each part from 1.
 * A section heading never sits alone at the foot of a page.
 */
const PAGINATE = `(function () {
  // A block taller than a whole page: give up working space first, then scale it down, so nothing is cut off.
  function squeeze(el, body) {
    var work = el.querySelector('.work');
    if (work) {
      var over = body.scrollHeight - body.clientHeight;
      work.style.height = Math.max(30, work.offsetHeight - over) + 'px';
    }
    if (body.scrollHeight > body.clientHeight + 1) el.style.zoom = String(Math.max(0.5, (body.clientHeight - 4) / el.offsetHeight));
  }
  // On screen, pages shrink to fit a narrow window or preview; print is always true A4.
  function fit() {
    var first = document.querySelector('.page');
    if (!first) return;
    var z = Math.min(1, (document.documentElement.clientWidth - 24) / first.offsetWidth);
    document.documentElement.style.setProperty('--fit', String(z));
  }
  var FLOOR = 40;
  function workOf(el) { return el.querySelector ? el.querySelector('.work') : null; }
  function over(body) { return body.scrollHeight > body.clientHeight + 1; }
  // Questions fill set shares of a page (data-slot): pack them by share, then give each its share of the height as working space.
  function slotted(flow, newPage, body) {
    var used = 0;
    var bodies = [body];
    var closed = [];
    [].slice.call(flow.children).forEach(function (el) {
      var slot = parseFloat(el.getAttribute('data-slot') || '0');
      var work = workOf(el);
      if (work) work.style.height = FLOOR + 'px';
      var hasQ = !!body.querySelector('.q');
      if (slot && hasQ && used + slot > 1.01) {
        var last = body.lastElementChild;
        var carry = [];
        if (last && last.classList.contains('sec')) { body.removeChild(last); carry.push(last); }
        closed.push(body); body = newPage(); bodies.push(body); used = 0;
        carry.forEach(function (c) { body.appendChild(c); });
      }
      body.appendChild(el);
      if (over(body) && body.querySelector('.q') !== el && slot) {
        // Too tall for what is left of this page, even with the least working space: next page.
        body.removeChild(el);
        var last2 = body.lastElementChild;
        var carry2 = [];
        if (last2 && last2.classList.contains('sec')) { body.removeChild(last2); carry2.push(last2); }
        closed.push(body); body = newPage(); bodies.push(body); used = 0;
        carry2.forEach(function (c) { body.appendChild(c); });
        body.appendChild(el);
      }
      used += slot;
      if (over(body) && body.children.length === 1) squeeze(el, body);
    });
    bodies.forEach(function (b) {
      var qs = [].slice.call(b.querySelectorAll('.q[data-slot]'));
      if (!qs.length) return;
      var S = 0, content = 0;
      qs.forEach(function (q) { S += parseFloat(q.getAttribute('data-slot')); });
      // Height left for questions = their present height + the empty space below.
      var last = b.lastElementChild;
      var spare = b.clientHeight - (last.offsetTop + last.offsetHeight - b.offsetTop);
      qs.forEach(function (q) { content += q.offsetHeight; });
      var room = content + Math.max(0, spare);
      var want = qs.map(function (q) {
        var w = workOf(q);
        // A full page, or one closed because the next question did not fit, is filled; the last page keeps true shares.
        var share = room * parseFloat(q.getAttribute('data-slot')) / (closed.indexOf(b) >= 0 ? S : Math.max(1, S));
        return w ? Math.max(FLOOR, share - (q.offsetHeight - w.offsetHeight)) : 0;
      });
      // Never past the page: scale the extra working space down to what is free.
      var extra = 0;
      want.forEach(function (w) { if (w) extra += w - FLOOR; });
      var k = extra > 0 ? Math.min(1, Math.max(0, spare - 2) / extra) : 1;
      qs.forEach(function (q, i) { var w = workOf(q); if (w) w.style.height = (FLOOR + (want[i] - FLOOR) * k) + 'px'; });
    });
  }
  function placeEditBoxes() {
    [].slice.call(document.querySelectorAll('.e-ed')).forEach(function (row) {
      var t = row.querySelector('.t'), bx = row.querySelector('.bx'), floor = 0;
      var base = bx.getBoundingClientRect().top;
      [].slice.call(bx.children).forEach(function (b) {
        var m = t.querySelector('.e-ul[data-n="' + b.getAttribute('data-n') + '"]');
        var top = m ? m.getBoundingClientRect().bottom - base - b.offsetHeight + 6 : floor;
        top = Math.max(top, floor);
        b.style.top = top + 'px';
        floor = top + b.offsetHeight + 3;
      });
      bx.style.minHeight = floor + 'px';
    });
  }
  function paginate() {
    placeEditBoxes();
    var out = document.getElementById('pages');
    [].slice.call(document.querySelectorAll('.flow')).forEach(function (flow) {
      var key = flow.classList.contains('key');
      var pages = [];
      function newPage() {
        var p = document.createElement('section');
        p.className = 'page' + (key ? ' key' : '');
        var b = document.createElement('div');
        b.className = 'body';
        var f = document.createElement('div');
        f.className = 'foot';
        p.appendChild(b);
        p.appendChild(f);
        out.appendChild(p);
        pages.push(p);
        return b;
      }
      var body = newPage();
      if (!key && !flow.hasAttribute('data-plain')) {
        slotted(flow, newPage, body);
      } else [].slice.call(flow.children).forEach(function (el) {
        body.appendChild(el);
        if (body.scrollHeight <= body.clientHeight + 1) return;
        if (body.children.length === 1) { squeeze(el, body); return; }
        // Nearly fits: trade some working space (never below 12mm) rather than leave a half-empty page.
        var work = el.querySelector('.work');
        if (work) {
          var was = work.style.height;
          var over = body.scrollHeight - body.clientHeight;
          var floor = 45;
          if (work.offsetHeight - over >= floor) {
            work.style.height = (work.offsetHeight - over) + 'px';
            if (body.scrollHeight <= body.clientHeight + 1) return;
          }
          work.style.height = was;
        }
        body.removeChild(el);
        var carry = [el];
        var last = body.lastElementChild;
        if (last && (last.classList.contains('sec') || last.classList.contains('e-head')) && body.children.length > 1) {
          body.removeChild(last);
          carry.unshift(last);
        }
        body = newPage();
        carry.forEach(function (c) { body.appendChild(c); });
        if (body.scrollHeight > body.clientHeight + 1) squeeze(el, body);
      });
      pages.forEach(function (p, i) {
        var foot = p.querySelector('.foot');
        var a = document.createElement('span');
        a.textContent = flow.getAttribute('data-label');
        var b = document.createElement('span');
        b.textContent = (key ? 'ANSWER KEY · ' : '') + 'PAGE ' + (i + 1) + ' OF ' + pages.length;
        foot.appendChild(a);
        foot.appendChild(b);
      });
      flow.parentNode.removeChild(flow);
    });
    document.documentElement.setAttribute('data-paged', '1');
    fit();
    window.addEventListener('resize', fit);
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(paginate, paginate);
})();`

const CSS = `
@font-face { font-family: 'Lx Digits'; src: url('DIGITS_URL') format('woff2'); font-weight: 400 700; }
@font-face { font-family: 'Lx Minus'; src: url('MINUS_URL') format('woff2'); font-weight: 400 700; }
@page { size: A4 portrait; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; background: #fff; color: #000; }
body { font-family: 'Lx Digits', 'Pixelify Sans', monospace; font-size: 12pt; font-weight: 500; line-height: 1.38; text-rendering: geometricPrecision; -webkit-font-smoothing: antialiased; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.flow { width: 184mm; margin: 0 auto; display: flex; flex-direction: column; gap: 3.4mm; }
.page { width: 210mm; height: 297mm; padding: 12mm 13mm 0; position: relative; background: #fff; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
.page .body { height: 268mm; display: flex; flex-direction: column; gap: 3.4mm; }
.page .body > * { flex-shrink: 0; }
.foot { position: absolute; left: 13mm; right: 13mm; bottom: 8mm; display: flex; justify-content: space-between; gap: 6mm; border-top: 2px solid #000; padding-top: 1.4mm; font-size: 9pt; font-weight: 700; letter-spacing: 0.08em; }
.foot span:first-child { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.foot span:last-child { white-space: nowrap; }
@media screen { body { background: #e9e9e9; padding: 8mm 0; } #pages { zoom: var(--fit, 1); } .page { margin: 0 auto 8mm; box-shadow: 0 2px 10px rgba(0,0,0,.15); } }
@media print { body { background: #fff; padding: 0; } }
.px, .qn, .sec span, .end, .kh { font-family: 'Lx Minus', 'Press Start 2P', monospace; }
.top { border: 3px solid #000; box-shadow: 4px 4px 0 #000; break-inside: avoid; }
.title { display: flex; align-items: stretch; }
.title .px { background: #000; color: #fff; font-size: 16px; padding: 3.2mm 3.5mm; display: flex; align-items: center; white-space: nowrap; }
.title .tt { font-family: 'Press Start 2P', monospace; font-size: 16px; padding: 3mm 4mm; display: flex; align-items: center; line-height: 1.5; text-transform: uppercase; }
.sub { border-top: 3px solid #000; padding: 1.4mm 3.5mm; font-size: 10.5pt; letter-spacing: 0.1em; font-weight: 700; text-transform: uppercase; }
.title .logo { margin-left: auto; display: flex; align-items: center; padding: 1.2mm 3mm; }
/* A fixed height, so the page is laid out the same whether or not the image has arrived. */
.title .logo img { display: block; height: 11mm; max-width: 48mm; object-fit: contain; }
.who { display: flex; gap: 6mm; font-weight: 700; font-size: 10.5pt; letter-spacing: 0.08em; margin-top: 1mm; }
.who .fields { flex: 1; min-width: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 3.2mm 6mm; align-content: end; align-items: end; }
.who .fields > span { display: flex; align-items: flex-end; gap: 2mm; min-width: 0; white-space: nowrap; }
.who .fields > .name { grid-column: 1 / -1; }
.who i { flex: 1; min-width: 0; border-bottom: 1.5px solid #000; height: 1.1em; }
.who .score { flex: none; width: 46mm; display: flex; flex-direction: column; justify-content: space-between; gap: 2mm; border: 2px solid #000; padding: 1.6mm 2.4mm 2mm; }
.who .score b { font-weight: 700; }
.who .score .out { display: flex; align-items: flex-end; gap: 1.5mm; white-space: nowrap; font-size: 12pt; }
.tip { border: 2px dashed #000; padding: 1.6mm 3mm; font-size: 10.5pt; }
.sec { margin: 2mm 0 0; font-size: 11pt; font-weight: 600; display: flex; align-items: center; gap: 3mm; break-after: avoid; }
.sec span { background: #000; color: #fff; font-size: 8px; padding: 1.6mm 2.5mm; font-weight: 400; white-space: nowrap; }
.sec em { margin-left: auto; font-style: normal; font-size: 10pt; white-space: nowrap; }
.q { border: 2.5px solid #000; padding: 2.4mm 3mm 2.6mm; display: flex; flex-direction: column; box-shadow: 3px 3px 0 #000; break-inside: avoid; }
.qhead { display: flex; justify-content: space-between; align-items: center; gap: 3mm; margin-bottom: 1.3mm; }
.marks, .pm, .sec em { flex-shrink: 0; }
.qn { background: #000; color: #fff; font-size: 8px; padding: 1.2mm 1.8mm; }
.marks, .pm { font-size: 10pt; font-weight: 700; }
.opts { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2mm 6mm; margin-top: 1.6mm; padding-left: 2mm; }
.part { margin-top: 1.2mm; padding-left: 2mm; }
.qtext, .kq, .part { overflow-wrap: anywhere; min-width: 0; }
.opts > span { min-width: 0; overflow-wrap: anywhere; }
.diagram { display: flex; justify-content: center; margin: 2.4mm 0 1.2mm; break-inside: avoid; }
.diagram svg { display: block; max-width: 100%; overflow: visible; }
.diagram svg text { font-family: 'Lx Digits', 'Pixelify Sans', monospace; }
.work { min-height: 8mm; margin-top: 1.6mm; clear: both; }
/* An MCQ's figure sits to the right of its text and options, so three MCQs fit on a page. */
.diagram.side { float: right; max-width: 46%; margin: 0 0 2mm 4mm; }
.diagram.side svg { max-width: 100%; height: auto !important; }
.qtext::after { content: ''; display: block; clear: both; }
.ansrow { display: flex; justify-content: flex-end; gap: 6mm; font-weight: 700; font-size: 11pt; margin-top: 1.6mm; }
.fr { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; font-size: 0.86em; line-height: 1.05; margin: 0 0.12em; }
.fr > span:first-child { border-bottom: 1.6px solid currentColor; padding: 0 0.15em; }
.fr > span:last-child { padding: 0 0.15em; }
.mx { white-space: nowrap; }
/* Boxes off: questions and key entries sit open on the page, apart by their spacing and number badges. */
.open .q, .open .k { border: 0; box-shadow: none; padding-left: 0; padding-right: 0; }
.end { text-align: center; font-size: 8px; border: 3px solid #000; padding: 3mm; letter-spacing: 0.1em; margin-top: 2mm; break-inside: avoid; }
.k { border: 2px solid #000; padding: 1.6mm 3mm 1.8mm; break-inside: avoid; }
.khead { display: flex; gap: 2.5mm; align-items: flex-start; margin-bottom: 0.8mm; }
.khead .qn { flex: none; margin-top: 0.4mm; }
.kq { font-size: 9.5pt; color: #000; flex: 1; }
.kc { font-size: 9pt; border: 1.5px solid #000; padding: 0.3mm 1.5mm; white-space: nowrap; }
.kh { font-size: 8px; margin: 1.6mm 0 0.6mm; }
.kt { display: flex; justify-content: space-between; gap: 4mm; padding-left: 4mm; font-size: 10.5pt; margin: 0.6mm 0; }
table.eq { border-collapse: collapse; margin: 0.4mm 0 0.4mm 4mm; font-size: 10.5pt; width: calc(100% - 4mm); }
table.eq td { padding: 0.2mm 0; vertical-align: middle; }
table.eq td.l { white-space: nowrap; padding-right: 2mm; width: 1%; }
table.eq td.e { width: 1%; padding-right: 2mm; }
table.eq td.r { white-space: nowrap; width: 1%; }
.why, table.eq td.w { font-size: 9.5pt; text-align: right; color: #000; padding-left: 4mm; }
.why::before, table.eq td.w:not(:empty)::before { content: '← '; }
.key .fr { font-size: 0.8em; line-height: 0.98; }
.kans { display: inline-block; margin: 1mm 0 0 4mm; border: 2px solid #000; padding: 0.6mm 2.5mm; font-weight: 700; font-size: 11pt; }
.kans .kopt { margin-left: 2.5mm; padding-left: 2.5mm; border-left: 1.5px solid #000; font-size: 9pt; font-weight: 600; }
.kans b { font-family: 'Press Start 2P', monospace; font-size: 8px; font-weight: 400; background: #000; color: #fff; padding: 0.8mm 1.4mm; margin-right: 1.5mm; vertical-align: middle; }
`


/* ---------- English worksheets ---------- */

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
/** Do the instructions already say what this line says (most of its words are in them)? */
const saysSame = (instructions: string, line: string) => {
  const have = new Set(norm(instructions).split(' '))
  const words = norm(line).split(' ').filter((w) => w.length > 3 && !['each', 'with', 'this', 'that', 'them', 'your', 'from', 'below', 'following'].includes(w))
  return !words.length || words.filter((w) => have.has(w) || have.has(w.replace(/s$/, ''))).length / words.length >= 0.5
}
const firstSentence = (line: string) => /^.*?[.!?:](?=\s|$)/.exec(line.trim())?.[0] ?? line.trim()

/**
 * Questions that each repeat the same instruction ("Rewrite using an expression
 * for effect.") and carry the worked example inside the first one: the
 * instruction once, the example on its own, and each question only its item.
 */
function sharedLead(qs: Question[]): { lead: string; example: string; questions: Question[] } {
  const lines = (q: Question) => q.text.split(/\n+/).map((l) => l.trim()).filter(Boolean)
  let lead = ''
  let out = qs.map((q) => ({ ...q }))
  const open = qs.filter((q) => q.type !== 'mcq')
  if (open.length >= 2 && open.length === qs.length) {
    const firsts = qs.map((q) => firstSentence(lines(q)[0] ?? ''))
    if (firsts[0] && firsts[0].length <= 140 && firsts.every((f) => norm(f) === norm(firsts[0]))) {
      lead = firsts[0]
      out = out.map((q) => {
        const [head = '', ...rest] = lines(q)
        const left = head.trim().slice(firsts[0].length).replace(/^\s*the first one has been done for you\.?\s*/i, '').trim()
        return { ...q, text: [left, ...rest].filter(Boolean).join('\n') }
      })
    }
  }
  // The worked example: from an "Example:" line in a question up to that question's own item.
  let example = ''
  const at = out.findIndex((q) => lines(q).some((l) => /^e\.?g\.?[,:]|^example\b/i.test(l)))
  if (at >= 0) {
    const ls = lines(out[at])
    const start = ls.findIndex((l) => /^e\.?g\.?[,:]|^example\b/i.test(l))
    const others = out.filter((_, i) => i !== at).map((q) => lines(q).length).filter((n) => n > 0)
    const keep = others.length ? Math.min(...others) : 1
    const end = ls.length - keep
    if (end > start) {
      example = ls.slice(start, end).map((l, i) => (i === 0 ? l.replace(/^(e\.?g\.?[,:]|example\s*:?)\s*/i, '') : l)).join('\n')
      out[at] = { ...out[at], text: [...ls.slice(0, start), ...ls.slice(end)].join('\n') }
    }
  }
  return { lead, example, questions: out }
}

/** Is every question in this part a blank or underlined word inside its passage? */
function passageLayout(p: Worksheet['parts'][number]): 'cloze' | 'editing' | null {
  const text = (p.stimulus ?? []).map((b) => ('text' in b ? b.text : '')).join('\n')
  const n = p.questions.length
  if (!n) return null
  const nums = Array.from({ length: n }, (_, i) => String(i + 1))
  if (!p.questions.some((q) => q.type === 'mcq') && nums.every((k) => new RegExp(`\\[\\[.+?\\]\\]\\s*\\(${k}\\)`).test(text))) return 'editing'
  if (nums.every((k) => new RegExp(`\\(${k}\\)\\s*_{3,}`).test(text))) return 'cloze'
  return null
}

/** How many ruled lines an open question gets. */
function linesFor(q: Question): number {
  if (q.type === 'mcq') return 0
  const want = q.workingLines || (q.type === 'long' ? 3 : 2)
  return Math.max(1, Math.min(30, want))
}

/** Options as written by the model can carry their own "(1)"; the printer numbers them. */
const bareOption = (o: string) => o.replace(/^\s*(\(\s*[1-4A-Da-d]\s*\)|[1-4A-Da-d][.)])\s+/, '')

/** The word a question asks about ("[[floated]](1)", "'floated' (1)") in bold and underlined, with no number after it. */
function askedWordHtml(text: string, num: (k: string) => string): string {
  const marked = text
    .replace(/\[\[(.+?)\]\](\s*\(\d{1,3}\))?/g, '\u0001$1\u0002')
    .replace(/(^|[\s(])['‘"“]([^'’"”\n]{1,40})['’"”]\s*\(\d{1,3}\)/g, '$1\u0001$2\u0002')
  return questionTextHtml(marked, num).replace(/\u0001/g, '<b class="e-ask">').replace(/\u0002/g, '</b>')
}

/** One English question. MCQ: options, then the answer bracket under them on the right. Marks show only on open questions worth more than 1. */
function englishQuestionHtml(q: Question, n: number, marks: boolean, num: (k: string) => string, textless = false): string {
  const mcq = q.type === 'mcq' && q.options.length > 0
  // A write-in line already in the text (synthesis: "Although ______") is the answer space.
  const inlineLine = /_{4,}/.test(q.text)
  const rules = mcq || inlineLine ? (inlineLine && q.type === 'long' ? 2 : 0) : linesFor(q)
  const body = `${textless ? '' : askedWordHtml(q.text, num)}${mcq ? optionsHtml(q.options.map(bareOption), num) + '<div class="e-br">(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</div>' : ''}${Array.from({ length: rules }, () => '<div class="e-rule"></div>').join('')}`
  return `<div class="e-q eq-${mcq ? 'mcq' : 'open'}${textless ? ' e-tl' : ''}"><span class="n">${n}.</span><div class="b">${body}</div><span class="m">${marks && !mcq && q.marks > 1 ? `[${q.marks}]` : ''}</span></div>`
}

/** An editing passage: each paragraph with a column of answer boxes; the page script lines each box up with its error. */
function editingRows(blocks: EBlock[], num: (k: string) => string): string[] {
  const out: string[] = []
  for (const b of blocks) {
    if (b.t !== 'p') {
      out.push(...blockHtml(b, num))
      continue
    }
    const paras = b.text.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)
    paras.forEach((para, i) => {
      const ks = [...para.matchAll(/\]\]?\s*\((\d{1,3})\)/g)].map((m) => num(m[1]))
      const cls = `e-psg e-ed${i === 0 ? ' first' : ''}${i === paras.length - 1 ? ' last' : ''}`
      out.push(`<div class="${cls}"><div class="t">${i === 0 && b.title ? `<div class="e-ttl">${esc(b.title)}</div>` : ''}<p>${inline(para, num)}</p></div><div class="bx">${ks.map((k) => `<span class="e-eb" data-n="${k}"><b>${k}</b><i></i></span>`).join('')}</div></div>`)
    })
  }
  return out
}

/** Long answer spaces (a composition) are split into rows so they can run on over pages. */
function englishQuestionRows(q: Question, n: number, marks: boolean, num: (k: string) => string): string[] {
  const lines = linesFor(q)
  if (q.type === 'mcq' || lines <= 12 || /_{4,}/.test(q.text)) return [englishQuestionHtml(q, n, marks, num)]
  const head = englishQuestionHtml({ ...q, workingLines: 6 }, n, marks, num)
  const rest: string[] = []
  for (let i = 6; i < lines; i += 6) rest.push(`<div class="e-cont">${Array.from({ length: Math.min(6, lines - i) }, () => '<div class="e-rule"></div>').join('')}</div>`)
  return [head, ...rest]
}

function englishWorksheetHtml(ws: Worksheet, title: string, subtitle: string, tag: string, opts: PrintOpts): string {
  const showMarks = opts.marks !== false
  const total = ws.parts.reduce((n, p) => n + p.questions.reduce((m, q) => m + q.marks, 0), 0)
  let n = 0
  const rows: string[] = []
  const keys: string[] = []
  for (const p of ws.parts) {
    const start = n + 1
    const num = (k: string) => String(start + Number(k) - 1)
    const marks = p.questions.reduce((m, q) => m + q.marks, 0)
    const ins = p.instructions
      .replace(/\s*\(\s*\d+\s*marks?\s*\)\s*\.?\s*$/i, '')
      .replace(/\((\d{1,2})\)/g, (m, k: string) => (Number(k) >= 1 && Number(k) <= p.questions.length ? `(${num(k)})` : m))
    const kind = p.title && p.title.toLowerCase() !== p.label.toLowerCase() ? p.title : ''
    // Section name with its kind beside it; the instructions below end with the section's marks.
    rows.push(`<div class="e-head"><h2 class="sec"><span>${esc(p.label.toUpperCase())}</span>${kind ? ` <b class="e-kind">${esc(kind)}</b>` : ''}</h2><p class="e-ins">${inline(ins, num)}${showMarks ? ` <b>(${marks} mark${marks === 1 ? '' : 's'})</b>` : ''}</p></div>`)
    const layout = passageLayout(p)
    if (layout === 'editing') rows.push(...editingRows(p.stimulus ?? [], num))
    else for (const b of p.stimulus ?? []) rows.push(...blockHtml(b, num).map((r) => r.replace(/class="e-ul"/g, 'class="e-ul e-ask"')))
    if (layout === 'cloze') {
      // The blanks in the passage are the answer spaces; an MCQ cloze lists each blank's options.
      for (const q of p.questions) {
        n++
        if (q.type === 'mcq' && q.options.length) rows.push(englishQuestionHtml(q, n, showMarks, num, true))
      }
    } else if (layout === 'editing') {
      n += p.questions.length
    } else {
      // A question the pupil answers inside the section's table or diagram (no lines of its own) is not printed again below it; it keeps its number for the key.
      const fills = (p.stimulus ?? []).some((b) => (b.t === 'table' && b.rows.slice(1).some((r) => r.some((c) => !c.trim() || /_{3,}/.test(c)))) || (b.t === 'diagram' && b.groups.some((g) => g.some((c) => /_{3,}/.test(c)))))
      const shared = sharedLead(p.questions)
      if (shared.lead && !saysSame(p.instructions, shared.lead)) rows.push(`<p class="e-sub">${inline(shared.lead, num)}</p>`)
      if (shared.example) rows.push(...blockHtml({ t: 'example', text: shared.example }, num))
      for (const q of shared.questions) {
        n++
        if (fills && q.type !== 'mcq' && !q.workingLines && !/_{4,}/.test(q.text)) continue
        rows.push(...englishQuestionRows(q, n, showMarks, num))
      }
    }
    let k = start
    keys.push(`<h2 class="sec"><span>${esc(p.label.toUpperCase())}</span></h2>`)
    for (const q of p.questions) {
      const opt = q.type === 'mcq' && q.correctOption >= 0 && !q.answer.trim().startsWith(`(${q.correctOption + 1})`) ? `(${q.correctOption + 1}) ` : ''
      keys.push(`<div class="ek"><span class="qn">${String(k++).padStart(2, '0')}</span><div><div class="ea">${opt}${inline(q.answer, num)}</div>${q.explanation ? `<div class="ex"><b>Why:</b> ${inline(q.explanation.replace(/^Why:\s*/, ''), num)}</div>` : ''}</div></div>`)
    }
  }
  // English questions sit open on the page unless boxes are asked for.
  const boxed = opts.boxes === true ? ' class="boxed"' : ''
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title || 'Worksheet')}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&display=swap">
<style>${CSS.replace('DIGITS_URL', new URL(digitsUrl, location.href).href).replace('MINUS_URL', new URL(minusUrl, location.href).href)}${englishCss()}${EN_CSS}</style>${fontCss(opts.font === 'calibri' ? 'calibri' : 'arial')}</head><body${boxed}>
<div class="flow en" data-plain data-label="${esc((title || 'Worksheet').toUpperCase())}">
${header(tag, title, opts.showSubtitle === false ? null : subtitle || 'ENGLISH WORKSHEET', opts.logo)}
${whoHtml(opts, total)}
${rows.join('\n')}
<div class="end">★ THE END · CHECK YOUR WORK ★</div>
</div>
<div class="flow key en" data-label="${esc((title || 'Worksheet').toUpperCase())}">
${header(tag, title, 'ANSWER KEY', opts.logo)}
${keys.join('\n')}
</div>
<div id="pages"></div>
<script>${PAGINATE}</script>
</body></html>`
}

const EN_CSS = `
/* Boxes asked for: each question in its own frame, like the maths sheets. */
.boxed .e-q { border: 2px solid #000; padding: 2mm 3mm; }
.en { font-weight: 400; font-size: 11.5pt; line-height: 1.5; }
.en .flow, .en .page .body { gap: 4.2mm; }
.en .e-q { grid-template-columns: 8mm 1fr 9mm; }
.en .e-rule { height: 9mm; border-bottom: 1px solid #555; }
.en .e-q .b > :not(.e-rule) + .e-rule { margin-top: 2.5mm; }
.e-fill { display: flex; align-items: flex-end; gap: 1.5mm; white-space: pre-wrap; }
.e-fill > .e-line:last-child { flex: 1; min-width: 30mm; }
.e-ed { display: grid; grid-template-columns: 1fr 50mm; gap: 0 5mm; }
.e-ed .bx { position: relative; }
.e-eb { position: absolute; left: 0; right: 0; display: flex; align-items: center; gap: 1.6mm; }
.e-eb b { width: 6mm; text-align: right; }
.e-eb i { flex: 1; height: 9mm; border: 1.3px solid #000; border-radius: 1.2mm; }
.en .e-q { grid-template-columns: 8mm 1fr auto; }
.en .e-q .b { min-width: 0; }
.en .e-cont { padding-left: 10mm; }
.en .e-grid, .en .e-edit { margin-top: 1mm; }
.e-head { break-inside: avoid; break-after: avoid; margin-top: 2mm; }
.e-head .sec { margin: 0; }
.e-kind { font-size: 12pt; font-weight: 700; }
.e-ins b { white-space: nowrap; }
.e-ins { margin: 1.4mm 0 0; font-size: inherit; font-weight: 700; line-height: 1.4; }
.e-ask, .e-ask u { font-weight: 700; text-decoration: underline; text-underline-offset: 2px; }
.e-tl .e-opts { margin-top: 0; }
.e-br { text-align: right; font-weight: 700; margin-top: 0.6mm; white-space: pre; }
.ek { display: grid; grid-template-columns: auto 1fr; gap: 2.5mm; align-items: start; border-bottom: 1px solid #000; padding: 1.2mm 0 1.6mm; break-inside: avoid; font-size: 11.5pt; }
.ek .qn { margin-top: 0.6mm; }
.ek .ea { font-weight: 700; }
.ek .ex { margin-top: 0.4mm; white-space: pre-line; }
`
