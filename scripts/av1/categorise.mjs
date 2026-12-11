// Sorts every Additional V1 book question into question types, chapter by chapter, with Claude.
// Writes the type names for the worksheet builder's dropdown, and the questions under each type
// for the worksheet writer to use as references.
//   node --env-file=.env scripts/av1/categorise.mjs
import Anthropic from '@anthropic-ai/sdk'
import { readFileSync, writeFileSync } from 'node:fs'

// Never on the paid key from inside Claude Code (it sets CLAUDECODE=1 in its shells).
if (process.env.CLAUDECODE) {
  console.error('Paid AI API calls are blocked inside Claude Code. Do the categorising in-session instead.')
  process.exit(1)
}
const client = new Anthropic()
const MODEL = 'claude-sonnet-5-5'

const load = (n) => {
  const t = readFileSync(`src/lessons/av1/data-p${n}.ts`, 'utf8')
  return JSON.parse(t.slice(t.indexOf('= {') + 2, t.lastIndexOf('}') + 1))
}
const NOISE = /^(what you already know|formulas to remember|common mistakes|your turn|worked example|summary)/i

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['types'],
  properties: {
    types: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'description', 'ids'],
        properties: { name: { type: 'string' }, description: { type: 'string' }, ids: { type: 'array', items: { type: 'string' } } },
      },
    },
  },
}

async function categorise(level, ch) {
  const qs = ch.qs.filter((q) => !q.skip)
  const list = qs
    .map((q) => {
      const subs = q.subs?.length ? ' | ' + q.subs.map((s) => `(${s.l}) ${s.q}`).join(' ') : ''
      return `[${q.id}] (${q.s === 'A' ? 'mcq' : q.s === 'B' ? 'short' : 'problem sum'}, ${q.m}m) ${q.q}${subs}\n    answer: ${q.a}; working: ${q.w.slice(0, 4).join(' / ')}`
    })
    .join('\n')
  const ideas = ch.ideas.map((i) => i.t).filter((t) => !NOISE.test(t))
  const prompt = `Level ${level.toUpperCase()}, chapter "${ch.title}" of a Singapore primary maths assessment book.

The chapter's notes cover: ${ideas.join('; ')}.

Sort every question below into question types a teacher would pick from a dropdown when asking for "a question like this". Make between 4 and 10 types for the chapter, ordered as the chapter teaches them, from basic skills to word problems. Name each type in 2 to 6 plain words, as a teacher would say it (e.g. "Whole number ÷ fraction", "Remainder problems", "Before and after: units"). Each description is one short sentence on what the question asks the pupil to do. Every question id goes into exactly one type. Do not make a type with no questions.

Questions:
${list}`
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await client.messages.create({
        model: MODEL,
        max_tokens: 16000,
        output_config: { format: { type: 'json_schema', schema: SCHEMA } },
        messages: [{ role: 'user', content: prompt }],
      })
      const text = res.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
      const { types } = JSON.parse(text)
      const known = new Set(qs.map((q) => q.id))
      const seen = new Set()
      for (const t of types) t.ids = t.ids.filter((id) => known.has(id) && !seen.has(id) && seen.add(id))
      const missing = qs.filter((q) => !seen.has(q.id)).map((q) => q.id)
      if (missing.length) (types.find((t) => /word problem/i.test(t.name)) ?? types[types.length - 1]).ids.push(...missing)
      return types.filter((t) => t.ids.length)
    } catch (err) {
      if (attempt >= 3) throw err
      console.warn(`retry ${level} ${ch.title}: ${err.message}`)
    }
  }
}

const LEVELS = [1, 2, 3, 4, 5, 6]
const jobs = []
for (const n of LEVELS) for (const ch of load(n).chapters) jobs.push({ n, ch })

const results = new Map()
let next = 0
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (next < jobs.length) {
      const { n, ch } = jobs[next++]
      results.set(`${n}|${ch.title}`, await categorise(`p${n}`, ch))
      console.log(`P${n} ${ch.title}: ${results.get(`${n}|${ch.title}`).length} types`)
    }
  })
)

// names: { P6: { "Fractions: Division": [{ name, description, count }] } }
// refs:  { P6: { "Fractions: Division": { "Whole number ÷ fraction": [question, …] } } }
const names = {}
const refs = {}
for (const n of LEVELS) {
  const L = `P${n}`
  names[L] = {}
  refs[L] = {}
  for (const ch of load(n).chapters) {
    const byId = new Map(ch.qs.map((q) => [q.id, q]))
    const types = results.get(`${n}|${ch.title}`)
    names[L][ch.title] = types.map((t) => ({ name: t.name, description: t.description, count: t.ids.length }))
    refs[L][ch.title] = Object.fromEntries(
      types.map((t) => [
        t.name,
        t.ids.map((id) => {
          const q = byId.get(id)
          return { s: q.s, m: q.m, q: q.q, c: q.c, subs: q.subs?.map((s) => ({ l: s.l, q: s.q, a: s.a })), a: q.a, w: q.w, f: q.f ?? 0 }
        }),
      ])
    )
  }
}
writeFileSync('src/lib/worksheet-qtypes.json', JSON.stringify(names, null, 1) + '\n')
writeFileSync('netlify/functions/_shared/worksheet-refs.json', JSON.stringify(refs) + '\n')
console.log('done')
