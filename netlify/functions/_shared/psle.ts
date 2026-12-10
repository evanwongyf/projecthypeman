import archive from '../../../src/data/psle-archive.json' with { type: 'json' }
import type { PsleQuestion } from '../../../src/lib/psle.js'
import type { Anchor } from './worksheet-ai.js'

/** The PSLE past-year archive, bundled with the function: shared by every teacher, read-only. */
export const PSLE = new Map((archive as PsleQuestion[]).map((q) => [q.uid, q]))

/** An archive question as a generator anchor. A figure the kit couldn't draw sends the scanned page, fetched from the site itself. */
export async function psleAnchor(q: PsleQuestion, origin: string): Promise<Anchor> {
  const label = q.paper === '2' ? 'Paper 2' : `Paper 1 Booklet ${q.paper.slice(1)}`
  const a: Anchor = {
    uid: q.uid,
    text: q.text.replace(/\[FIG(?:URE)?\s*\d*\]/gi, '(figure)'),
    options: q.options,
    answer: q.working ? `${q.answer}\nWorking:\n${q.working}` : q.answer,
    topic: q.topic,
    qtype: q.concept,
    figure: q.figure,
    source: `PSLE ${q.year} ${label} Q${q.number}`,
    diagram: q.diagram || undefined,
  }
  if (q.hasDiagram && !q.diagram) {
    const res = await fetch(`${origin}/psle/${q.year}-${q.paper}-p${String(q.pages[0]).padStart(2, '0')}.webp`).catch(() => null)
    if (res?.ok) a.image = { data: Buffer.from(await res.arrayBuffer()).toString('base64'), media: 'image/webp' }
  }
  return a
}
