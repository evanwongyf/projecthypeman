import { requireSession } from './_shared/auth.js'
import { readPage } from './_shared/reference-ai.js'
import { newUid, readRefs, writeRefs, type RefQuestion } from './_shared/references.js'

/**
 * Background function: Claude reads every page of an upload (all pages at
 * once, in parallel) and files each question with a topic, a question type
 * and a new UID. The page polls /api/references for the status.
 */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return
  const u = guard.session.username
  const body = (await req.json().catch(() => null)) as { id?: string } | null
  if (!body?.id) return

  const set = async (patch: Record<string, unknown>, add: RefQuestion[] = []) => {
    const r = await readRefs(u)
    const up = r.uploads.find((x) => x.id === body.id)
    if (!up) return
    Object.assign(up, patch)
    // Re-reading an upload replaces its questions.
    if (add.length || patch.status === 'done') r.questions = [...r.questions.filter((q) => q.uploadId !== up.id), ...add]
    await writeRefs(u, r)
  }

  const start = await readRefs(u)
  const up = start.uploads.find((x) => x.id === body.id)
  if (!up) return
  await set({ status: 'running', startedAt: new Date().toISOString(), finishedAt: undefined, error: undefined })
  try {
    const pages = await Promise.all(Array.from({ length: up.pages }, (_, i) => readPage(u, up, i)))
    const latest = await readRefs(u)
    const taken = new Set(latest.questions.filter((q) => q.uploadId !== up.id).map((q) => q.uid))
    // Re-reading keeps each question's UID (matched by page and number), so worksheets anchored to it still find it.
    const before = new Map(latest.questions.filter((q) => q.uploadId === up.id).map((q) => [`${q.page}|${q.number}`, q.uid]))
    const keep = (page: number, number: string) => {
      const uid = number ? before.get(`${page}|${number}`) : undefined
      if (!uid || taken.has(uid)) return null
      taken.add(uid)
      return uid
    }
    const now = new Date().toISOString()
    const found: RefQuestion[] = pages.flatMap((list, page) =>
      list.map((q) => ({
        uid: keep(page, q.number) ?? newUid(up.level, up.subject, taken),
        uploadId: up.id,
        page,
        number: q.number,
        text: q.text,
        options: q.options,
        answer: q.answer,
        marks: q.marks,
        topic: q.topic || 'Other',
        qtype: q.qtype || 'Other',
        hasDiagram: q.hasDiagram,
        figure: q.figure,
        diagram: q.diagram,
        diagramSize: q.diagramSize,
        source: up.source,
        level: up.level,
        subject: up.subject,
        createdAt: now,
      }))
    )
    await set({ status: 'done', finishedAt: new Date().toISOString() }, found)
  } catch (err) {
    await set({ status: 'error', finishedAt: new Date().toISOString(), error: err instanceof Error ? err.message : 'Could not read the pages.' })
  }
}
