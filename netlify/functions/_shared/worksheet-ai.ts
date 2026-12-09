import Anthropic from '@anthropic-ai/sdk'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { z } from 'zod'
import refsJson from './worksheet-refs.json' with { type: 'json' }

/** What the teacher asked for. Parts carry either a count (topic / mixed modes) or one row per question (custom mode). */
export const SpecSchema = z.object({
  level: z.string(),
  mode: z.enum(['topic', 'mixed', 'custom']),
  topics: z.array(z.string()),
  difficulty: z.enum(['easy', 'medium', 'hard', 'mixed']),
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
        })
      ),
    })
  ),
  notes: z.string(),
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
  text: z.string(),
  marks: z.number().int(),
  options: z.array(z.string()).describe('Exactly 4 options for mcq, otherwise empty.'),
  correctOption: z.number().int().describe('0-3 for mcq, otherwise -1.'),
  workingLines: z.number().int().describe('Lines of working space a pupil needs: 2-4 short, 6-12 long.'),
  subparts: z.array(Sub).describe('Parts (a), (b) for long questions; otherwise empty.'),
  answer: z.string().describe('Final answer with units. If there are subparts, summarise as "(a) ... (b) ...".'),
  steps: z.array(Step).describe('Worked solution. Empty when the question has subparts (each subpart has its own steps).'),
})
export const WorksheetSchema = z.object({
  parts: z.array(
    z.object({
      label: z.string(),
      instructions: z.string(),
      questions: z.array(Question),
    })
  ),
})
export type Worksheet = z.infer<typeof WorksheetSchema>

const SYSTEM = `You write Singapore primary school mathematics worksheets (MOE syllabus, PSLE style) with step-by-step answer keys.

Questions
- Write original questions. Use everyday Singapore contexts and a variety of names from Singapore's communities.
- Choose numbers that work out cleanly. Questions must not need a diagram, picture or graph.
- Match the requested level, chapter, concept, question type and difficulty exactly. Easy is one step, medium two or three, hard is multi-step PSLE Paper 2 style.
- mcq: exactly 4 options, one correct, the others common mistakes. short: one answer, 1-2 marks. long: a word problem worth 3-5 marks, often with parts (a) and (b).

Notation (the renderer depends on it)
- Write every fraction as [a/b] and every mixed number as [w a/b], e.g. [3/4], [2 1/3]. Never write a fraction any other way.
- Use × and ÷, not * or /. Decimals keep the leading zero (0.5, not .5). Money as $12.50. Give units in answers.

Answer key
- One step per line. A step with "=" puts the left side in "left" and the right side in "right". When the next line continues the same working, leave "left" empty and put the next value in "right", so the "=" signs line up.
- Never put an "=" inside "left" or "right" of an "=" step: "Ravi = 5 × 8 = 40" must be two steps, left "Ravi" right "5 × 8", then left "" right "40". One "=" per line.
- A step without "=" (a statement such as "3 units = 36") puts the whole statement in "left" and leaves "right" empty.
- "why" is a short reason a child understands (e.g. "flip the divisor and multiply"), or empty when the step is obvious. No full stops at the end of steps.
- Solve every question yourself and check the answer before writing it. The final answer must match the working.`

type Ref = { s: string; m: number; q: string; c?: string[]; subs?: { l: string; q: string; a: string }[]; a: string; w: string[]; f: number }
const REFS = refsJson as Record<string, Record<string, Record<string, Ref[]>>>

/** Up to two book questions of the chosen question type, those without a diagram first. */
function references(level: string, chapter: string, qtype: string): string[] {
  const all = REFS[level]?.[chapter]?.[qtype] ?? []
  const pick = [...all.filter((r) => !r.f), ...all.filter((r) => r.f)].slice(0, 2)
  return pick.map((r) => {
    const opts = r.c?.length ? ` Options: ${r.c.join(' | ')}.` : ''
    const subs = r.subs?.length ? ` ${r.subs.map((s) => `(${s.l}) ${s.q}`).join(' ')}` : ''
    return `     reference${r.f ? ' (the book drew a diagram for this one)' : ''}: ${r.q}${subs}${opts} Answer: ${r.a}. Working: ${r.w.join(' / ')}`
  })
}

function describe(spec: WorksheetSpec): string {
  const lines = [`Level: ${spec.level}`, `Overall difficulty: ${spec.difficulty}`]
  if (spec.mode !== 'custom') lines.push(`Topics: ${spec.topics.join('; ')}${spec.mode === 'mixed' ? ' (spread questions across these topics)' : ''}`)
  lines.push('', 'Parts, in order:')
  let anyRefs = false
  for (const p of spec.parts) {
    if (spec.mode === 'custom') {
      lines.push(`- ${p.label}: ${p.rows.length} questions, one per row:`)
      p.rows.forEach((r, i) => {
        lines.push(`  ${i + 1}. chapter "${r.chapter}"${r.chapterPart ? `, question type "${r.chapterPart}"` : ''}${r.concept ? `, concept "${r.concept}"` : ''}, format ${r.type}, ${r.difficulty}`)
        if (r.chapterPart) {
          const refs = references(spec.level, r.chapter, r.chapterPart)
          if (refs.length) anyRefs = true
          lines.push(...refs)
        }
      })
    } else {
      lines.push(`- ${p.label}: exactly ${p.count} questions, type ${p.type === 'mixed' ? 'a mix of mcq, short and long' : p.type}`)
    }
  }
  if (anyRefs)
    lines.push(
      '',
      'The references are questions of the chosen type from the assessment book. Write a new question that tests the same idea in the same way, with the same structure and number of steps, at the row\'s difficulty and format. Change the names, the context and the numbers; never copy a reference. If a reference needed a diagram, give the same information in words instead.'
    )
  if (spec.notes.trim()) lines.push('', `Teacher's notes: ${spec.notes.trim()}`)
  lines.push('', 'Return the parts with the same labels and exactly the requested number of questions in each.')
  return lines.join('\n')
}

export async function generateWorksheet(spec: WorksheetSpec): Promise<Worksheet> {
  const client = new Anthropic()
  // Streamed: a long worksheet with a full answer key can run for minutes.
  const stream = client.messages.stream({
    model: 'claude-sonnet-5',
    max_tokens: 64000,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'high', format: zodOutputFormat(WorksheetSchema) },
    system: SYSTEM,
    messages: [{ role: 'user', content: describe(spec) }],
  })
  const message = await stream.finalMessage()
  if (message.stop_reason === 'refusal') throw new Error('The model declined to write this worksheet. Try different topics or notes.')
  if (message.stop_reason === 'max_tokens') throw new Error('The worksheet was too long to finish. Try fewer questions.')
  const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
  return WorksheetSchema.parse(JSON.parse(text))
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
  const client = new Anthropic()
  const history = input.chat.slice(-8).map((m) => `${m.role === 'user' ? 'Teacher' : 'You'}: ${m.text}`).join('\n')
  const content = [
    `Current title: ${input.title}`,
    `Current subtitle: ${input.subtitle}`,
    'Current worksheet (JSON):',
    JSON.stringify(input.worksheet),
    history ? `\nEarlier in this chat:\n${history}` : '',
    `\nThe teacher asks: ${input.message}`,
  ].join('\n')
  const stream = client.messages.stream({
    model: 'claude-sonnet-5',
    max_tokens: 64000,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'high', format: zodOutputFormat(EditSchema) },
    system: `${SYSTEM}\n\n${EDIT_RULES}`,
    messages: [{ role: 'user', content }],
  })
  const message = await stream.finalMessage()
  if (message.stop_reason === 'refusal') throw new Error('the model declined this change')
  if (message.stop_reason === 'max_tokens') throw new Error('the worksheet got too long to finish')
  const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
  return EditSchema.parse(JSON.parse(text))
}
