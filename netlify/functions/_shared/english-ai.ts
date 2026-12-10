import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { z } from 'zod'
import tssJson from '../../../src/data/tss-archive.json' with { type: 'json' }
import type { TssSection } from '../../../src/lib/tss.js'
import { tssSectionText } from '../../../src/lib/tss.js'
import { anthropic, MODEL, type Worksheet, type WorksheetSpec } from './worksheet-ai.js'

export const TSS = tssJson as unknown as TssSection[]

const SYSTEM = `You write Singapore primary school English worksheets (MOE syllabus, PSLE format) with answer keys.

You are given one section of an assessment book as a model. Write a NEW section of exactly the same kind: the same task, the same format, the same instructions style, the same number and kinds of questions and the same level of difficulty, with a new passage, new sentences and new answers. Never copy the model's passage, sentences or answers.

Content
- Everyday Singapore contexts (HDB estates, hawker centres, MRT, school, CCA, festivals) and names from Singapore's communities.
- Language right for the level: P1-P2 short simple sentences, P3-P4 longer, P5-P6 PSLE standard.
- Every question has one clearly correct answer that the passage or the rules of grammar support.

Material shared by the questions goes in "stimulus", in order, as blocks:
- {"t":"p","title":"","text":"..."}: a passage. Paragraphs separated by a blank line ("\\n\\n"). Give it a title only if the model's passage had one.
- {"t":"box","items":["(A) although","(B) an", ...]}: a word box (grammar cloze, vocabulary cloze, warm-ups). Letters A, B, C... in order; skip I and O when the model does.
- {"t":"notice","title":"...","text":"line\\nline"}: a visual text (poster, flyer, notice, advertisement, invitation, menu) written out as lines. Use this instead of a picture.
- {"t":"table","title":"...","rows":[["Header","Header"],["cell","cell"]]}: a timetable, price list or any table a visual text needs.
Leave "stimulus" empty when the questions stand alone (grammar MCQ, synthesis, single sentences).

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
- "lines": ruled lines for the pupil's answer: 0 for mcq and for blanks in a passage, 1-2 short, 3-4 long, 20-30 for a composition or situational writing task.
- "answer": the answer exactly as a teacher's key would give it (the word, the corrected word, the full rewritten sentence, a model answer). For a word-box cloze give the letter and word, e.g. "J (since)".
- "explanation": REQUIRED for every question, never empty or vague. Give the actual reason the answer is right, at the pupil's level, in one or two sentences, as a good teacher's key would. Never write only "clue in the sentence", "refer to the passage" or "spelling".
  - Grammar and grammar cloze: name the rule and show where it applies in this sentence, e.g. "'Neither ... nor' agrees with the nearer subject, 'the players', which is plural, so 'were'." Add why the tempting wrong option fails when there is a trap.
  - Vocabulary and vocabulary cloze: give the meaning of the answer and the words in the sentence that point to it, and why a near-miss does not fit.
  - Editing: say whether it is spelling or grammar, then the rule, e.g. "Grammar: 'had' is followed by the past participle, so 'had washed'." or "Spelling: 'necessary' has one c and double s."
  - Synthesis: name the structure and what changes, e.g. "'Although' joins two contrasting ideas; drop 'but' and keep one clause."
  - Comprehension and visual text: quote or point to the exact line or part of the text that gives the answer, and explain the inference. Add the mark scheme (e.g. "1 mark each for any two") for answers worth more than 1 mark.
  - Composition and situational writing: why the model scores well and the marking points (purpose, audience, tone, every point covered, content and language).
- "marks": as in the model.`

const Block = z.object({
  t: z.enum(['p', 'box', 'notice', 'table']),
  title: z.string(),
  text: z.string().describe('For p and notice; empty otherwise.'),
  items: z.array(z.string()).describe('For box; empty otherwise.'),
  rows: z.array(z.array(z.string())).describe('For table; empty otherwise.'),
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
const EPart = z.object({ instructions: z.string(), stimulus: z.array(Block), questions: z.array(EQuestion) })
type EPartT = z.infer<typeof EPart>

/** The model section for a part: the one the teacher chose (by section id or a question UID), else one from the chapter. */
export function modelSection(level: string, chapter: string | undefined, ref: string | undefined, seed: number): { section: TssSection; focus?: string } | null {
  if (ref) {
    const r = ref.trim().toUpperCase()
    const bySection = TSS.find((s) => s.id.toUpperCase() === r)
    if (bySection) return { section: bySection }
    const byQ = TSS.find((s) => s.questions.some((q) => q.uid.toUpperCase() === r))
    if (byQ) return { section: byQ, focus: byQ.questions.find((q) => q.uid.toUpperCase() === r)!.uid }
  }
  const pool = TSS.filter((s) => s.level === level && (!chapter || s.chapter === chapter) && s.questions.length)
  const practice = pool.filter((s) => s.source === 'practice')
  const list = practice.length ? practice : pool
  return list.length ? { section: list[seed % list.length] } : null
}

function partPrompt(spec: WorksheetSpec, part: WorksheetSpec['parts'][number], model: { section: TssSection; focus?: string }, count: number): string {
  const s = model.section
  const lines = [
    `Level: ${spec.level}`,
    `Section: ${part.label}${part.chapter ? `, ${part.chapter}` : ''}`,
    `Difficulty: ${spec.difficulty}`,
    '',
    `MODEL SECTION (TSS ${s.level} English, ${s.source === 'exam' ? s.paper ?? 'examination' : s.chapter}):`,
    tssSectionText(s, model.focus),
    '',
    model.focus
      ? `The teacher picked the question marked >>>. Write a section of that kind with ${count} questions, each a close variant of the marked question (same skill, same way of asking), sharing a new passage if the model has one.`
      : `Write a new section of this kind with exactly ${count} questions${count !== s.questions.length ? ` (the model has ${s.questions.length}; keep its mix of question kinds in proportion)` : ''}.`,
    'Return "instructions" (the section instructions, in the model\'s style, with the question numbers of your section counting from 1), "stimulus" and "questions".',
  ]
  if (s.blocks.some((b) => b.t === 'img')) lines.push('', 'The model has a picture. Do not refer to pictures: write any visual text out as a notice or table block, and make every question answerable from words.')
  if (spec.notes.trim()) lines.push('', `Teacher's notes: ${spec.notes.trim()}`)
  return lines.join('\n')
}

async function writePart(prompt: string): Promise<EPartT> {
  const client = anthropic({ maxRetries: 3 })
  for (let attempt = 1; ; attempt++) {
    try {
      const stream = client.messages.stream({
        model: MODEL,
        max_tokens: 32000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'medium', format: zodOutputFormat(EPart) },
        system: SYSTEM,
        messages: [{ role: 'user', content: prompt }],
      })
      const message = await stream.finalMessage()
      if (message.stop_reason === 'refusal') throw new Error('The model declined to write this worksheet. Try different sections or notes.')
      if (message.stop_reason === 'max_tokens') throw new Error('A section was too long to finish. Try fewer questions.')
      const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
      const part = EPart.parse(JSON.parse(text))
      const thin = part.questions.filter((q) => q.explanation.trim().length < 20 || /^(clue in the (sentence|passage)|refer to the (passage|text)|spelling|grammar)\.?$/i.test(q.explanation.trim()))
      // A key without reasons is not finished: try once more, then keep what we have rather than fail.
      if (thin.length && attempt < 2) throw new Error(`${thin.length} answers had no reason`)
      return part
    } catch (err) {
      if (attempt >= 2 || (err instanceof Error && err.message.startsWith('The model declined'))) throw err
    }
  }
}

/** An English worksheet: each part is one section written in parallel from its TSS model. */
export async function generateEnglish(spec: WorksheetSpec): Promise<Worksheet> {
  const seed = Math.floor(Math.random() * 1000)
  const kinds: string[] = []
  const jobs = spec.parts.map((p, i) => {
    const model = modelSection(spec.level, p.chapter, p.ref, seed + i * 7)
    if (!model) throw new Error(`No TSS section to model ${p.label} on.`)
    kinds[i] = p.chapter || model.section.chapter
    const count = Math.max(1, Math.min(40, p.count || model.section.questions.length))
    return writePart(partPrompt(spec, p, model, count))
  })
  const done = await Promise.all(jobs)
  return {
    subject: 'english',
    parts: spec.parts.map((p, i) => {
      const r = done[i]
      return {
        label: p.label,
        title: kinds[i],
        instructions: r.instructions,
        stimulus: r.stimulus.map((b) =>
          b.t === 'box' ? { t: 'box' as const, items: b.items, title: b.title || undefined } : b.t === 'table' ? { t: 'table' as const, rows: b.rows, title: b.title || undefined } : { t: b.t, text: b.text, title: b.title || undefined }
        ),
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
      }
    }),
  } as Worksheet
}
