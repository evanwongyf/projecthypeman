import type { Config } from '@netlify/functions'
import { MAX_ITEMS, MAX_MEDIA_BYTES, cleanDesign, text, viewOf, type Capsule, type CapsuleItem } from '../../src/lib/keepsakes/model.js'
import { requireSession } from './_shared/auth.js'
import { dropMedia, isId, listCapsules, mediaKey, readCapsule, readReflection, removeCapsule, saveCapsule } from './_shared/keepsakes.js'
import { getBlob, newId, nowIso, putBlob } from './_shared/store.js'

const MEDIA_TYPES = /^(image\/(jpeg|png|webp|gif)|audio\/(webm|ogg|mp4|mpeg|wav|x-m4a|aac))$/

/**
 * Time capsules. The seal is kept here, not in the browser: until a capsule's
 * time comes, no route returns what is inside it, only how many of each thing.
 *   GET    /api/capsules                     the vault
 *   POST   /api/capsules                     { name?, design? }
 *   GET    /api/capsules/:id
 *   PATCH  /api/capsules/:id                 { name?, design?, unlockAt?, strict? }, drafts only
 *   DELETE /api/capsules/:id
 *   POST   /api/capsules/:id/seal
 *   POST   /api/capsules/:id/open            { early? }
 *   POST   /api/capsules/:id/items           { type, ... }, drafts only
 *   POST   /api/capsules/:id/media?caption=&seconds=   raw bytes: a photo or voice note
 *   GET    /api/capsules/:id/media/:part
 *   PATCH  /api/capsules/:id/items/:part     drafts: edit; opened: how a prediction turned out
 *   DELETE /api/capsules/:id/items/:part     drafts only
 */
export default async (req: Request, context: { params: { id?: string; part?: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const { id, part } = context.params
  const url = new URL(req.url)
  const action = url.pathname.split('/')[4]
  const bad = (error: string, status = 400) => Response.json({ error }, { status })
  const json = async () => (await req.json().catch(() => ({}))) as Record<string, unknown>

  if (!id) {
    if (req.method === 'GET') return Response.json(await listCapsules(u), { headers: { 'Cache-Control': 'no-store' } })
    if (req.method !== 'POST') return bad('Not supported.', 405)
    const body = await json()
    const now = nowIso()
    const c: Capsule = {
      id: newId(),
      name: text(body.name, 80).trim() || 'Untitled capsule',
      status: 'draft',
      design: cleanDesign(body.design),
      items: [],
      unlockAt: null,
      strict: false,
      createdAt: now,
      updatedAt: now,
    }
    await saveCapsule(u, c)
    return Response.json(viewOf(c), { status: 201 })
  }

  const c = isId(id) ? await readCapsule(u, id) : null
  if (!c) return bad('Capsule not found.', 404)
  const done = async (status = 200) => {
    c.updatedAt = nowIso()
    await saveCapsule(u, c)
    return Response.json(viewOf(c), { status })
  }

  // ---- the capsule itself ----
  if (!action) {
    if (req.method === 'GET') return Response.json(viewOf(c), { headers: { 'Cache-Control': 'no-store' } })
    if (req.method === 'DELETE') {
      await removeCapsule(u, c)
      return Response.json({ ok: true })
    }
    if (req.method !== 'PATCH') return bad('Not supported.', 405)
    if (c.status !== 'draft') return bad('This capsule is sealed, so it can no longer be changed.', 409)
    const body = await json()
    if (typeof body.name === 'string') c.name = text(body.name, 80).trim() || 'Untitled capsule'
    if (body.design !== undefined) c.design = cleanDesign(body.design, c.design)
    if (typeof body.strict === 'boolean') c.strict = body.strict
    if (body.unlockAt === null) c.unlockAt = null
    else if (body.unlockAt !== undefined) {
      const at = typeof body.unlockAt === 'string' ? Date.parse(body.unlockAt) : NaN
      if (Number.isNaN(at)) return bad('That date could not be read.')
      c.unlockAt = new Date(at).toISOString()
    }
    return done()
  }

  // ---- sealing and opening ----
  if (action === 'seal' && req.method === 'POST') {
    if (c.status !== 'draft') return bad('This capsule is already sealed.', 409)
    if (!c.items.length) return bad('Put something inside before sealing it.')
    if (!c.unlockAt || Date.parse(c.unlockAt) <= Date.now()) return bad('Pick an opening time that is still ahead.')
    // Reflections go in as they read now, so later edits in the library don't change them.
    c.items = await Promise.all(
      c.items.map(async (i) => (i.type === 'reflection' ? { ...i, doc: (await readReflection(u, i.reflectionId)) ?? i.doc } : i))
    )
    c.status = 'sealed'
    c.sealedAt = nowIso()
    return done()
  }
  if (action === 'open' && req.method === 'POST') {
    if (c.status === 'draft') return bad('This capsule has not been sealed yet.', 409)
    if (c.status === 'sealed') {
      if (Date.parse(c.unlockAt!) > Date.now()) {
        if (c.strict) return bad('Time-locked. This capsule cannot be opened before its date.', 423)
        if ((await json()).early !== true) return bad('It is not time yet.', 423)
        c.early = true
      }
      c.status = 'open'
      c.openedAt = nowIso()
      return done()
    }
    return Response.json(viewOf(c))
  }

  if (c.status === 'sealed') return bad('This capsule is sealed.', 423)

  // ---- photos and voice notes ----
  if (action === 'media') {
    if (req.method === 'GET' && part) {
      const item = c.items.find((i) => 'mediaId' in i && i.mediaId === part)
      const blob = item ? await getBlob(mediaKey(u, c.id, part)) : null
      if (!blob) return new Response('Not found', { status: 404 })
      return new Response(blob.bytes as unknown as string, {
        headers: { 'Content-Type': blob.contentType, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
      })
    }
    if (req.method !== 'POST') return bad('Not supported.', 405)
    if (c.status !== 'draft') return bad('This capsule has already been opened.', 409)
    if (c.items.length >= MAX_ITEMS) return bad(`A capsule holds up to ${MAX_ITEMS} things.`)
    const contentType = req.headers.get('content-type')?.split(';')[0]?.trim() ?? ''
    if (!MEDIA_TYPES.test(contentType)) return bad('Use a JPEG, PNG, WebP or GIF picture, or a recording.')
    const bytes = new Uint8Array(await req.arrayBuffer())
    if (!bytes.byteLength) return bad('The file was empty.')
    if (bytes.byteLength > MAX_MEDIA_BYTES) return bad('That is over 4 MB.', 413)
    const mediaId = newId()
    const base = { id: newId(), addedAt: nowIso(), mediaId, contentType, caption: text(url.searchParams.get('caption'), 300).trim() }
    await putBlob(mediaKey(u, c.id, mediaId), bytes, contentType)
    c.items.push(
      contentType.startsWith('image/')
        ? { ...base, type: 'photo' }
        : { ...base, type: 'voice', seconds: Math.min(3600, Math.max(0, Math.round(Number(url.searchParams.get('seconds')) || 0))) }
    )
    return done(201)
  }

  // ---- everything else inside ----
  if (action === 'items') {
    if (req.method === 'POST' && !part) {
      if (c.status !== 'draft') return bad('This capsule has already been opened.', 409)
      if (c.items.length >= MAX_ITEMS) return bad(`A capsule holds up to ${MAX_ITEMS} things.`)
      const body = await json()
      const base = { id: newId(), addedAt: nowIso() }
      let item: CapsuleItem
      if (body.type === 'letter') {
        const t = text(body.text, 50_000)
        if (!t.trim()) return bad('Write something first.')
        item = { ...base, type: 'letter', title: text(body.title, 120).trim(), text: t }
      } else if (body.type === 'prediction') {
        const question = text(body.question, 300).trim()
        const answer = text(body.answer, 2000).trim()
        if (!question || !answer) return bad('A prediction needs a question and your answer.')
        item = { ...base, type: 'prediction', question, answer }
      } else if (body.type === 'reflection') {
        const doc = isId(body.reflectionId) ? await readReflection(u, body.reflectionId) : null
        if (!doc) return bad('That reflection could not be found.', 404)
        if (c.items.some((i) => i.type === 'reflection' && i.reflectionId === doc.id)) return bad('That reflection is already inside.', 409)
        item = { ...base, type: 'reflection', reflectionId: doc.id, doc }
      } else return bad('Unknown kind of item.')
      c.items.push(item)
      return done(201)
    }

    const item = c.items.find((i) => i.id === part)
    if (!item) return bad('That is no longer in the capsule.', 404)
    if (req.method === 'PATCH') {
      const body = await json()
      if (c.status === 'open') {
        if (item.type !== 'prediction') return bad('An opened capsule keeps what was put in it.', 409)
        if (body.outcome === 'yes' || body.outcome === 'partly' || body.outcome === 'no') item.outcome = body.outcome
        else delete item.outcome
        return done()
      }
      if (item.type === 'letter') {
        if (typeof body.title === 'string') item.title = text(body.title, 120).trim()
        if (typeof body.text === 'string' && body.text.trim()) item.text = text(body.text, 50_000)
      } else if (item.type === 'photo' || item.type === 'voice') {
        if (typeof body.caption === 'string') item.caption = text(body.caption, 300).trim()
      }
      return done()
    }
    if (req.method === 'DELETE') {
      if (c.status !== 'draft') return bad('An opened capsule keeps what was put in it.', 409)
      c.items = c.items.filter((i) => i !== item)
      const res = await done()
      await dropMedia(u, c.id, [item])
      return res
    }
  }
  return bad('Not supported.', 405)
}

export const config: Config = {
  path: [
    '/api/capsules',
    '/api/capsules/:id',
    '/api/capsules/:id/seal',
    '/api/capsules/:id/open',
    '/api/capsules/:id/items',
    '/api/capsules/:id/items/:part',
    '/api/capsules/:id/media',
    '/api/capsules/:id/media/:part',
  ],
}
