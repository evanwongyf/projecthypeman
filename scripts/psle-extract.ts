/**
 * Reads rendered PSLE Mathematics papers into the past-year archive.
 *   npx tsx --env-file=.env scripts/psle-extract.ts <pagesDir> <outDir> [years…]
 * <pagesDir> holds manifest.json ({year: {"1A"|"1B"|"2"|"ANS": [png…]}}) and the page images.
 * Each question page and each year's answer booklet is read once into <outDir>; reruns skip what is done.
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'
import { join } from 'node:path'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { z } from 'zod'
import { anthropic, cleanDiagram, DIAGRAM_GUIDE } from '../netlify/functions/_shared/worksheet-ai.js'
import { patternProblems } from '../netlify/functions/_shared/reference-ai.js'
import { PSLE_TOPICS } from '../src/lib/psle-topics.js'

const MODEL = 'claude-opus-5-5'
const [pagesDir, outDir, ...only] = process.argv.slice(2)
if (!pagesDir || !outDir) throw new Error('usage: psle-extract.ts <pagesDir> <outDir> [years…]')

const topicList = Object.entries(PSLE_TOPICS)
  .map(([t, cs]) => `- ${t}: ${cs.join(' | ')}`)
  .join('\n')

const Q = z.object({
  number: z.string().describe('The question number as printed, e.g. "7". "cont" if this is the rest of a question begun on the previous page.'),
  text: z
    .string()
    .describe(
      'The full question, word for word, laid out as printed: one line per paragraph (separated by a newline), each figure where it is printed as its own line "[FIGURE]" (or "[FIG 1]", "[FIG 2]" when there are several), each part on its own line starting "(a)", "(b)", and the marks printed at the right kept at the end of their line as "[1]", "[2]". Fractions as [a/b], mixed numbers as [w a/b]. A shared stem ("Use the information below to answer Questions 10 and 11.") and its figure are copied into each question it belongs to. Leave out the question number, the "Ans:" lines and answer boxes.'
    ),
  options: z.array(z.string()).describe('The four MCQ options in order, without their (1)–(4); [] if not MCQ.'),
  marks: z.number().int().nullable().describe('Total marks for the question: the sum of its [n] marks. Booklet A MCQs: 1 for Questions 1–10 and 2 for 11–15 in papers to 2020; from 2021, 1 for 1–10 and 2 for 11–18. Booklet B in papers to 2020: 1 for Questions 16–25 and 2 for 26–30. Paper 2 in papers to 2020: 2 each for Questions 1–5. Otherwise the [n] marks printed. null only if truly unknown.'),
  topic: z.string().describe('The topic, one of the listed names exactly.'),
  concept: z.string().describe('The concept within that topic, one of its listed names exactly; for a word problem whose method matters more, a Problem Solving heuristic may be the topic instead.'),
  hasDiagram: z.boolean(),
  figure: z.string().describe('If there is a figure: what it shows, with every label, length, angle and value, precisely enough to redraw it. Else "".'),
  diagram: z.string().describe('The figure converted to diagram code: one JSON object in the diagram kit format (as a string), or "" when there is no figure or no kit kind can reproduce it faithfully.'),
  diagramSize: z.enum(['none', 'small', 'medium', 'large']),
})
const Page = z.object({ questions: z.array(Q) })
type PageQ = z.infer<typeof Q>

const A = z.object({
  paper: z.enum(['1', '2']).describe('"1" for Paper 1 (Booklets A and B), "2" for Paper 2.'),
  number: z.string().describe('The question number, e.g. "16". Parts stay inside one entry.'),
  answer: z.string().describe('The final answer as it should be written in the answer space, e.g. "(3)" becomes "3", "$46.50", "(a) 24 (b) 60 cm²". For MCQ, the option number only.'),
  working: z.string().describe('The worked solution, line by line as printed (one step per line, separated by newlines), parts starting "(a)", "(b)". Write ×, ÷, fractions as [a/b], keep units. "" if only an answer is printed.'),
  figure: z.string().describe('If the solution has a model, diagram or drawing: describe it fully. Else "".'),
  diagram: z.string().describe('That figure as diagram code (one JSON object in the kit format, as a string), or "".'),
  diagramSize: z.enum(['none', 'small', 'medium', 'large']),
})
const Answers = z.object({ answers: z.array(A) })

const SYSTEM_Q =
  'You read scanned pages of Singapore PSLE Mathematics papers and transcribe every question exactly, for a past-year archive teachers search by topic. ' +
  'One entry per numbered question (sub-parts stay inside it). Skip covers, instructions, blank pages and "BLANK PAGE"; a page with no questions gives an empty list. ' +
  'Write × and ÷, not * or /. Decimals keep the leading zero. Copy units, money and signs exactly. ' +
  '\n\nConvert every figure to diagram code so it can be redrawn exactly: same shape and proportions, same letters, lengths, angles, values and marks (ticks, arrows, right angles, shading, grids), nothing added and nothing left out. ' +
  'Copy measurements as printed; an unknown stays as printed ("?", "x"). A figure no kit kind can draw faithfully (a picture, a map, a clock, a net, a solid built of cubes) gets diagram "" and diagramSize "none", with a full description in "figure". ' +
  'Square-grid drawing questions use "grid" with every printed point and line. Pattern figures use "pattern" inside a "group" with their table; count every cell.\n\n' +
  DIAGRAM_GUIDE

const SYSTEM_A =
  'You read the worked-solutions booklet of a Singapore PSLE Mathematics paper and list, for every question, its final answer and its working exactly as printed. ' +
  'The booklet goes Paper 1 Booklet A, Paper 1 Booklet B (numbering continues from Booklet A), then Paper 2 (numbering starts again at 1). Keep every question; read across pages and columns in order. ' +
  'Write × and ÷, fractions as [a/b], decimals with the leading zero. Bar models and diagrams in the working become diagram code where a kit kind can draw them.\n\n' +
  DIAGRAM_GUIDE

const media = 'image/png' as const
const plain = (s: string) => s.replace(/[ﬀ-ﬆ]/g, (c) => c.normalize('NFKC'))
const exists = (p: string) => access(p).then(() => true, () => false)

async function call<T>(system: string, images: string[], text: string, schema: z.ZodType<T>, maxTokens: number): Promise<T> {
  const client = anthropic({ maxRetries: 4 })
  const content = [
    ...(await Promise.all(images.map(async (f) => ({ type: 'image' as const, source: { type: 'base64' as const, media_type: media, data: (await readFile(join(pagesDir, 'pages', f))).toString('base64') } })))),
    { type: 'text' as const, text },
  ]
  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: maxTokens,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'high', format: zodOutputFormat(schema as z.ZodType<T> & z.ZodObject<z.ZodRawShape>) },
    system,
    messages: [{ role: 'user', content }],
  })
  const message = await stream.finalMessage()
  if (message.stop_reason === 'refusal') throw new Error('refused')
  if (message.stop_reason === 'max_tokens') throw new Error('ran out of tokens')
  return schema.parse(JSON.parse(message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')))
}

async function readQuestionPage(year: string, paper: string, file: string, index: number, count: number) {
  const out = join(outDir, 'q', file.replace('.png', '.json'))
  if (await exists(out)) return
  const label = paper === '1A' ? 'Paper 1 Booklet A (multiple choice, then short answer from 2021 on)' : paper === '1B' ? 'Paper 1 Booklet B (short answer and structured, no calculator)' : 'Paper 2 (short answer then structured questions, calculator allowed)'
  let feedback = ''
  let best: PageQ[] | null = null
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const page = await call(SYSTEM_Q, [file], `PSLE Mathematics ${year}, ${label}. Page ${index + 1} of ${count}.\n\nTopics, each with its concepts. Use these names exactly:\n${topicList}\n\nList every question on this page.${feedback}`, Page, 32000)
      const qs = page.questions.map((q) => cleanDiagram({ ...q, text: plain(q.text), options: q.options.map(plain), figure: plain(q.figure) }))
      const problems = qs.flatMap((q) => (q.diagram ? patternProblems(q.diagram).map((m) => `Question ${q.number}: ${m}`) : []))
      best = qs
      if (!problems.length) break
      feedback = '\n\nAn earlier reading drew the pattern figures wrongly. Look again, row by row from the top, and fix these:\n- ' + problems.join('\n- ')
    } catch (err) {
      console.error(`${file} attempt ${attempt}: ${(err as Error).message}`)
      if (attempt === 3 && !best) return
    }
  }
  await writeFile(out, JSON.stringify(best, null, 1))
  console.log(`${file}: ${best!.length} questions`)
}

async function readAnswers(year: string, files: string[]) {
  const out = join(outDir, 'a', `${year}.json`)
  if (await exists(out)) return
  // Booklets are long: read them in two halves that overlap by a page, then keep the fuller copy of any question read twice.
  const mid = Math.ceil(files.length / 2)
  const halves = [files.slice(0, mid + 1), files.slice(mid)]
  const all: z.infer<typeof A>[] = []
  for (const [i, part] of halves.entries()) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const r = await call(
          SYSTEM_A,
          part,
          `PSLE Mathematics ${year} worked solutions, pages ${i === 0 ? 1 : mid + 1}–${i === 0 ? mid + 1 : files.length} of ${files.length}. ${i === 0 ? 'The last page is shown again in the next batch; include what you can read on it.' : 'The first page was also in the previous batch; a question that starts before it may be cut off at the top: still include what is printed.'} List every answer on these pages.`,
          Answers,
          64000
        )
        all.push(...r.answers.map((a) => cleanDiagram({ ...a, working: plain(a.working), answer: plain(a.answer) })))
        break
      } catch (err) {
        console.error(`answers ${year} part ${i + 1} attempt ${attempt}: ${(err as Error).message}`)
        if (attempt === 3) return
      }
    }
  }
  const byKey = new Map<string, z.infer<typeof A>>()
  for (const a of all) {
    const k = `${a.paper}-${a.number.replace(/\D.*$/, '')}`
    const had = byKey.get(k)
    if (!had || a.working.length + a.answer.length > had.working.length + had.answer.length) byKey.set(k, { ...a, number: k.split('-')[1] })
  }
  await writeFile(out, JSON.stringify([...byKey.values()], null, 1))
  console.log(`answers ${year}: ${byKey.size}`)
}

async function pool<T>(items: T[], n: number, fn: (t: T) => Promise<void>) {
  let next = 0
  await Promise.all(Array.from({ length: n }, async () => {
    while (next < items.length) await fn(items[next++]).catch((e) => console.error(e))
  }))
}

const manifest = JSON.parse(await readFile(join(pagesDir, 'manifest.json'), 'utf8')) as Record<string, Record<string, string[]>>
await mkdir(join(outDir, 'q'), { recursive: true })
await mkdir(join(outDir, 'a'), { recursive: true })
const years = Object.keys(manifest).filter((y) => !only.length || only.includes(y)).sort()
const jobs: (() => Promise<void>)[] = []
for (const y of years) {
  if (manifest[y].ANS) jobs.push(() => readAnswers(y, manifest[y].ANS))
  for (const paper of ['1A', '1B', '2']) {
    const files = manifest[y][paper] ?? []
    files.forEach((f, i) => jobs.push(() => readQuestionPage(y, paper, f, i, files.length)))
  }
}
await pool(jobs, Number(process.env.PSLE_CONCURRENCY ?? 8), (j) => j())
console.log('done')
