// Attaches each book question's figure source (from src/lessons/av1/figs-pN.tsx) to the
// worksheet references, so the writer can base a new diagram on the book's.
//   node scripts/av1/attach-figs.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const REFS = 'netlify/functions/_shared/worksheet-refs.json'
const refs = JSON.parse(readFileSync(REFS, 'utf8'))
let attached = 0
let missing = 0
for (const n of [1, 2, 3, 4, 5, 6]) {
  const t = readFileSync(`src/lessons/av1/data-p${n}.ts`, 'utf8')
  const data = JSON.parse(t.slice(t.indexOf('= {') + 2, t.lastIndexOf('}') + 1))
  const src = readFileSync(`src/lessons/av1/figs-p${n}.tsx`, 'utf8')
  // Every "  'id': () => …" entry, up to the next entry or the end of the table.
  const figs = new Map()
  const re = /\n {2}'([a-z0-9-]+)':\s*/g
  const hits = [...src.matchAll(re)]
  hits.forEach((m, i) => {
    const end = i + 1 < hits.length ? hits[i + 1].index : src.indexOf('\n}', m.index)
    figs.set(m[1], src.slice(m.index + m[0].length, end).trim().replace(/,$/, '').replace(/\s+/g, ' ').slice(0, 1400))
  })
  for (const ch of data.chapters) {
    const byText = new Map(ch.qs.map((q) => [q.q, q.id]))
    const types = refs[`P${n}`]?.[ch.title] ?? {}
    for (const list of Object.values(types))
      for (const r of list) {
        if (!r.f) continue
        const id = byText.get(r.q)
        const keys = id ? [...figs.keys()].filter((k) => k === id || k.startsWith(`${id}-`) || new RegExp(`^${id}[a-z]$`).test(k)) : []
        if (keys.length) {
          r.fig = keys.map((k) => figs.get(k)).join(' | ')
          attached++
        } else missing++
      }
  }
}
writeFileSync(REFS, JSON.stringify(refs) + '\n')
console.log(`attached ${attached} book figures, ${missing} figure questions without one`)
