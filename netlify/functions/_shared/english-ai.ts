import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { z } from 'zod'
import stellar26 from '../../../src/data/stellar-2026.json' with { type: 'json' }
import stellar27 from '../../../src/data/stellar-2027.json' with { type: 'json' }
import tssJson from '../../../src/data/tss-archive.json' with { type: 'json' }
import type { EBlock } from '../../../src/lib/english.js'
import { safeSvg, type DiagramKind } from '../../../src/lib/english-figures.js'
import { isStellarUid, stellarHasPictures, stellarModels, stellarSheetText, type StellarSheet } from '../../../src/lib/stellar.js'
import type { TssSection } from '../../../src/lib/tss.js'
import { tssSectionText } from '../../../src/lib/tss.js'
import pictureJson from './stellar-pictures.json' with { type: 'json' }
import { anthropic, MODEL, type Worksheet, type WorksheetSpec } from './worksheet-ai.js'

export const TSS = tssJson as unknown as TssSection[]
const STELLAR = [...(stellar26 as unknown as StellarSheet[]), ...(stellar27 as unknown as StellarSheet[])]

/** The printed STELLAR pictures, cropped from the sheets (scripts/stellar/library.py). */
type LibraryPicture = { id: string; src: string; desc: string; level: string; sheet: string; style: string; w: number; h: number }
const LIBRARY = pictureJson as LibraryPicture[]
const PICTURE_BY_ID = new Map(LIBRARY.map((p) => [p.id, p]))

const SYSTEM = `You write Singapore primary school English worksheets (MOE syllabus, PSLE format) with answer keys.

You are given one section of an assessment book or learning sheet as a model. Write a NEW section of exactly the same kind: the same task, the same format, the same instructions style, the same number and kinds of questions and the same level of difficulty, with a new passage, new sentences and new answers. Never copy the model's passage, sentences or answers.

Content
- Everyday Singapore contexts (HDB estates, hawker centres, MRT, school, CCA, festivals) and names from Singapore's communities.
- Language right for the level: P1-P2 short simple sentences, P3-P4 longer, P5-P6 PSLE standard.
- Every question has one clearly correct answer that the passage, the pictures or the rules of grammar support.

Material shared by the questions goes in "stimulus", in order, as blocks:
- {"t":"p","title":"","text":"..."}: a passage. Paragraphs separated by a blank line ("\\n\\n"). Give it a title only if the model's passage had one.
- {"t":"box","items":["(A) although","(B) an", ...]}: a word box (grammar cloze, vocabulary cloze, warm-ups). Letters A, B, C... in order; skip I and O when the model does.
- {"t":"notice","title":"...","text":"line\\nline"}: a visual text (poster, flyer, notice, advertisement, invitation, menu) written out as lines.
- {"t":"table","title":"...","rows":[["Header","Header"],["cell","cell"]]}: a timetable, price list, graphic organiser with columns, or any table a visual text needs.
Leave "stimulus" empty when the questions stand alone (grammar MCQ, synthesis, single sentences).

Layout (the printer lays the section out from these; keep it as tidy as the model)
- "parts": one part, unless the model sheet has parts (A), (B), (C) with their own instructions: then the same parts, in order, each with its own "heading" ("A", "B"...), "instructions", "stimulus" and "questions". Question numbers count from 1 in each part.
- Tables: a header row first, every row the same number of cells. A graphic organiser or chart for the pupil to complete keeps those cells empty ("") and puts what goes in them in the answers; give each such cell its own question, in reading order.
- A question answered in the passage, a table cell or a diagram blank has "lines" 0 and its "text" says which blank or cell (e.g. "Row 2: what the habitat is made of"). A question answered on its own lines gets 1-2 for a word or sentence, 3-4 for two or more sentences.
- The instruction every question shares ("Rewrite using an expression for effect.") goes once in "instructions", never repeated at the start of each question. Each question's "text" is only its own item (the sentence to rewrite, the word to use).
- A worked example goes once in the stimulus, after any word box, as {"t":"example","text":"..."}: the question line(s) first, then the answer as the LAST line (e.g. "Auntie Lena was very tired.\\nAuntie Lena was dead on her feet."; for synthesis "Ali was tired. He finished his homework.\\nAlthough ______\\nAlthough Ali was tired, he finished his homework."). The printer labels them Question and Answer. Never put the example inside a question or make it a question. A model's example row in a table stays in the table.
- "instructions" are said once: no sentence in them repeated, and none of it said again at the start of the questions.

Pictures and diagrams (only when the prompt says drawings are on, and the model has a picture, a diagram or a graphic organiser, or the teacher asks for one)
- {"t":"diagram","kind":"...","title":"...","labels":[...],"groups":[[...]]}: a diagram the printer draws. Write NEW content for it, of the same kind as the model's. A blank for the pupil to fill is "____".
  - "venn": labels [left circle, right circle]; groups [[left only], [both], [right only]].
  - "cline": a word cline; labels [weakest end, strongest end] (e.g. "slightly", "extremely"); groups [[words from weakest to strongest]], some of them "____" for the pupil to fill from a word box.
  - "web": a mind map or word web; labels [centre]; groups [[branch heading, item, item], ...] (2 to 6 branches).
  - "flow": a sequence (story map, steps of a process, beginning-middle-end); groups [[step, step, ...]] (2 to 8).
  - "cycle": a cycle that loops back (life cycle, water cycle); groups [[stage, stage, ...]] (3 to 6).
- {"t":"picture","pictures":["L12","L40"],"labels":["1","2"]}: pictures from the PICTURE LIBRARY given in the prompt, by id, in order. "labels" numbers or names them for the questions (one per picture, or empty). Use library pictures whenever one shows what the questions need; never ask about anything a picture does not show.
- {"t":"svg","title":"","svg":"<svg viewBox=\\"0 0 W H\\" xmlns=\\"http://www.w3.org/2000/svg\\">...</svg>","alt":"what it shows"}: a NEW line drawing, when no library picture fits: a simple scene, an object, a map, a labelled diagram. Clear black line art like a colouring book: only svg, g, line, polyline, polygon, rect, circle, ellipse, path and text elements, presentation attributes only (no style, class, href, image, script, url(), entities). viewBox about 400 to 600 wide; strokes "#000", stroke-width 2 to 3, fill "none" or "#fff" (a few flat greys allowed); text at font-size 14 or more, every label clear of the lines and inside the edges. Draw recognisable shapes (people as simple figures with a round head, body and limbs; buildings, trees, animals by their outline). Keep it simple: under 60 elements.
- In "alt" and in every question, describe pictures by what they show, so the key makes sense.

Marks in the text (the printer depends on them)
- A numbered blank inside a passage: "(3) ________" with the question's number in this section, counting from 1. Every question of a cloze section is one numbered blank, in order; its "text" is the sentence that holds the blank.
- An editing passage: each error is an underlined word written "[[wrnog]](3)" in the passage, numbered from 1 in order; its "text" is the sentence that holds it, its answer the correct word.
- A blank inside a single sentence: "______" (six or more underscores). Synthesis questions: the sentence(s) to combine on one line, then on the next line the given word(s) with the blank, e.g. "Although ______".
- A word a question asks about inside a passage (vocabulary in context, meaning of a word): mark it "[[floated]](3)" in the passage, numbered like the blanks. That question's "text" is just "[[floated]]" (or a short question around it), with no number after it.
- Options are the bare words or phrases, never numbered: "drifted", not "(1) drifted". The printer numbers them.
- Instructions never state the marks; the printer adds the section total.
- Bold with **word**. Quote words from a passage with single quotes.

Questions
- "type": "mcq" (exactly 4 options, "correctOption" 0-3), "short" (a word, a phrase or one sentence) or "long" (an answer of two or more sentences, or a piece of writing).
- "lines": ruled lines for the pupil's answer: 0 for mcq and for blanks in a passage or a diagram, 1-2 short, 3-4 long, 20-30 for a composition or situational writing task.
- "answer": the answer exactly as a teacher's key would give it (the word, the corrected word, the full rewritten sentence, a model answer). For a word-box cloze give the letter and word, e.g. "J (since)". For blanks in a diagram, the words in order.
- "explanation": REQUIRED for every question, never empty or vague. Give the actual reason the answer is right, at the pupil's level, in one or two sentences, as a good teacher's key would. Never write only "clue in the sentence", "refer to the passage" or "spelling".
  - Grammar and grammar cloze: name the rule and show where it applies in this sentence, e.g. "'Neither ... nor' agrees with the nearer subject, 'the players', which is plural, so 'were'." Add why the tempting wrong option fails when there is a trap.
  - Vocabulary and vocabulary cloze: give the meaning of the answer and the words in the sentence that point to it, and why a near-miss does not fit.
  - Editing: say whether it is spelling or grammar, then the rule, e.g. "Grammar: 'had' is followed by the past participle, so 'had washed'." or "Spelling: 'necessary' has one c and double s."
  - Synthesis: name the structure and what changes, e.g. "'Although' joins two contrasting ideas; drop 'but' and keep one clause."
  - Comprehension, visual text and pictures: quote or point to the exact line, part of the text or part of the picture that gives the answer, and explain the inference. Add the mark scheme (e.g. "1 mark each for any two") for answers worth more than 1 mark.
  - Composition and situational writing: why the model scores well and the marking points (purpose, audience, tone, every point covered, content and language).
- "marks": as in the model (1 each when the model sheet gives none).`

const Block = z.object({
  t: z.enum(['p', 'box', 'notice', 'table', 'example', 'diagram', 'picture', 'svg']),
  title: z.string(),
  text: z.string().describe('For p, notice and example; empty otherwise.'),
  items: z.array(z.string()).describe('For box; empty otherwise.'),
  rows: z.array(z.array(z.string())).describe('For table; empty otherwise.'),
  kind: z.enum(['', 'venn', 'cline', 'web', 'flow', 'cycle']).describe('For diagram; empty otherwise.'),
  labels: z.array(z.string()).describe('For diagram (its labels) and picture (one label per picture, or empty); empty otherwise.'),
  groups: z.array(z.array(z.string())).describe('For diagram; empty otherwise.'),
  pictures: z.array(z.string()).describe('For picture: library ids such as "L12"; empty otherwise.'),
  svg: z.string().describe('For svg: the whole <svg> element; empty otherwise.'),
  alt: z.string().describe('For svg and picture: what it shows; empty otherwise.'),
})
const EQuestion = z.object({
  type: z.enum(['mcq', 'short', 'long']),
  concept: z.string().describe('The skill tested, short (e.g. "Subject-verb agreement", "Inference").'),
  text: z.string(),
  options: z.array(z.string()),
  correctOption: z.number().int(),
  marks: z.number().int(),
  lines: z.number().int(),
  answer: z.string(),
  explanation: z.string().describe('The reason the answer is right: the grammar rule, meaning or text evidence applied to this question. Never empty.'),
})
const EPart = z.object({ heading: z.string().describe('"" for a one-part section, else "A", "B"...'), instructions: z.string(), stimulus: z.array(Block), questions: z.array(EQuestion) })
const ESection = z.object({
  name: z.string().describe('What this section is, as an assessment book heads it: the task, not the broad skill. E.g. "Grammar Cloze", "Vocabulary Cloze", "Expressions for Effect", "Similes", "Synthesis and Transformation", "Editing", "Comprehension", "Visual Text", "Word Cline". Never just "Vocabulary" or "Grammar".'),
  parts: z.array(EPart).describe('One part, or the model sheet\'s parts (A), (B)... in order.') })
type ESectionT = z.infer<typeof ESection>

/** What a section is modelled on: a TSS book section or a STELLAR learning sheet, as text. */
type Model = { kind: string; heading: string; text: string; count: number; focus?: string; pictures: boolean; level: string; sheet?: string }

/** A STELLAR sheet by its id (S27-P3C-02) or one of its questions' UIDs. */
function stellarModel(ref: string): Model | null {
  const r = ref.trim().toUpperCase()
  const sheet = STELLAR.find((s) => s.id.toUpperCase() === r) ?? STELLAR.find((s) => s.parts.some((p) => p.questions.some((q) => q.uid.toUpperCase() === r)))
  if (!sheet) return null
  const focus = sheet.id.toUpperCase() === r ? undefined : sheet.parts.flatMap((p) => p.questions).find((q) => q.uid.toUpperCase() === r)?.uid
  const blocks = [...sheet.blocks, ...sheet.parts.flatMap((p) => p.blocks)]
  return {
    kind: sheet.skill || sheet.title,
    heading: `STELLAR ${sheet.year} ${sheet.level} learning sheet, ${sheet.skill}`,
    text: stellarSheetText(sheet, focus),
    count: sheet.parts.reduce((n, p) => n + p.questions.length, 0),
    focus,
    pictures: blocks.some((b) => b.t === 'pic' || b.t === 'img'),
    level: sheet.level,
    sheet: sheet.id,
  }
}

/** The model for a part: the STELLAR sheet or TSS section the teacher chose (by id or a question UID), else one of the part's type. With drawings off, a chosen model is kept (its pictures are written in words) but a random one is picked from those without pictures. */
export function modelFor(level: string, part: { source?: string; chapter?: string; ref?: string }, drawings: boolean, seed: number): Model | null {
  const ref = part.ref?.trim()
  if (ref && isStellarUid(ref)) {
    const m = stellarModel(ref)
    if (m) return m
  }
  const pick = <T,>(all: T[], pictured: (x: T) => boolean): T | undefined => {
    const list = drawings ? all : all.filter((x) => !pictured(x)).length ? all.filter((x) => !pictured(x)) : all
    return list.length ? list[seed % list.length] : undefined
  }
  if (part.source === 'stellar' && !ref) {
    const sheet = pick(stellarModels(STELLAR, level, part.chapter || undefined), stellarHasPictures)
    return sheet ? stellarModel(sheet.id) : null
  }
  const tss = (section: TssSection, focus?: string): Model => ({
    kind: section.chapter,
    heading: `TSS ${section.level} English, ${section.source === 'exam' ? section.paper ?? 'examination' : section.chapter}`,
    text: tssSectionText(section, focus),
    count: section.questions.length,
    focus,
    pictures: section.blocks.some((b) => b.t === 'img'),
    level: section.level,
  })
  if (ref) {
    const r = ref.toUpperCase()
    const bySection = TSS.find((s) => s.id.toUpperCase() === r)
    if (bySection) return tss(bySection)
    const byQ = TSS.find((s) => s.questions.some((q) => q.uid.toUpperCase() === r))
    if (byQ) return tss(byQ, byQ.questions.find((q) => q.uid.toUpperCase() === r)!.uid)
  }
  const pool = TSS.filter((s) => s.level === level && (!part.chapter || s.chapter === part.chapter) && s.questions.length)
  const practice = pool.filter((s) => s.source === 'practice')
  const chosen = pick(practice.length ? practice : pool, (s) => s.blocks.some((b) => b.t === 'img'))
  return chosen ? tss(chosen) : null
}

const wantsPictures = (notes: string) => /\b(picture|pictures|image|images|photo|photos|drawing|illustrat|diagram|graphic organi[sz]er|mind ?map|venn|cline|flow ?chart)/i.test(notes)

/** Library pictures offered for a part: the model sheet's own first, then others near the level, at most `max`. */
function libraryFor(level: string, sheet: string | undefined, seed: number, max = 140): LibraryPicture[] {
  const n = (l: string) => Number(l.slice(1)) || 0
  const own = LIBRARY.filter((p) => sheet && p.sheet.slice(4) === sheet.slice(4))
  const near = LIBRARY.filter((p) => !own.includes(p) && Math.abs(n(p.level) - n(level)) <= 1)
  const rest = LIBRARY.filter((p) => !own.includes(p) && !near.includes(p))
  // A different slice each time, so worksheets do not all reuse the same pictures.
  const rotate = <T,>(a: T[]) => (a.length ? [...a.slice(seed % a.length), ...a.slice(0, seed % a.length)] : a)
  return [...own, ...rotate(near), ...rotate(rest)].slice(0, max)
}

function partPrompt(spec: WorksheetSpec, part: WorksheetSpec['parts'][number], model: Model, count: number, seed: number, drawings: boolean): string {
  const lines = [
    `Level: ${spec.level}`,
    `Section: ${part.label}${part.chapter ? `, ${part.chapter}` : ''}`,
    `Difficulty: ${spec.difficulty}`,
    '',
    `MODEL SECTION (${model.heading}):`,
    model.text,
    '',
    model.focus
      ? `The teacher picked the question marked >>>. Write a section of that kind with ${count} questions, each a close variant of the marked question (same skill, same way of asking), sharing a new passage or picture if the model has one.`
      : `Write a new section of this kind with exactly ${count} questions in all${count !== model.count ? ` (the model has ${model.count}; keep its mix of question kinds in proportion)` : ''}.`,
    'Return "parts": each with "heading", "instructions" (in the model\'s style, with question numbers counting from 1 in that part), "stimulus" and "questions".',
    '',
    drawings ? 'Drawings are ON.' : 'Drawings are OFF: never use diagram, picture or svg blocks. Write what the model shows in pictures as words instead: a poster, flyer or notice as a notice block, a graphic organiser or chart as a table (empty cells to fill), a scene as a short passage. Every question must be answerable from words alone.',
  ]
  if (drawings && (model.pictures || wantsPictures(spec.notes))) {
    lines.push(
      '',
      'The model has pictures or diagrams (described in [PICTURE ...]). Give your section its own: a diagram block for a graphic organiser (Venn, cline, mind map, sequence, cycle), library pictures when they show what your questions need, or a new svg line drawing when none fits. Change the content (new words, new scene), keep the kind of picture and task.',
      '',
      'PICTURE LIBRARY (id, level, style, size in mm: what it shows):',
      ...libraryFor(spec.level, model.sheet, seed).map((p) => `${p.id} (${p.level}, ${p.style}, ${p.w}x${p.h}): ${p.desc}`),
    )
  }
  if (spec.notes.trim()) lines.push('', `Teacher's notes: ${spec.notes.trim()}`)
  return lines.join('\n')
}

async function writeSection(prompt: string): Promise<ESectionT> {
  const client = anthropic({ maxRetries: 3 })
  for (let attempt = 1; ; attempt++) {
    try {
      const stream = client.messages.stream({
        model: MODEL,
        max_tokens: 32000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'medium', format: zodOutputFormat(ESection) },
        system: SYSTEM,
        messages: [{ role: 'user', content: prompt }],
      })
      const message = await stream.finalMessage()
      if (message.stop_reason === 'refusal') throw new Error('The model declined to write this worksheet. Try different sections or notes.')
      if (message.stop_reason === 'max_tokens') throw new Error('A section was too long to finish. Try fewer questions.')
      const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
      const section = ESection.parse(JSON.parse(text))
      if (!section.parts.some((p) => p.questions.length)) throw new Error('A section came back with no questions')
      const thin = section.parts.flatMap((p) => p.questions).filter((q) => q.explanation.trim().length < 20 || /^(clue in the (sentence|passage)|refer to the (passage|text)|spelling|grammar)\.?$/i.test(q.explanation.trim()))
      // A key without reasons is not finished: try once more, then keep what we have rather than fail.
      if (thin.length && attempt < 2) throw new Error(`${thin.length} answers had no reason`)
      return section
    } catch (err) {
      if (attempt >= 2 || (err instanceof Error && err.message.startsWith('The model declined'))) throw err
    }
  }
}

/** A written block as the worksheet's: library ids become their pictures, diagrams and drawings are checked; anything unusable is dropped. */
export function toEBlock(b: z.infer<typeof Block>, drawings = true): EBlock | null {
  const title = b.title || undefined
  if (!drawings && (b.t === 'diagram' || b.t === 'picture' || b.t === 'svg')) return null
  switch (b.t) {
    case 'box':
      return b.items.length ? { t: 'box', items: b.items, title } : null
    case 'table': {
      // Every row as wide as the widest, so the printed grid has no ragged edges.
      const rows = b.rows.filter((r) => r.length)
      const w = Math.max(0, ...rows.map((r) => r.length))
      return rows.length ? { t: 'table', rows: rows.map((r) => [...r, ...Array(w - r.length).fill('')]), title } : null
    }
    case 'diagram': {
      if (!b.kind || !b.groups.some((g) => g.length)) return null
      return { t: 'diagram', kind: b.kind as DiagramKind, title, labels: b.labels, groups: b.groups.map((g) => g.slice(0, 12)).slice(0, 8) }
    }
    case 'picture': {
      const pictures = b.pictures.flatMap((id, i) => {
        const p = PICTURE_BY_ID.get(id.trim().toUpperCase())
        return p ? [{ src: p.src, w: p.w, h: p.h, alt: p.desc, label: b.labels[i] || undefined }] : []
      })
      return pictures.length ? { t: 'gallery', pictures, title } : null
    }
    case 'svg':
      return safeSvg(b.svg) ? { t: 'svg', svg: b.svg.trim(), title, alt: b.alt || undefined } : null
    default:
      return b.text.trim() ? { t: b.t, text: b.text, title } : null
  }
}

/** An English worksheet: each section written in parallel from its TSS or STELLAR model; a model sheet's parts (A), (B) print as parts of its section. */
export async function generateEnglish(spec: WorksheetSpec): Promise<Worksheet> {
  const seed = Math.floor(Math.random() * 1000)
  const drawings = spec.diagrams !== false
  const kinds: string[] = []
  const jobs = spec.parts.map((p, i) => {
    const model = modelFor(spec.level, p, drawings, seed + i * 7)
    if (!model) throw new Error(`No ${p.source === 'stellar' ? 'STELLAR sheet' : 'TSS section'} to model ${p.label} on.`)
    // A TSS chapter already names the task (Grammar Cloze); a STELLAR skill is broad (Vocabulary), so the writer names those.
    kinds[i] = p.source === 'stellar' || isStellarUid(p.ref?.trim() ?? '') ? '' : p.chapter || model.kind
    const count = Math.max(1, Math.min(40, p.count || model.count))
    return writeSection(partPrompt(spec, p, model, count, seed + i * 31, drawings))
  })
  const done = await Promise.all(jobs)
  return {
    subject: 'english',
    parts: spec.parts.flatMap((p, i) => {
      const subs = done[i].parts.filter((s) => s.questions.length)
      return subs.map((r, k) => ({
        label: subs.length > 1 ? `${p.label} (${r.heading.trim() || String.fromCharCode(65 + k)})` : p.label,
        title: k === 0 ? kinds[i] || done[i].name.trim() || undefined : undefined,
        instructions: r.instructions,
        stimulus: r.stimulus.flatMap((b) => toEBlock(b, drawings) ?? []),
        questions: r.questions.map((q) => ({
          type: q.type,
          concept: q.concept,
          text: q.text,
          marks: q.marks,
          options: q.type === 'mcq' ? q.options : [],
          correctOption: q.type === 'mcq' ? q.correctOption : -1,
          workingLines: q.lines,
          subparts: [],
          answer: q.answer,
          steps: [],
          explanation: q.explanation,
          diagram: '',
          diagramSize: 'none' as const,
        })),
      }))
    }),
  } as Worksheet
}
