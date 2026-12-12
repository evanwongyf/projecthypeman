import type { Config } from '@netlify/functions'
import { requireAdmin } from './_shared/auth.js'
import { newId, nowIso } from './_shared/store.js'
import { clip, readSamples, writeSamples } from './_shared/remarks.js'
import { REMARK_TONES, type RemarkSample } from './_shared/types.js'

/** The Remarks Studio: list the sample remarks, or add a batch of them. */
export default async (req: Request) => {
  const guard = await requireAdmin(req)
  if ('response' in guard) return guard.response
  const samples = await readSamples()
  if (req.method === 'GET') return Response.json({ samples }, { headers: { 'Cache-Control': 'no-store' } })

  const body = (await req.json().catch(() => ({}))) as { texts?: unknown; tone?: string; kind?: string; note?: string }
  const texts = (Array.isArray(body.texts) ? body.texts : []).map((t) => clip(t, 2000)).filter(Boolean).slice(0, 200)
  if (!texts.length) return Response.json({ error: 'Paste at least one remark.' }, { status: 400 })
  const tone = (REMARK_TONES as readonly string[]).includes(body.tone ?? '') ? body.tone : undefined
  const kind = body.kind === 'form' || body.kind === 'subject' ? body.kind : undefined
  const note = clip(body.note, 200) || undefined
  const seen = new Set(samples.map((s) => s.text))
  const added: RemarkSample[] = texts.filter((t) => !seen.has(t)).map((text) => ({ id: newId(), text, tone, kind, note, createdAt: nowIso() }))
  await writeSamples([...added, ...samples].slice(0, 2000))
  return Response.json({ added: added.length, skipped: texts.length - added.length }, { status: 201 })
}

export const config: Config = { path: '/api/admin/remark-samples', method: ['GET', 'POST'] }
