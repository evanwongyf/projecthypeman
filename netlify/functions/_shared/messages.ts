import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { z } from 'zod'
import { anthropic } from './claude.js'
import { readJsonAt, writeJsonAt } from './store.js'
import type { ParentMessage } from './types.js'

const MODEL = 'claude-sonnet-5-5'

// Parent messages live in their own object per teacher, beside remarks, so the
// data blob read on every page load stays small.
const key = (username: string) => ['messages', `${username.toLowerCase()}.json`]

export async function readMessages(username: string): Promise<ParentMessage[]> {
  return (await readJsonAt<{ messages?: ParentMessage[] }>(key(username), () => ({}))).messages ?? []
}

export async function mutateMessages<T>(username: string, fn: (list: ParentMessage[]) => T): Promise<T> {
  const list = await readMessages(username)
  const out = fn(list)
  await writeJsonAt(key(username), { messages: list })
  return out
}

const LENGTH: Record<string, string> = {
  Short: '2 to 3 sentences after the greeting, under 60 words',
  Medium: 'one paragraph after the greeting, about 60 to 110 words',
  Long: 'two or three short paragraphs after the greeting, about 120 to 200 words',
}

const SYSTEM = `You write messages from a Singapore primary school teacher to a pupil's parent or guardian, sent by WhatsApp or email.
Write in clear, natural British English that a busy parent reads easily on a phone. Be respectful and specific, and keep to what the teacher's records and request say: never invent incidents, results, dates or arrangements.
Do not include other pupils' names. Do not use emoji unless the teacher asks. No subject line.`

const Out = z.object({ text: z.string() })

export async function writeMessage(m: ParentMessage, brief: string, history: string, refine?: string): Promise<string> {
  const lines = [
    `Write to the pupil's ${m.relation || 'parent or guardian'} (${m.contactName}).`,
    `Begin exactly with "${m.greeting}," on its own line.`,
    `Topic: ${m.topic}. Tone: ${m.tone}. Length: ${LENGTH[m.length] ?? LENGTH.Medium}.`,
    m.signOff ? `End with a short, polite close and sign off as "${m.signOff}".` : 'End with a short, polite close and no signature.',
    '',
    "What the teacher's records say about the pupil:",
    brief,
  ]
  if (history) lines.push('', 'Earlier contact with this family:', history)
  if (m.prompt) lines.push('', `What the teacher wants to say: ${m.prompt}`)
  if (refine && m.text) lines.push('', 'Current draft:', m.text, '', `Rewrite it as the teacher asks, keeping what they did not ask to change: ${refine}`)
  lines.push('', 'Return the whole message in "text".')

  const message = await anthropic({ maxRetries: 2 }).messages.create({
    model: MODEL,
    max_tokens: 3000,
    output_config: { effort: 'medium', format: zodOutputFormat(Out) },
    system: SYSTEM,
    messages: [{ role: 'user', content: lines.join('\n') }],
  })
  if (message.stop_reason === 'refusal') throw new Error('The model declined to write this message. Try rewording the request.')
  const text = Out.parse(JSON.parse(message.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join(''))).text.trim()
  if (!text) throw new Error('No message came back. Try again.')
  return text
}
