import Anthropic from '@anthropic-ai/sdk'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { z } from 'zod'
import { safeSvg } from '../../../src/lib/english-figures.js'
import refsJson from './worksheet-refs.json' with { type: 'json' }

/** What the teacher asked for. Parts carry either a count (topic / mixed modes) or one row per question (custom mode). */
export const SpecSchema = z.object({
  level: z.string(),
  mode: z.enum(['topic', 'mixed', 'custom']),
  topics: z.array(z.string()),
  difficulty: z.enum(['easy', 'medium', 'hard', 'mixed']),
  /** Several chapters: a difficulty for each chapter, which overrides "difficulty" for its questions. */
  topicDifficulty: z.record(z.string(), z.enum(['easy', 'medium', 'hard'])).optional(),
  parts: z.array(
    z.object({
      label: z.string(),
      type: z.enum(['mcq', 'short', 'long', 'mixed']),
      count: z.number().int().min(0).max(40),
      rows: z.array(
        z.object({
          chapter: z.string(),
          chapterPart: z.string(),
          concept: z.string(),
          type: z.enum(['mcq', 'short', 'long']),
          difficulty: z.enum(['easy', 'medium', 'hard']),
          /** A reference question's UID: write a close variant of that exact question. */
          uid: z.string().max(20).optional(),
        })
      ),
      /** English: copied from a TSS book section (default) or a STELLAR learning sheet. */
      source: z.enum(['tss', 'stellar']).optional(),
      /** English: the TSS chapter, or the STELLAR sheet type (its skill). */
      chapter: z.string().max(80).optional(),
      /** English: a TSS section id, STELLAR sheet id, or a question UID in one, to model the section on. */
      ref: z.string().max(40).optional(),
    })
  ),
  notes: z.string(),
  /** Draw diagrams where questions call for them. Older specs have no flag: on. */
  diagrams: z.boolean().optional(),
  /** Print marks; only the renderer uses it. */
  marks: z.boolean().optional(),
  /** Typeface of the printout; only the renderer uses it. */
  font: z.enum(['pixel', 'arial', 'calibri']).optional(),
  /** Maths (default) or English from the TSS books. */
  subject: z.enum(['maths', 'english']).optional(),
})
export type WorksheetSpec = z.infer<typeof SpecSchema>

const Step = z.object({
  left: z.string().describe('Left of the "=". Empty string on a carried-on line. For a sentence step, the whole sentence.'),
  right: z.string().describe('Right of the "=". Empty string for a sentence step.'),
  why: z.string().describe('A short reason for this step, or empty string.'),
})
const Sub = z.object({
  label: z.string().describe('a, b, c'),
  text: z.string(),
  marks: z.number().int(),
  answer: z.string(),
  steps: z.array(Step),
})
const Question = z.object({
  type: z.enum(['mcq', 'short', 'long']),
  concept: z.string().describe('The chapter and concept tested, short.'),
  text: z.string().describe('The question. When it has subparts, only the shared information (the stem): the parts themselves go in "subparts" and are never repeated here.'),
  marks: z.number().int(),
  options: z.array(z.string()).describe('Exactly 4 options for mcq, otherwise empty.'),
  correctOption: z.number().int().describe('0-3 for mcq, otherwise -1.'),
  workingLines: z.number().int().describe('Lines of working space a pupil needs: 2-4 short, 6-12 long.'),
  diagramSize: z.enum(['none', 'small', 'medium', 'large']).describe('small: one simple shape, short bar model, small grid. medium: most figures. large: graphs, detailed composite figures. "none" when there is no diagram.'),
  diagram: z.string().describe('The diagram as one JSON object in the diagram kit format (a string), or empty string when there is none.'),
  subparts: z.array(Sub).describe('Parts (a), (b) for long questions; otherwise empty.'),
  answer: z.string().describe('Only the final answer with units, never working or corrections. If there are subparts, summarise as "(a) ... (b) ...".'),
  steps: z.array(Step).describe('Worked solution. Empty when the question has subparts (each subpart has its own steps).'),
  explanation: z.string().optional().describe('English worksheets: why the answer is right. Leave out for maths.'),
})
const EBlock = z.object({
  t: z.enum(['p', 'box', 'notice', 'table', 'img', 'example', 'diagram', 'svg', 'gallery']),
  title: z.string().optional(),
  /** For diagram, svg and gallery blocks: the figure as one JSON string, so the edit's output schema stays small enough for structured output. */
  text: z.string().optional().describe('For diagram, svg and gallery blocks: the figure as JSON. Keep it exactly unless asked to change that figure; then edit the JSON (diagram: kind, labels, groups; svg: svg; gallery: pictures, keep each src, w and h).'),
  items: z.array(z.string()).optional(),
  rows: z.array(z.array(z.string())).optional(),
  src: z.string().optional(),
  w: z.number().optional(),
  h: z.number().optional(),
  alt: z.string().optional(),
})
export const WorksheetSchema = z.object({
  /** English worksheets keep their passages through an edit. */
  subject: z.enum(['english']).optional(),
  parts: z.array(
    z.object({
      label: z.string(),
      instructions: z.string(),
      questions: z.array(Question),
      title: z.string().optional().describe('English: the kind of section, e.g. Grammar Cloze. Keep it.'),
      stimulus: z.array(EBlock).optional().describe('English: the passage, word box, notice or table the questions share. Keep it unless asked to change it.'),
    })
  ),
})
export type Worksheet = z.infer<typeof WorksheetSchema>

const SYSTEM = `You write Singapore primary school mathematics worksheets (MOE syllabus, PSLE style) with step-by-step answer keys.

Questions
- Write original questions. Use everyday Singapore contexts and a variety of names from Singapore's communities.
- Choose numbers that work out cleanly.
- Never write "see the diagram" or "the figure below" unless the question has a diagram.

Diagrams (the "diagram" field)
- A diagram is one JSON object, written as a string, that the worksheet's figure kit draws in clean black and white. The kit places every label so nothing overlaps and sizes the figure for print; you only describe what is in it. Leave "diagram" as "" and diagramSize "none" when a question has no diagram.
- Every number, letter and label in the diagram must match the question text exactly. Mark the unknown with a letter or "?". Never show the answer.
- Kinds (use only the fields shown; leave out any you do not need):
  geometry: {"kind":"geometry","points":{"A":[0,0],"B":[8,0],"C":[3,5]},"polygons":[{"points":"ABC","shaded":false}],"segments":[{"points":"CD","dashed":true}],"circles":[{"centre":"O","r":5,"from":0,"to":360,"shaded":false,"sector":false}],"ticks":[{"side":"AB","count":1}],"arrows":[{"side":"AB","count":1}],"rightAngles":["CDB"],"angles":[{"angle":"BAC","label":"35°"},{"angle":"ABC","label":"x"}],"lengths":[{"side":"AB","label":"8 cm"}],"dots":["O"],"hide":["O"],"texts":[{"at":[4,2],"text":"P"}]}
    Points are [x, y] with y pointing UP, in any unit. Place them at true proportions: work the coordinates out with trigonometry so a 70° angle looks like 70° and a 12 cm side is 1.5 times an 8 cm side. An angle "ABC" has its vertex at the middle letter B; add "reflex":true for the outside angle. A length with "dim":true draws a measurement line with arrowheads beside the side (the way PSLE marks a distance); "labels":{"P":"n"} puts a point's name on that side (n, s, e, w, ne, nw, se, sw). Circles: "from" and "to" are degrees anticlockwise from east (0 to 360 is a full circle, 0 to 180 a semicircle on top); "sector":true joins the ends to the centre; "white":true fills a circle or sector white over shading drawn before it (a hole cut out). "ticks" mark equal sides, "arrows" mark parallel sides, "hide" lists points drawn without a letter.
  cuboid: {"kind":"cuboid","length":40,"breadth":25,"height":30,"labels":["40 cm","25 cm","30 cm"],"water":18,"waterLabel":"18 cm","name":"Tank A"}  (a box or tank drawn in 3D; "water" is the water height in the same unit, or leave it out)
  barModel: {"kind":"barModel","rows":[{"name":"Ali","parts":[{"size":3,"units":3}]},{"name":"Ben","parts":[{"size":1}]}],"braces":[{"row":0,"from":0,"to":0,"label":"?","below":false}],"total":{"label":"96","fromRow":0,"toRow":1}}
    The textbook style: the name left of each bar; "size" is the part's length; "units" splits a part into equal boxes; "label" writes a name inside a part; a value goes on a curly brace ("from" and "to" are part numbers in that row, counting from 0), above the bar for a part, "below":true for a whole; "dashed":true draws the dashed divider for a "more than" difference; "gap":true draws the dashed empty box for a "less than" difference; "shaded":true shades a part; "total" draws the brace on the right for a total across rows.
  barGraph: {"kind":"barGraph","title":"Number of tarts sold","categories":["Mon","Tue","Wed"],"values":[30,50,70],"step":10,"axisLabel":"Number of tarts","categoryLabel":"Day","horizontal":false,"showValues":false,"hideScale":false}  (hideScale: gridlines without numbers, for "the scale is not shown")
  lineGraph: {"kind":"lineGraph","title":"Height of a plant","categories":["0","1","2","3"],"values":[8,16,20,28],"step":4,"axisLabel":"Height (cm)","categoryLabel":"Week"}
  pie: {"kind":"pie","title":"Favourite fruit","slices":[{"label":"Pear","value":30,"show":"30%"},{"label":"Banana","value":25,"rightAngle":true}]}
  table: {"kind":"table","title":"Parking charges","rows":[["Time","Charge"],["First hour","$2.50"]]}
  numberLine: {"kind":"numberLine","min":0,"max":2,"step":0.1,"labelEvery":5,"marks":[{"value":0.7,"label":"A"}]}
  grid: {"kind":"grid","cols":6,"rows":4,"shaded":[0,1,7],"symmetryLine":[3,0,3,4],"lines":[[1,1,4,1]],"points":{"A":[1,1],"B":[4,1]}}  (squares numbered row by row from 0 at the top left; symmetryLine and each of "lines" is x1,y1,x2,y2 at grid corners counted in squares from the top left; "points" labels corners; lines and points are optional, for figures drawn on a square grid)
  pattern: {"kind":"pattern","grid":"triangle","rows":["w","ggg","wgwgw"]}  (a figure made of small cells; "grid" is "triangle", "square" or "dot"; one string per row, one letter per cell: w white, g grey, d dark grey, b black, "." no cell. In a triangle grid row r of a pyramid has 2r+1 small triangles, pointing up, down, up, … so a 3-row pyramid is rows of 1, 3 and 5 letters, never more; a row that is all one colour is written as that one letter, e.g. a 4-row pyramid with white, grey, white, grey rows is ["w","g","w","g"]; a mixed row spells every cell left to right; for a square grid each letter is one square; for dots "b" is a black dot, "w" a hollow one)
  group: {"kind":"group","direction":"row","items":[{"figure":{"kind":"pattern","grid":"triangle","rows":["w"]},"caption":"Figure 1"},{"figure":{"kind":"pattern","grid":"triangle","rows":["w","ggg"]},"caption":"Figure 2"}]}  (several figures side by side with captions, for "Figure 1, Figure 2, …" sequences; an item may be any kind, a table included; use "direction":"column" to stack, e.g. a row-group of the figures above a table)
- Only when no kind can draw the figure (a clock face, a net of a solid, a picture), give instead one plain <svg viewBox="0 0 W H"> using only line, polyline, polygon, rect, circle, path and text, black strokes, no styles, every label clear of every line and inside the edges.
- Book figure code in a reference uses the lesson kit: N({P:{A:[x,y],…}, polys:['ABC'], segs, dashed, ticks:[['AB']], arrows, rights:['ABC'], arcs:[['ABC','35°']]}) is a geometry figure whose y points DOWN (negate y when you copy it), and "flip: true" mirrors x; G({…}) is the same with plain coordinates; Box({l,b,h,labels,water}) is a cuboid; BarG, LineG, Pie and TableFig are the graphs, pie and table. Base your diagram on it: keep its layout, change the numbers, letters and labels to match your question.
- The drawing must obey every fact in the question: an equilateral triangle on side DC of a square puts its third point at height 0.866 × DC above or below DC, not at the centre; draw only the lines the question names (no diagonals it does not mention); points said to lie on a line sit exactly on it. Check each named angle, equal side and parallel pair against your coordinates before you finish.
- Bar models follow the books: a percentage or fraction is never written inside a bar; show it as equal units (40% of the money is 2 of 5 equal units) and put values in dollars or items on braces. A word problem in a test does not come with its bar model (pupils draw it themselves), so give one only when the reference or anchor question printed one.
- Set diagramSize: small for one simple shape, a short bar model or a small grid; medium for most figures; large for graphs and detailed composite figures. The answer key never has a diagram.

Questions, continued
- Match the requested level, chapter, concept, question type and difficulty exactly. Easy is one step, medium two or three, hard is multi-step PSLE Paper 2 style.
- mcq: exactly 4 options, one correct, the others common mistakes. short: one answer, 1-2 marks. long: a word problem worth 3-5 marks, often with parts (a) and (b).
- A question with parts puts only the shared information in "text" and each part in "subparts"; never write the parts in "text" as well.
- Every question is a derivative of the reference or anchor it is given: the same kind of story, the same given facts in the same order, the same unknown, the same parts and the same method, with new names, context and numbers. Do not invent a different problem, add twists or change what is asked.

Notation (the renderer depends on it)
- Write every fraction as [a/b] and every mixed number as [w a/b], e.g. [3/4], [2 1/3]. Never write a fraction any other way.
- Use × and ÷, not * or /. Decimals keep the leading zero (0.5, not .5). Money as $12.50. Give units in answers.

Answer key
- One step per line. A step with "=" puts the left side in "left" and the right side in "right". When the next line continues the same working, leave "left" empty and put the next value in "right", so the "=" signs line up.
- Never put an "=" inside "left" or "right" of an "=" step: "Ravi = 5 × 8 = 40" must be two steps, left "Ravi" right "5 × 8", then left "" right "40". One "=" per line.
- A step without "=" (a statement such as "3 units = 36") puts the whole statement in "left" and leaves "right" empty.
- "why" is a short reason a child understands (e.g. "flip the divisor and multiply"), or empty when the step is obvious. No full stops at the end of steps.
- The working is a clean, correct solution: never a wrong turn, a "recheck" or a correction. If your numbers do not work out (a count that is not a whole number, a price with odd cents), change the question's numbers and solve it again before writing anything.
- Solve every question yourself and check the answer before writing it. The final answer must match the working.`

/** The latest Sonnet at high effort: it works every answer out before writing it, so the numbers come out clean. */
export const MODEL = 'claude-sonnet-5-5'
/** Questions per request. Requests run in parallel, so a worksheet takes about as long as its slowest chunk. */
const CHUNK = 5

type Ref = { s: string; m: number; q: string; c?: string[]; subs?: { l: string; q: string; a: string }[]; a: string; w: string[]; f: number; fig?: string }
export const REFS = refsJson as Record<string, Record<string, Record<string, Ref[]>>>

/** The diagram kit's instructions alone, for other callers that draw figures (the References page reader). */
export const DIAGRAM_GUIDE = SYSTEM.slice(SYSTEM.indexOf('Diagrams (the "diagram" field)'), SYSTEM.indexOf('Questions, continued')).trim()

const KINDS = new Set(['geometry', 'cuboid', 'barModel', 'barGraph', 'lineGraph', 'pie', 'table', 'numberLine', 'grid', 'pattern', 'group'])

/** Keep a diagram only if the figure kit can draw it, or it is plain SVG; anything else is dropped. */
export function cleanDiagram<T extends { diagram: string; diagramSize: string }>(q: T): T {
  const d = (q.diagram ?? '').trim()
  if (!d || q.diagramSize === 'none') return { ...q, diagram: '', diagramSize: 'none' }
  if (d.startsWith('{')) {
    try {
      const spec = JSON.parse(d) as { kind?: string }
      if (spec && KINDS.has(String(spec.kind))) return { ...q, diagram: JSON.stringify(spec) }
    } catch {
      /* not JSON */
    }
    return { ...q, diagram: '', diagramSize: 'none' }
  }
  if (/^<svg[\s>]/i.test(d) && /<\/svg>\s*$/i.test(d) && !/<script|on\w+=|href=/i.test(d)) return q
  return { ...q, diagram: '', diagramSize: 'none' }
}
function cleanDiagrams(ws: Worksheet): Worksheet {
  return { parts: ws.parts.map((p) => ({ ...p, questions: p.questions.map(cleanDiagram) })) }
}

/** One book question as a model: its text, answer and working, and the book's figure code when it had one. */
function refLine(r: Ref, withFig: boolean) {
  const opts = r.c?.length ? ` Options: ${r.c.join(' | ')}.` : ''
  const subs = r.subs?.length ? ` ${r.subs.map((s) => `(${s.l}) ${s.q}`).join(' ')}` : ''
  const fig = withFig && r.fig ? `\n       book figure code: ${r.fig}` : ''
  return `     reference: ${r.q}${subs}${opts} Answer: ${r.a}. Working: ${r.w.slice(0, 8).join(' / ')}${fig}`
}

/** A question from the teacher's References that a row is anchored to. */
export type Anchor = {
  uid: string
  text: string
  options: string[]
  answer: string
  topic: string
  qtype: string
  figure: string
  source: string
  /** The figure as diagram kit code, converted when the page was read. */
  diagram?: string
  /** The page image, only for a figure the kit could not draw. */
  image?: { data: string; media: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif' }
}

type Slot = { part: number; chapter: string; qtype: string; concept: string; type: 'mcq' | 'short' | 'long' | 'mixed'; difficulty: string; ref: Ref | null; anchor?: Anchor }

/**
 * Every question to write, in order. Question-by-question rows are taken as
 * they are; topic and mixed modes walk through each chapter's question types
 * so the questions differ, and each slot gets one book question as a model.
 */
function slots(spec: WorksheetSpec, anchors: Record<string, Anchor> = {}): Slot[] {
  const out: Slot[] = []
  const diffs = ['easy', 'medium', 'hard']
  const used = new Set<Ref>()
  const seed = Math.floor(Math.random() * 1000)
  const pickRef = (chapter: string, qtype: string, i: number) => {
    const all = REFS[spec.level]?.[chapter]?.[qtype] ?? []
    if (!all.length) return null
    // With diagrams on, lean on book questions that had a figure, so there is a drawing to start from.
    const pool = spec.diagrams === false ? all.filter((r) => !r.f).concat(all.filter((r) => r.f)) : all.filter((r) => r.fig).concat(all.filter((r) => !r.fig))
    // Never hand two slots the same book question (that makes twin questions), and start somewhere new each time.
    const start = (i + seed) % pool.length
    for (let k = 0; k < pool.length; k++) {
      const r = pool[(start + k) % pool.length]
      if (!used.has(r)) return used.add(r), r
    }
    return pool[start]
  }
  let n = 0
  spec.parts.forEach((p, pi) => {
    if (spec.mode === 'custom') {
      for (const r of p.rows) {
        // An anchored row follows the teacher's own question; the book reference would only pull it elsewhere.
        const anchor = r.uid ? anchors[r.uid.trim().toUpperCase()] : undefined
        if (anchor) out.push({ part: pi, chapter: r.chapter || anchor.topic, qtype: r.chapterPart || anchor.qtype, concept: r.concept, type: r.type, difficulty: r.difficulty, ref: null, anchor })
        else out.push({ part: pi, chapter: r.chapter, qtype: r.chapterPart, concept: r.concept, type: r.type, difficulty: r.difficulty, ref: r.chapterPart ? pickRef(r.chapter, r.chapterPart, n++) : null })
      }
      return
    }
    for (let i = 0; i < p.count; i++, n++) {
      const chapter = spec.topics[n % Math.max(1, spec.topics.length)] ?? spec.topics[0] ?? ''
      const types = Object.keys(REFS[spec.level]?.[chapter] ?? {})
      // Spread across the chapter's types: step through them so neighbours differ.
      const qtype = types.length ? types[(Math.floor(n / Math.max(1, spec.topics.length)) * 3 + i) % types.length] : ''
      out.push({ part: pi, chapter, qtype, concept: '', type: p.type, difficulty: spec.topicDifficulty?.[chapter] ?? (spec.difficulty === 'mixed' ? diffs[n % 3] : spec.difficulty), ref: qtype ? pickRef(chapter, qtype, n) : null })
    }
  })
  return out
}

function chunkPrompt(spec: WorksheetSpec, part: SpecPart, list: Slot[], from: number, total: number, batch: number, batches: number): string {
  const lines = [`Level: ${spec.level}`, `Section: ${part.label} (${total} questions in this section)`]
  lines.push(
    '',
    `Write questions ${from + 1} to ${from + list.length} of this section, one per line below, in order.${batches > 1 ? ` Other writers are writing the rest of the section at the same time (this is batch ${batch + 1} of ${batches}): use your own names and contexts, and do not repeat a set-up another batch is likely to use.` : ''}`
  )
  list.forEach((s, i) => {
    const type = s.type === 'mixed' ? 'your choice of mcq, short or long (mix them across the section)' : s.type
    lines.push(`  ${from + i + 1}. chapter "${s.chapter}"${s.qtype ? `, question type "${s.qtype}"` : ''}${s.concept ? `, concept "${s.concept}"` : ''}, format ${type}, ${s.difficulty}`)
    if (s.ref) lines.push(refLine(s.ref, spec.diagrams !== false))
    if (s.anchor) {
      const a = s.anchor
      const opts = a.options.length ? ` Options: ${a.options.join(' | ')}.` : ''
      const fig = a.diagram ? `\n       its figure code: ${a.diagram}` : a.figure ? `\n       its figure: ${a.figure}${a.image ? ' (the page it is on is attached as an image; copy that figure)' : ''}` : ''
      lines.push(`     ANCHOR ${a.uid} (from ${a.source}): ${a.text}${opts}${a.answer ? ` Answer: ${a.answer}.` : ''}${fig}`)
    }
  })
  if (list.some((s) => s.anchor))
    lines.push('', "An ANCHOR is a specific question the teacher chose. Write a close variant of it: the same skill, structure, number of steps, kind of figure and way of asking, at the line's difficulty and format. Change only the numbers, names and context, and make sure the new numbers work out cleanly. When it has a figure, draw the matching figure for your numbers.")
  if (list.some((s) => s.ref))
    lines.push('', 'Each reference is a question of that type from the assessment book. Write a derivative of it: the same story shape, the same given facts in the same order, the same unknown, the same parts (a), (b) and the same working method, at the line\'s difficulty and format. Change the names, the context and the numbers so they still work out cleanly; never copy a reference word for word, and never drift to a different problem.')
  lines.push(
    '',
    spec.diagrams === false
      ? 'Diagrams are OFF: no diagrams at all. Every question must be answerable from its words alone; diagram "" and diagramSize "none".'
      : 'Diagrams are ON: give a diagram to every question whose kind normally has a figure in a PSLE paper (angles, shapes, area and perimeter, circles, volume, nets, symmetry, graphs, tables, number lines, patterns). No bar model for a word problem unless its reference or anchor printed one. When a reference has book figure code, base the diagram on it.'
  )
  if (spec.notes.trim()) lines.push('', `Teacher's notes: ${spec.notes.trim()}`)
  lines.push('', `Return "instructions" (one short line telling pupils what to do in this section) and exactly ${list.length} questions.`)
  return lines.join('\n')
}

const PartSchema = z.object({ instructions: z.string(), questions: z.array(Question) })
type SpecPart = WorksheetSpec['parts'][number]

async function writeChunk(client: Anthropic, prompt: string, images: NonNullable<Anchor['image']>[] = []): Promise<z.infer<typeof PartSchema>> {
  for (let attempt = 1; ; attempt++) {
    try {
      const stream = client.messages.stream({
        model: MODEL,
        max_tokens: 32000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'high', format: zodOutputFormat(PartSchema) },
        system: SYSTEM,
        messages: [
          {
            role: 'user',
            content: images.length
              ? [...images.map((img) => ({ type: 'image' as const, source: { type: 'base64' as const, media_type: img.media, data: img.data } })), { type: 'text' as const, text: prompt }]
              : prompt,
          },
        ],
      })
      const message = await stream.finalMessage()
      if (message.stop_reason === 'refusal') throw new Error('The model declined to write this worksheet. Try different topics or notes.')
      if (message.stop_reason === 'max_tokens') throw new Error('A batch of questions was too long to finish. Try fewer questions.')
      const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
      return PartSchema.parse(JSON.parse(text))
    } catch (err) {
      // One retry for a dropped connection or a malformed reply; a refusal is final.
      if (attempt >= 2 || (err instanceof Error && err.message.startsWith('The model declined'))) throw err
    }
  }
}

/**
 * With our own Anthropic key, call Anthropic directly. Netlify (netlify dev and
 * deploys with AI Gateway on) points the SDK at its gateway through
 * ANTHROPIC_BASE_URL, which answers 401 for a key that is not its own and may not
 * carry the newest models.
 *
 * Refuses inside a Claude Code session (it sets CLAUDECODE=1 in every shell it
 * starts): conversions asked of Claude Code are done by hand, never on the owner's
 * paid key. The site's own users are unaffected, as Netlify never sets it.
 */
export function assertNotClaudeCode(): void {
  if (process.env.CLAUDECODE) {
    throw new Error('Paid AI API calls are blocked inside Claude Code. Do the conversion in-session instead.')
  }
}

export function anthropic(opts: { maxRetries?: number } = {}): Anthropic {
  assertNotClaudeCode()
  // CLAUDE_API_KEY first: Netlify swaps ANTHROPIC_API_KEY for its gateway token.
  const key = [process.env.CLAUDE_API_KEY, process.env.ANTHROPIC_API_KEY].find((k) => k?.startsWith('sk-ant-'))
  return key ? new Anthropic({ ...opts, apiKey: key, baseURL: 'https://api.anthropic.com' }) : new Anthropic(opts)
}

/** Writes the worksheet in parallel batches and puts it back together in order. */
export async function generateWorksheet(spec: WorksheetSpec, anchors: Record<string, Anchor> = {}): Promise<Worksheet> {
  const client = anthropic({ maxRetries: 3 })
  const all = slots(spec, anchors)
  const jobs: { part: number; from: number; list: Slot[]; batch: number; batches: number }[] = []
  spec.parts.forEach((_, pi) => {
    const mine = all.filter((s) => s.part === pi)
    const batches = Math.ceil(mine.length / CHUNK)
    for (let b = 0; b < batches; b++) jobs.push({ part: pi, from: b * CHUNK, list: mine.slice(b * CHUNK, (b + 1) * CHUNK), batch: b, batches })
  })
  const done = await Promise.all(
    jobs.map((j) =>
      writeChunk(
        client,
        chunkPrompt(spec, spec.parts[j.part], j.list, j.from, all.filter((s) => s.part === j.part).length, j.batch, j.batches),
        j.list.flatMap((s) => (s.anchor?.image ? [s.anchor.image] : []))
      )
    )
  )
  const parts = spec.parts.map((p, pi) => {
    const mine = jobs.map((j, i) => ({ j, r: done[i] })).filter((x) => x.j.part === pi)
    return { label: p.label, instructions: mine[0]?.r.instructions ?? '', questions: mine.flatMap((x) => x.r.questions) }
  })
  return cleanDiagrams({ parts })
}

const EditSchema = z.object({
  reply: z.string().describe('One or two plain sentences to the teacher saying what you changed.'),
  title: z.string().describe('The worksheet title, unchanged unless asked.'),
  subtitle: z.string().describe('The worksheet subtitle, unchanged unless asked.'),
  worksheet: WorksheetSchema,
})

const EDIT_RULES = `You are now editing a worksheet you wrote, as the teacher's copilot.
- Do exactly what the teacher asks, whether it is small (change a number, reword a question, swap a name, fix an answer) or large (add or remove questions or parts, change the difficulty, change the topic, rewrite a section).
- Leave everything the teacher did not ask about exactly as it was, word for word.
- Whenever a question changes, rewrite its answer key and re-check the answer. Keep marks, options and working lines consistent with the new question.
- If the request is unclear, make the most sensible change and say what you assumed in the reply.
- Return the whole worksheet, every part and question, not only the changed ones.`

export async function editWorksheet(input: {
  worksheet: Worksheet
  title: string
  subtitle: string
  chat: { role: 'user' | 'assistant'; text: string }[]
  message: string
}): Promise<z.infer<typeof EditSchema>> {
  const client = anthropic()
  const history = input.chat.slice(-8).map((m) => `${m.role === 'user' ? 'Teacher' : 'You'}: ${m.text}`).join('\n')
  const content = [
    `Current title: ${input.title}`,
    `Current subtitle: ${input.subtitle}`,
    'Current worksheet (JSON):',
    JSON.stringify(packFigures(input.worksheet)),
    history ? `\nEarlier in this chat:\n${history}` : '',
    `\nThe teacher asks: ${input.message}`,
  ].join('\n')
  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: 64000,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'medium', format: zodOutputFormat(EditSchema) },
    system: `${SYSTEM}\n\n${EDIT_RULES}`,
    messages: [{ role: 'user', content }],
  })
  const message = await stream.finalMessage()
  if (message.stop_reason === 'refusal') throw new Error('the model declined this change')
  if (message.stop_reason === 'max_tokens') throw new Error('the worksheet got too long to finish')
  const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
  const out = EditSchema.parse(JSON.parse(text))
  // An English worksheet stays English through an edit (cleanDiagrams keeps only the parts).
  return { ...out, worksheet: { ...(out.worksheet.subject ? { subject: out.worksheet.subject } : {}), ...cleanDiagrams(unpackFigures(out.worksheet)) } }
}

const FIGURES = new Set(['diagram', 'svg', 'gallery'])
type AnyBlock = Record<string, unknown> & { t: string; title?: string }

/** Figure blocks as { t, title, text: JSON } for the edit, so their fields need no schema of their own. */
export function packFigures(ws: Worksheet): Worksheet {
  return {
    ...ws,
    parts: ws.parts.map((p) => ({
      ...p,
      stimulus: p.stimulus?.map((b) => {
        const { t, title, ...rest } = b as unknown as AnyBlock
        return (FIGURES.has(t) ? { t, ...(title ? { title } : {}), text: JSON.stringify(rest) } : b) as (typeof p.stimulus & object)[number]
      }),
    })),
  }
}

/** Figure blocks back to their own fields after an edit; a figure whose JSON no longer reads, or a drawing that is no longer plain shapes, is dropped. */
export function unpackFigures(ws: Worksheet): Worksheet {
  return {
    ...ws,
    parts: ws.parts.map((p) => ({
      ...p,
      stimulus: p.stimulus?.flatMap((b) => {
        if (!FIGURES.has(b.t)) return [b]
        try {
          const fig = JSON.parse(b.text ?? '') as Record<string, unknown>
          const block = { ...fig, t: b.t, ...(b.title ? { title: b.title } : {}) } as AnyBlock
          if (b.t === 'svg' && !safeSvg(String(block.svg ?? ''))) return []
          if (b.t === 'diagram' && !['venn', 'cline', 'web', 'flow', 'cycle'].includes(String(block.kind))) return []
          if (b.t === 'gallery' && !Array.isArray(block.pictures)) return []
          return [block as unknown as typeof b]
        } catch {
          return []
        }
      }),
    })),
  }
}
