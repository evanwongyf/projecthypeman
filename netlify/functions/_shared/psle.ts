import archive from '../../../src/data/psle-archive.json' with { type: 'json' }
import scenes from '../../../src/data/psle-scenes.json' with { type: 'json' }
import type { PsleQuestion } from '../../../src/lib/psle.js'
import type { Anchor } from './worksheet-ai.js'

/** The PSLE past-year archive, bundled with the function: shared by every teacher, read-only. */
export const PSLE = new Map((archive as PsleQuestion[]).map((q) => [q.uid, q]))

/** Each archive figure written as editable code (a scene, or a group of scenes), by UID: see scripts/psle-figs. */
const SCENES = scenes as Record<string, unknown>

/**
 * An archive question as a generator anchor. Its figure goes as code the generator can redraw for new numbers;
 * when that code holds a traced picture, or there is no code, the scanned page goes too, fetched from the site itself.
 */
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
    diagram: SCENES[q.uid] ? JSON.stringify(SCENES[q.uid]) : q.diagram || undefined,
  }
  const picture = !a.diagram || a.diagram.includes('"type":"asset"')
  if (q.hasDiagram && picture) {
    const res = await fetch(`${origin}/psle/${q.year}-${q.paper}-p${String(q.pages[0]).padStart(2, '0')}.webp`).catch(() => null)
    if (res?.ok) a.image = { data: Buffer.from(await res.arrayBuffer()).toString('base64'), media: 'image/webp' }
  }
  return a
}
