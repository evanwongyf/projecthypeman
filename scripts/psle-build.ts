/**
 * Puts the extractor's readings together into src/data/psle-archive.json:
 * questions joined across pages, matched to their answers and working, with
 * a UID that stays the same however often this is run.
 *   npx tsx scripts/psle-build.ts <outDir>
 */
import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { PSLE_TOPICS } from '../src/lib/psle-topics.js'
import type { PsleQuestion } from '../src/lib/psle.js'

const outDir = process.argv[2]
if (!outDir) throw new Error('usage: psle-build.ts <outDir>')

type PageQ = { number: string; text: string; options: string[]; marks: number | null; topic: string; concept: string; hasDiagram: boolean; figure: string; diagram: string; diagramSize: PsleQuestion['diagramSize'] }
type Ans = { paper: '1' | '2'; number: string; answer: string; working: string; figure: string; diagram: string; diagramSize: PsleQuestion['diagramSize'] }

const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'
const uidFor = (year: string, paper: string, number: string) => {
  const h = createHash('sha256').update(`psle|${year}|${paper}|${number}`).digest()
  return 'PSLE-' + [...h.subarray(0, 6)].map((b) => ALPHABET[b % ALPHABET.length]).join('')
}

// Topic names as the model wrote them, mapped onto the fixed list (case and small slips forgiven).
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const topicByNorm = new Map(Object.keys(PSLE_TOPICS).map((t) => [norm(t), t]))
function fixTopic(topic: string, concept: string): [string, string] {
  let t = topicByNorm.get(norm(topic))
  if (!t) for (const [k, v] of topicByNorm) if (norm(topic).includes(k) || k.includes(norm(topic))) t = v
  if (!t) for (const [name, cs] of Object.entries(PSLE_TOPICS)) if (cs.some((c) => norm(c) === norm(concept))) t = name
  t ??= 'Problem Solving'
  const c = PSLE_TOPICS[t].find((x) => norm(x) === norm(concept)) ?? PSLE_TOPICS[t].find((x) => norm(concept).includes(norm(x)) || norm(x).includes(norm(concept))) ?? concept.trim()
  return [t, c || 'Other']
}

const files = (await readdir(join(outDir, 'q'))).filter((f) => f.endsWith('.json')).sort()
const answers = new Map<string, Ans[]>()
for (const f of await readdir(join(outDir, 'a'))) answers.set(f.replace('.json', ''), JSON.parse(await readFile(join(outDir, 'a', f), 'utf8')))

const out: PsleQuestion[] = []
const problems: string[] = []
let prev: PsleQuestion | null = null
for (const f of files) {
  const [year, paper, p] = f.replace('.json', '').split('-') as [string, PsleQuestion['paper'], string]
  const page = Number(p.slice(1))
  const qs = JSON.parse(await readFile(join(outDir, 'q', f), 'utf8')) as PageQ[]
  for (const q of qs) {
    const num = q.number.replace(/[^0-9]/g, '')
    if ((q.number === 'cont' || !num) && prev && prev.year === Number(year) && prev.paper === paper) {
      // The rest of the question begun on the page before.
      prev.text += '\n' + q.text
      prev.options = prev.options.length ? prev.options : q.options
      if (q.marks != null) prev.marks = (prev.marks ?? 0) + q.marks
      if (q.hasDiagram) {
        prev.hasDiagram = true
        prev.figure = [prev.figure, q.figure].filter(Boolean).join(' ')
        if (!prev.diagram && q.diagram) Object.assign(prev, { diagram: q.diagram, diagramSize: q.diagramSize })
      }
      prev.pages = [...new Set([...prev.pages, page])]
      continue
    }
    if (!num) {
      problems.push(`${f}: question without a number dropped`)
      continue
    }
    const dup = out.find((x) => x.year === Number(year) && x.paper === paper && x.number === num)
    if (dup) {
      problems.push(`${f}: Q${num} read twice; kept the longer`)
      if (q.text.length <= dup.text.length) continue
      out.splice(out.indexOf(dup), 1)
    }
    const [topic, concept] = fixTopic(q.topic, q.concept)
    prev = {
      uid: uidFor(year, paper, num),
      year: Number(year),
      paper,
      number: num,
      text: q.text.trim(),
      options: q.options,
      marks: q.marks,
      answer: '',
      working: '',
      topic,
      concept,
      hasDiagram: q.hasDiagram,
      figure: q.figure,
      diagram: q.diagram,
      diagramSize: q.diagram ? q.diagramSize : 'none',
      pages: [page],
    }
    out.push(prev)
  }
}

for (const q of out) {
  const a = answers.get(String(q.year))?.find((x) => x.paper === (q.paper === '2' ? '2' : '1') && x.number === q.number)
  if (!a) {
    problems.push(`${q.year} ${q.paper} Q${q.number}: no answer found`)
    continue
  }
  q.answer = a.answer.trim()
  q.working = a.working.trim()
  if (a.diagram) Object.assign(q, { workingDiagram: a.diagram, workingDiagramSize: a.diagramSize })
  else if (a.figure) q.workingFigure = a.figure
}

// Raw SVG figures: a stroke-less line, path, polyline, rect or circle would not show, so give each a black stroke.
const strokeRaw = (s: string | undefined) =>
  s && s.trim().startsWith('<svg')
    ? s.replace(/<(line|path|polyline|rect|circle|ellipse)\b([^>]*?)(\/?)>/g, (m, tag, attrs, close) => (/\bstroke\s*=/.test(attrs) ? m : `<${tag}${attrs} stroke="black"${close}>`))
    : s
for (const q of out) {
  q.diagram = strokeRaw(q.diagram) ?? ''
  if (q.workingDiagram) q.workingDiagram = strokeRaw(q.workingDiagram)
}

// The printed figures, cut from the scans (traced to SVG where it is line art) by hand-checked boxes.
const figs: Record<string, NonNullable<PsleQuestion['figs']>> = JSON.parse(await readFile('src/data/psle-figs.json', 'utf8'))
// Text that repeated what a figure now shows, or pointed at a figure that is not cut out on its own.
const textFix: Record<string, [string, string][]> = {
  'PSLE-CEM9DA': [['Statement | True | False | Not possible to tell\n7 pupils did not read any storybooks.\nThere were 80 pupils in the group.\nThe number of pupils who read 3 storybooks was equal to the number of pupils who read 4 storybooks.', '[FIGURE]']],
  'PSLE-UV6VXU': [['Name of club: Art, Chess, Dance, Guitar\nLabel: ____, ____, ____, ____ [2]', '[FIG 3] [2]']],
  'PSLE-CHUDG4': [[' ([FIG 1]).', '.'], ['[FIG 2]', '[FIGURE]']],
  'PSLE-B4TTHZ': [['\n(The four nets are shown on the scan.)', '']],
  'PSLE-GW3RUU': [['\n(Solids A, B and C are shown on the scan.)', '']],
  'PSLE-GH65UQ': [['Statement | True | False | Not possible to tell\nABD is an equilateral triangle | | |\nABCE is a parallelogram | | |\nBD is perpendicular to DC | | |\n[2]', '[FIGURE] [2]']],
}
// Drawn figures checked against the scans: a corrected spec replaces the drawing, null drops a drawing that
// differs from the print (the scan shows instead). The dropped specs are kept in kit-wrong.json for redrawing.
const kitFix: Record<string, unknown> = JSON.parse(await readFile('scripts/psle-figs/kit-fixes.json', 'utf8'))
for (const q of out) {
  const f = figs[q.uid]
  if (f) q.figs = f
  if (q.uid in kitFix) q.diagram = kitFix[q.uid] === null ? '' : JSON.stringify(kitFix[q.uid])
  for (const [from, to] of textFix[q.uid] ?? []) {
    if (!q.text.includes(from)) problems.push(`${q.uid}: text fix does not match`)
    q.text = q.text.replace(from, to)
  }
}

const order = { '1A': 0, '1B': 1, '2': 2 }
out.sort((a, b) => b.year - a.year || order[a.paper] - order[b.paper] || Number(a.number) - Number(b.number))

// Gaps in the numbering are questions the reader missed.
for (const y of new Set(out.map((q) => q.year))) {
  for (const paperNo of ['1', '2']) {
    const nums = out.filter((q) => q.year === y && (paperNo === '2' ? q.paper === '2' : q.paper !== '2')).map((q) => Number(q.number))
    const max = Math.max(...nums)
    for (let n = 1; n <= max; n++) if (!nums.includes(n)) problems.push(`${y} Paper ${paperNo}: Q${n} missing`)
  }
}

await writeFile('src/data/psle-archive.json', JSON.stringify(out))
console.log(`${out.length} questions, ${out.filter((q) => q.answer).length} with answers`)
console.log(problems.join('\n'))
