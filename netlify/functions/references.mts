import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { dropPages, normUid, pageKey, readRefs, writeRefs, type RefUpload } from './_shared/references.js'
import { getBlob, newId, nowIso, putBlob } from './_shared/store.js'

const IMAGES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
const MAX_BYTES = 5 * 1024 * 1024
const MAX_PAGES = 12

/**
 * References.
 *   GET    /api/references                        every upload and question
 *   POST   /api/references                        { source, level, subject, pages }: start an upload
 *   PUT    /api/references/:id/pages/:n           raw image bytes for page n
 *   GET    /api/references/:id/pages/:n           the page image
 *   PATCH  /api/references/:id                    { source?, level?, subject? } (copied to its questions)
 *   DELETE /api/references/:id                    the upload, its pages and questions
 *   PATCH  /api/references/questions/:uid         { topic?, qtype?, text?, answer? }
 *   DELETE /api/references/questions/:uid
 * Reading the pages is /.netlify/functions/references-analyse-background.
 */
export default async (req: Request, context: { params: Record<string, string | undefined> }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const path = new URL(req.url).pathname.replace(/\/+$/, '')
  const { id, n, uid } = context.params
  const bad = (error: string, status = 400) => Response.json({ error }, { status })
  const text = (s: unknown, max: number) => (typeof s === 'string' ? s.trim().slice(0, max) : '')

  if (path === '/api/references') {
    if (req.method === 'GET') return Response.json(await readRefs(u), { headers: { 'Cache-Control': 'no-store' } })
    if (req.method === 'POST') {
      const body = (await req.json().catch(() => ({}))) as { source?: string; level?: string; subject?: string; pages?: number }
      const source = text(body.source, 120)
      const level = text(body.level, 20)
      const subject = text(body.subject, 40)
      const pages = Math.floor(Number(body.pages))
      if (!source || !level || !subject) return bad('Give the source name, level and subject.')
      if (!(pages >= 1 && pages <= MAX_PAGES)) return bad(`Upload 1 to ${MAX_PAGES} pages at a time.`)
      const up: RefUpload = { id: newId(), source, level, subject, pages, status: 'uploading', createdAt: nowIso() }
      const r = await readRefs(u)
      r.uploads.unshift(up)
      await writeRefs(u, r)
      return Response.json(up, { status: 201 })
    }
  }

  if (path.startsWith('/api/references/questions/') && uid) {
    const r = await readRefs(u)
    const q = r.questions.find((x) => x.uid === normUid(uid))
    if (!q) return bad('No question with that UID.', 404)
    if (req.method === 'PATCH') {
      const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
      if (typeof body.topic === 'string' && body.topic.trim()) q.topic = text(body.topic, 120)
      if (typeof body.qtype === 'string') q.qtype = text(body.qtype, 160)
      if (typeof body.text === 'string' && body.text.trim()) q.text = text(body.text, 6000)
      if (typeof body.answer === 'string') q.answer = text(body.answer, 2000)
      await writeRefs(u, r)
      return Response.json(q)
    }
    if (req.method === 'DELETE') {
      r.questions = r.questions.filter((x) => x !== q)
      await writeRefs(u, r)
      return Response.json({ ok: true })
    }
  }

  if (id && path.includes('/pages/') && n !== undefined) {
    const page = Number(n)
    const r = await readRefs(u)
    const up = r.uploads.find((x) => x.id === id)
    if (!up || !(page >= 0 && page < up.pages)) return bad('Page not found.', 404)
    if (req.method === 'GET') {
      const blob = await getBlob(pageKey(u, id, page))
      if (!blob) return new Response('Not found', { status: 404 })
      return new Response(blob.bytes as unknown as string, { headers: { 'Content-Type': blob.contentType, 'Cache-Control': 'private, max-age=3600' } })
    }
    if (req.method === 'PUT') {
      const type = req.headers.get('content-type')?.split(';')[0]?.trim() ?? ''
      if (!IMAGES.has(type)) return bad('Upload a JPEG, PNG, WebP or GIF image.')
      const bytes = new Uint8Array(await req.arrayBuffer())
      if (!bytes.byteLength) return bad('The image was empty.')
      if (bytes.byteLength > MAX_BYTES) return bad('Each page must be 5 MB or smaller.', 413)
      await putBlob(pageKey(u, id, page), bytes, type)
      return Response.json({ ok: true })
    }
  }

  if (id && path === `/api/references/${id}`) {
    const r = await readRefs(u)
    const up = r.uploads.find((x) => x.id === id)
    if (!up) return bad('Upload not found.', 404)
    if (req.method === 'PATCH') {
      const body = (await req.json().catch(() => ({}))) as { source?: string; level?: string; subject?: string }
      if (text(body.source, 120)) up.source = text(body.source, 120)
      if (text(body.level, 20)) up.level = text(body.level, 20)
      if (text(body.subject, 40)) up.subject = text(body.subject, 40)
      for (const q of r.questions) if (q.uploadId === id) Object.assign(q, { source: up.source, level: up.level, subject: up.subject })
      await writeRefs(u, r)
      return Response.json(up)
    }
    if (req.method === 'DELETE') {
      r.uploads = r.uploads.filter((x) => x !== up)
      r.questions = r.questions.filter((q) => q.uploadId !== id)
      await writeRefs(u, r)
      await dropPages(u, up)
      return Response.json({ ok: true })
    }
  }

  return bad('Not supported.', 405)
}

export const config: Config = {
  path: ['/api/references', '/api/references/questions/:uid', '/api/references/:id', '/api/references/:id/pages/:n'],
}
