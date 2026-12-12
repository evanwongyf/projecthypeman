import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { z } from 'zod'
import { anthropic } from './claude.js'
import { readJsonAt, writeJsonAt } from './store.js'
import type { RemarkSample, RemarkStore, Student, TerminalData } from './types.js'

const MODEL = 'claude-sonnet-5-5'

// ---- storage ----
//
// Remarks live in their own object per teacher, not in the data blob: drafts pile
// up over a year and /api/data is read on every page load. The Remarks Studio's
// samples are shared by every teacher, so they sit in one object of their own.

const storeKey = (username: string) => ['remarks', `${username.toLowerCase()}.json`]
const SAMPLES_KEY = ['remarks', 'samples.json']

export async function readRemarks(username: string): Promise<RemarkStore> {
  const s = await readJsonAt<Partial<RemarkStore>>(storeKey(username), () => ({}))
  return { remarks: s.remarks ?? [], jobs: s.jobs ?? {}, studio: s.studio ?? [] }
}

export async function writeRemarks(username: string, store: RemarkStore): Promise<void> {
  await writeJsonAt(storeKey(username), store)
}

/** Read, change, write the teacher's remarks. */
export async function mutateRemarks<T>(username: string, fn: (s: RemarkStore) => T): Promise<T> {
  const s = await readRemarks(username)
  const out = fn(s)
  await writeRemarks(username, s)
  return out
}

export async function readSamples(): Promise<RemarkSample[]> {
  return (await readJsonAt<{ samples?: RemarkSample[] }>(SAMPLES_KEY, () => ({}))).samples ?? []
}

export async function writeSamples(samples: RemarkSample[]): Promise<void> {
  await writeJsonAt(SAMPLES_KEY, { samples })
}

export const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

// ---- what the teacher knows about the student ----

/** The facts a remark can draw on, from the teacher's own records. */
export function studentBrief(data: TerminalData, s: Student): string {
  const inClass = data.classes.filter((c) => (c.memberIds ? c.memberIds.includes(s.id) : s.classId === c.id))
  const subjects = [...new Set(inClass.map((c) => c.subject.trim()).filter(Boolean))]
  const form = inClass.some((c) => c.isFormClass)
  const roles = inClass.flatMap((c) => (c.roles ?? []).filter((r) => r.studentId === s.id && r.role).map((r) => r.role))
  const duties = inClass.flatMap((c) => (c.duties ?? []).filter((d) => d.days.some((day) => day.includes(s.id))).map((d) => d.name))
  const awards = data.awards.filter((a) => a.studentId === s.id)
  const good = awards.filter((a) => a.kind === 'positive')
  const bad = awards.filter((a) => a.kind === 'negative')
  const top = (list: typeof awards) =>
    Object.entries(list.reduce<Record<string, number>>((m, a) => ((m[a.behaviourName] = (m[a.behaviourName] ?? 0) + 1), m), {}))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([n, k]) => `${n} ×${k}`)
      .join(', ')
  const hw = data.homework.filter((h) => s.id in h.submissions)
  const handedIn = hw.filter((h) => h.submissions[s.id] === 'collected').length

  const lines = [
    `Name: ${s.fullName}${s.preferredName ? ` (goes by ${s.preferredName})` : ''}`,
    `Teacher's role: ${form ? 'form teacher' : 'subject teacher'}${subjects.length ? `, teaches ${subjects.join(', ')}` : ''}`,
  ]
  if (s.characteristics.length) lines.push(`Characteristics: ${s.characteristics.join(', ')}`)
  if (s.interests.length) lines.push(`Interests: ${s.interests.join(', ')}`)
  if (s.ccas.length) lines.push(`CCAs: ${s.ccas.join(', ')}`)
  if (roles.length) lines.push(`Class roles: ${roles.join(', ')}`)
  if (duties.length) lines.push(`Class duties: ${[...new Set(duties)].join(', ')}`)
  if (good.length) lines.push(`Praised in class for: ${top(good)}`)
  if (bad.length) lines.push(`Reminded in class about: ${top(bad)}`)
  if (hw.length) lines.push(`Homework handed in: ${handedIn} of ${hw.length}`)
  const notes = s.notes.slice(0, 8).map((n) => `- ${n.text.slice(0, 300)}`)
  if (notes.length) lines.push('Teacher notes:', ...notes)
  const incidents = s.incidents.slice(0, 5).map((n) => `- ${n.text.slice(0, 300)}`)
  if (incidents.length) lines.push('Incidents (for context; do not quote them):', ...incidents)
  return lines.join('\n')
}

// ---- writing ----

const SYSTEM = `You write report-book remarks for a Singapore primary school teacher.
A remark is one paragraph of 50 to 90 words in British English, about the pupil by name in the third person, the way remarks are written in Singapore report books.
Open with a strength, be specific to what the teacher's records say, and close with one clear, kind next step. Never invent achievements, results, awards or events that are not in the records or the teacher's request.
Do not quote incidents or name other pupils. If the pupil's gender is not clear from the records or the request, use the name and avoid he/she.
Match the house style of the sample remarks: their length, sentence shapes and vocabulary. Do not copy a sample word for word.`

const Drafts = z.object({ drafts: z.array(z.string()) })

export type CookInput = {
  brief: string
  tone: string
  coverage: string[]
  prompt: string
  samples: RemarkSample[]
  /** Up to 3 samples the teacher picked by code: the drafts follow these closely. */
  refs?: RemarkSample[]
  form: boolean
  /** Rewrite this remark instead of writing new ones. */
  refine?: string
  count: number
}

/** Samples of the asked tone and kind first, then the rest, capped so the prompt stays small. */
function pickSamples(all: RemarkSample[], tone: string, form: boolean): RemarkSample[] {
  const score = (s: RemarkSample) => (s.tone === tone ? 2 : 0) + (s.kind === (form ? 'form' : 'subject') ? 1 : 0)
  return [...all].sort((a, b) => score(b) - score(a)).slice(0, 24)
}

export async function cookRemarks(input: CookInput): Promise<string[]> {
  const refIds = new Set((input.refs ?? []).map((r) => r.id))
  const samples = pickSamples(input.samples.filter((s) => !refIds.has(s.id)), input.tone, input.form).slice(0, input.refs?.length ? 12 : 24)
  const lines = [
    'Records about the pupil:',
    input.brief.trim() || "No records: write a remark the teacher can adapt, using [Name] where the pupil's name goes and only what the request says.",
    '',
    `Tone: ${input.tone}.`,
    input.coverage.length ? `Cover these areas: ${input.coverage.join(', ')}.` : 'Cover what the records support best.',
  ]
  if (input.prompt) lines.push('', `The teacher's request: ${input.prompt}`)
  if (input.refs?.length)
    lines.push(
      '',
      'Referenced remarks: model the drafts closely on these (their structure, emphasis, phrasing and feel), blended with the records, without copying whole sentences:',
      ...input.refs.map((s, i) => `R${i + 1}. ${s.text}`)
    )
  if (samples.length) lines.push('', 'Sample remarks in the house style:', ...samples.map((s, i) => `${i + 1}. ${s.text}`))
  if (input.refine) {
    lines.push('', 'Rewrite this remark as the teacher asks, keeping what they did not ask to change:', input.refine, '', 'Return "drafts" with exactly 1 remark.')
  } else {
    lines.push('', `Return "drafts" with exactly ${input.count} remarks that differ from each other in emphasis and wording.`)
  }

  const client = anthropic({ maxRetries: 2 })
  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 4000,
    output_config: { effort: 'medium', format: zodOutputFormat(Drafts) },
    system: SYSTEM,
    messages: [{ role: 'user', content: lines.join('\n') }],
  })
  if (message.stop_reason === 'refusal') throw new Error('The model declined to write this remark. Try rewording the request.')
  const text = message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
  const drafts = Drafts.parse(JSON.parse(text)).drafts.map((d) => d.trim()).filter(Boolean)
  if (!drafts.length) throw new Error('No remark came back. Try again.')
  return drafts.slice(0, input.refine ? 1 : input.count)
}
