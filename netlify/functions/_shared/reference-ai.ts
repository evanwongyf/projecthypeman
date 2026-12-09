import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { z } from 'zod'
import { getBlob } from './store.js'
import { pageKey, type RefUpload } from './references.js'
import { anthropic, cleanDiagram, DIAGRAM_GUIDE, MODEL, REFS } from './worksheet-ai.js'

const Found = z.object({
  questions: z.array(
    z.object({
      number: z.string().describe('The question number as printed, e.g. "3" or "12(a)"; "" if none.'),
      text: z
        .string()
        .describe(
          'The full question, word for word, laid out as printed: one line per paragraph (separated by a newline), the figure where it is printed as its own line "[FIGURE]" (or "[FIG 1]", "[FIG 2]" for the pieces of a column group printed apart, e.g. the figures, then a sentence, then the table), each part on its own line starting "(a)", "(b)", and marks printed at the right kept at the end of their line as "[1]". Fractions as [a/b], mixed numbers as [w a/b]. Do not include the question number.'
        ),
      options: z.array(z.string()).describe('MCQ options in order, without their numbers; [] if not MCQ.'),
      answer: z.string().describe('The answer if it is printed on the page (answer key or worked solution), else "".'),
      marks: z.number().int().nullable().describe('Marks shown for the question, or null.'),
      topic: z.string().describe('The topic (chapter) it tests.'),
      qtype: z.string().describe('The question type within that topic.'),
      hasDiagram: z.boolean(),
      figure: z.string().describe('If there is a figure: what it shows, with every label, length and angle, precisely enough to redraw it. Else "".'),
      diagram: z.string().describe('The figure converted to diagram code: one JSON object in the diagram kit format (as a string), or "" when there is no figure or no kit kind can reproduce it faithfully.'),
      diagramSize: z.enum(['none', 'small', 'medium', 'large']),
    })
  ),
})
export type FoundQuestion = z.infer<typeof Found>['questions'][number]

/** The book's chapters for a level and, for each, its question types: the categories to file under. */
function categories(level: string, subject: string): string {
  const book = /math/i.test(subject) ? REFS[level] : undefined
  if (!book) return `There is no fixed list for ${subject} ${level}: use the topic names of the Singapore ${level} ${subject} syllabus, and a short, specific question type (what skill the question tests and how it is asked).`
  const lines = Object.entries(book).map(([chapter, types]) => `- ${chapter}: ${Object.keys(types).join(' | ') || '(any)'}`)
  return `Topics (chapters) for ${level} ${subject}, each with its question types. Use these names exactly; pick the closest type, or "Other" if none fits:\n${lines.join('\n')}`
}

/** Reads one page and returns its questions. Pages are read in parallel by the caller. */
export async function readPage(u: string, up: RefUpload, page: number): Promise<FoundQuestion[]> {
  const img = await getBlob(pageKey(u, up.id, page))
  return img ? readImage(img, up, page) : []
}

/** Reads one page image: every question on it, filed under a topic and question type. */
export async function readImage(img: { bytes: Uint8Array; contentType: string }, up: Pick<RefUpload, 'source' | 'level' | 'subject' | 'pages'>, page: number): Promise<FoundQuestion[]> {
  const media = (['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(img.contentType) ? img.contentType : 'image/jpeg') as 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif'
  const client = anthropic({ maxRetries: 3 })
  // A pattern drawn wrong is caught by counting its cells against the page's own table, then read again with the mistakes named.
  let feedback = ''
  let best: FoundQuestion[] | null = null
  for (let attempt = 1; ; attempt++) {
    try {
      const stream = client.messages.stream({
        model: MODEL,
        max_tokens: 16000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'high', format: zodOutputFormat(Found) },
        system:
          'You read photos and screenshots of school worksheets, exam papers and textbook pages, and file every question on the page for a teacher\'s reference bank. ' +
          'Transcribe each question exactly, one entry per numbered question (keep sub-parts inside it). Skip instructions, headers and anything that is not a question. ' +
          'If the page has no questions, return an empty list. Write × and ÷, not * or /. Decimals keep the leading zero.' +
          '\n\nConvert every figure to diagram code so it can be redrawn exactly: same shape and proportions, same letters, lengths, angles, values and marks (ticks, arrows, right angles, shading), nothing added and nothing left out. ' +
          'Copy measurements as printed; an unknown is written as it appears ("?", "x"). A figure no kit kind can draw faithfully (a photo, a picture, a map, a clock, a net) gets diagram "" and diagramSize "none", with a full description in "figure". Pattern and sequence figures (triangles, squares or dots built from small cells, "Figure 1, 2, 3…" with a table) are always drawable: copy every cell with "pattern", put the figures and the table together in a "group" (a column whose first item is a row-group of the captioned figures and whose second item is the table, blanks as ""). Count cells row by row: the white and grey cells in each figure must match the picture exactly, and any table on the page that counts them.\n\n' +
          DIAGRAM_GUIDE,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'image', source: { type: 'base64', media_type: media, data: Buffer.from(img.bytes).toString('base64') } },
              { type: 'text', text: `Source: ${up.source}. Level: ${up.level}. Subject: ${up.subject}. Page ${page + 1} of ${up.pages}.\n\n${categories(up.level, up.subject)}\n\nList every question on this page.${feedback}` },
            ],
          },
        ],
      })
      const message = await stream.finalMessage()
      if (message.stop_reason === 'refusal') throw new Error('Claude could not read this page.')
      const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
      // Ligatures (ﬁ, ﬂ) copied from print become plain letters; fonts often lack them.
      const plain = (s: string) => s.replace(/[ﬀ-ﬆ]/g, (c) => c.normalize('NFKC'))
      const qs = Found.parse(JSON.parse(text)).questions.map((q) => cleanDiagram({ ...q, text: plain(q.text), options: q.options.map(plain), figure: plain(q.figure) }))
      const problems = qs.flatMap((q) => (q.diagram ? patternProblems(q.diagram).map((m) => `Question ${q.number || '?'}: ${m}`) : []))
      if (!problems.length || attempt >= 3) return qs
      best = qs
      feedback =
        '\n\nAn earlier reading of this page drew its pattern figures wrongly. Look at each figure again, row by row from the top, and fix these:\n- ' +
        problems.join('\n- ')
    } catch (err) {
      if (attempt >= 3) {
        if (best) return best
        throw err
      }
    }
  }
}

type PatternFig = { caption: string; grid: string; rows: string[] }

function collectFigs(node: unknown, caption: string, figs: PatternFig[], tables: string[][][]) {
  if (!node || typeof node !== 'object') return
  const n = node as Record<string, unknown>
  if (n.kind === 'pattern') {
    const grid = String(n.grid ?? 'square')
    const rows = (Array.isArray(n.rows) ? n.rows : []).map((r) => String(r ?? '').replace(/\s/g, ''))
    figs.push({ caption, grid, rows: grid === 'triangle' ? rows.map((r, i) => (r.length === 1 && i > 0 ? r.repeat(2 * i + 1) : r)) : rows })
  } else if (n.kind === 'table' && Array.isArray(n.rows)) {
    tables.push(n.rows.map((r) => (Array.isArray(r) ? r.map((c) => String(c ?? '').trim()) : [])))
  } else if (n.kind === 'group' && Array.isArray(n.items)) {
    for (const it of n.items as Record<string, unknown>[]) {
      const fig = it?.figure && typeof it.figure === 'object' ? it.figure : it
      collectFigs(fig, String(it?.caption ?? ''), figs, tables)
    }
  }
}

/**
 * Checks pattern figures against themselves and the page: every pyramid row
 * has 2r + 1 triangles, and each captioned figure has as many white and grey
 * cells as the table beside it counts. Returns the mistakes, in words.
 */
export function patternProblems(diagram: string): string[] {
  let spec: unknown
  try {
    spec = JSON.parse(diagram)
  } catch {
    return []
  }
  const figs: PatternFig[] = []
  const tables: string[][][] = []
  collectFigs(spec, '', figs, tables)
  const out: string[] = []
  for (const f of figs) {
    if (f.grid !== 'triangle') continue
    f.rows.forEach((r, i) => {
      if (r.length !== 2 * i + 1) out.push(`${f.caption || 'A figure'}: row ${i + 1} of the pyramid has ${r.length} triangles but must have ${2 * i + 1}.`)
    })
  }
  const kinds: [string, string, RegExp][] = [
    ['white', 'w', /white|unshaded/i],
    ['grey', 'gdb', /gr[ae]y|shaded|black|dark/i],
  ]
  for (const t of tables) {
    const head = t[0] ?? []
    for (const [colour, letters, re] of kinds) {
      const row = t.find((r) => re.test(r[0] ?? '') && !(colour === 'grey' && /unshaded|white/i.test(r[0] ?? '')))
      if (!row) continue
      for (const f of figs) {
        const n = /\d+/.exec(f.caption)?.[0]
        const col = n ? head.findIndex((h, i) => i > 0 && h === n) : -1
        if (col < 0 || !/^\d+$/.test(row[col] ?? '')) continue
        const want = Number(row[col])
        const have = [...f.rows.join('')].filter((c) => letters.includes(c)).length
        if (have !== want) out.push(`${f.caption} has ${have} ${colour} cells in your rows, but the table on the page says ${want}.`)
      }
    }
  }
  return out
}
