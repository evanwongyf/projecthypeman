import { requireSession } from './_shared/auth.js'
import { readProject, saveProject, validId, type WorksheetProject } from './_shared/worksheet-store.js'
import { SpecSchema, generateWorksheet, type Anchor } from './_shared/worksheet-ai.js'
import { normUid, pageKey, readRefs } from './_shared/references.js'
import { getBlob } from './_shared/store.js'
import { PSLE, psleAnchor } from './_shared/psle.js'
import { generateEnglish } from './_shared/english-ai.js'

/**
 * Background function (the "-background" name): writing a worksheet with its
 * answer key takes longer than a normal function may run. The page posts here,
 * gets 202 straight away, and polls /api/worksheets/:id for the result.
 */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return
  const u = guard.session.username
  const body = (await req.json().catch(() => null)) as { id?: string; projectName?: string; title?: string; subtitle?: string; spec?: unknown } | null
  if (!body || !validId(body.id)) return
  const now = new Date().toISOString()
  const title = (body.title ?? '').trim() || 'Worksheet'
  const p: WorksheetProject = {
    id: body.id,
    projectName: (body.projectName ?? '').trim() || title,
    title,
    subtitle: (body.subtitle ?? '').trim(),
    createdAt: now,
    updatedAt: now,
    status: 'running',
    task: 'generate',
    startedAt: now,
    finishedAt: undefined,
    chat: [],
    versions: [],
  }
  const spec = SpecSchema.safeParse(body.spec)
  if (!spec.success) return saveProject(u, { ...p, status: 'error', error: 'The worksheet settings were not valid.' })
  p.spec = spec.data
  await saveProject(u, p)
  try {
    if (spec.data.subject === 'english') {
      const worksheet = await generateEnglish(spec.data)
      const latest = (await readProject(u, p.id)) ?? p
      return await saveProject(u, { ...latest, status: 'done', task: undefined, worksheet, updatedAt: new Date().toISOString(), finishedAt: new Date().toISOString() })
    }
    // Rows anchored to a reference question carry its UID; look each one up in the teacher's References.
    const uids = new Set(spec.data.parts.flatMap((part) => part.rows.map((r) => normUid(r.uid)).filter(Boolean)))
    const anchors: Record<string, Anchor> = {}
    if (uids.size) {
      const refs = await readRefs(u)
      await Promise.all(
        refs.questions
          .filter((q) => uids.has(q.uid))
          .map(async (q) => {
            const a: Anchor = { uid: q.uid, text: q.text.replace(/\[FIG(?:URE)?\s*\d*\]/gi, '(figure)'), options: q.options, answer: q.answer, topic: q.topic, qtype: q.qtype, figure: q.figure, source: q.source, diagram: q.diagram || undefined }
            // A figure the kit couldn't draw: send the page itself, so the writer can see it.
            if (q.hasDiagram && !q.diagram) {
              const img = await getBlob(pageKey(u, q.uploadId, q.page)).catch(() => null)
              const media = img && ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(img.contentType) ? (img.contentType as NonNullable<Anchor['image']>['media']) : null
              if (img && media) a.image = { data: Buffer.from(img.bytes).toString('base64'), media }
            }
            anchors[q.uid] = a
          })
      )
      // UIDs from the PSLE past-year archive.
      const origin = new URL(req.url).origin
      await Promise.all([...uids].filter((id) => !anchors[id] && PSLE.has(id)).map(async (id) => (anchors[id] = await psleAnchor(PSLE.get(id)!, origin))))
    }
    const worksheet = await generateWorksheet(spec.data, anchors)
    const latest = (await readProject(u, p.id)) ?? p
    await saveProject(u, { ...latest, status: 'done', task: undefined, worksheet, updatedAt: new Date().toISOString(), finishedAt: new Date().toISOString() })
  } catch (err) {
    const latest = (await readProject(u, p.id)) ?? p
    await saveProject(u, { ...latest, status: 'error', task: undefined, finishedAt: new Date().toISOString(), error: err instanceof Error ? err.message : 'Could not write the worksheet.' })
  }
}
