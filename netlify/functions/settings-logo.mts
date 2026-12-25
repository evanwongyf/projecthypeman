import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { deleteKey, getBlob, mutate, nowIso, putBlob } from './_shared/store.js'

const ALLOWED = new Set(['image/png', 'image/jpeg', 'image/webp'])
/** The browser shrinks the logo before sending it; this only stops a bad client. */
const MAX_BYTES = 512 * 1024

const logoKey = (u: string) => ['logos', `${u.toLowerCase()}`]

/**
 * The school logo for worksheet headers: one small image per teacher, kept
 * apart from the main data so it never slows the everyday load. Settings
 * carries only when it was uploaded, which versions its URL.
 */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username

  if (req.method === 'GET') {
    const logo = await getBlob(logoKey(u))
    if (!logo) return new Response('Not found', { status: 404 })
    // The URL carries the upload time, so a cached copy is never stale.
    return new Response(logo.bytes as unknown as string, {
      headers: { 'Content-Type': logo.contentType, 'Cache-Control': 'private, max-age=31536000, immutable' },
    })
  }

  if (req.method === 'DELETE') {
    await mutate(u, (data) => {
      if (data.settings) delete data.settings.logoAt
    })
    await deleteKey(logoKey(u)).catch(() => {})
    return Response.json({ ok: true })
  }

  const contentType = req.headers.get('content-type')?.split(';')[0]?.trim() ?? ''
  if (!ALLOWED.has(contentType)) return Response.json({ error: 'Use a PNG, JPEG or WebP image.' }, { status: 400 })
  const bytes = new Uint8Array(await req.arrayBuffer())
  if (bytes.byteLength === 0) return Response.json({ error: 'The image was empty.' }, { status: 400 })
  if (bytes.byteLength > MAX_BYTES) return Response.json({ error: 'The logo must be 512 KB or smaller.' }, { status: 413 })

  await putBlob(logoKey(u), bytes, contentType)
  const logoAt = nowIso()
  await mutate(u, (data) => {
    data.settings = { ...data.settings, logoAt }
  })
  return Response.json({ logoAt })
}

export const config: Config = { path: '/api/settings/logo', method: ['GET', 'PUT', 'DELETE'] }
