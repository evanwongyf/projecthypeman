import type { Config } from '@netlify/functions'
import { requireAdmin } from './_shared/auth.js'
import { clip, readSamples, writeSamples } from './_shared/remarks.js'
import { REMARK_TONES } from './_shared/types.js'

/** One sample remark in the Remarks Studio: change it or delete it. */
export default async (req: Request, context: { params: { id: string } }) => {
  const guard = await requireAdmin(req)
  if ('response' in guard) return guard.response
  const samples = await readSamples()
  const s = samples.find((x) => x.id === context.params.id)
  if (!s) return Response.json({ error: 'Sample not found.' }, { status: 404 })

  if (req.method === 'DELETE') {
    await writeSamples(samples.filter((x) => x !== s))
    return Response.json({ ok: true })
  }
  const body = (await req.json().catch(() => ({}))) as { text?: string; tone?: string; kind?: string; note?: string }
  if (typeof body.text === 'string' && body.text.trim()) s.text = clip(body.text, 2000)
  if (body.tone !== undefined) s.tone = (REMARK_TONES as readonly string[]).includes(body.tone) ? body.tone : undefined
  if (body.kind !== undefined) s.kind = body.kind === 'form' || body.kind === 'subject' ? body.kind : undefined
  if (body.note !== undefined) s.note = clip(body.note, 200) || undefined
  await writeSamples(samples)
  return Response.json(s)
}

export const config: Config = { path: '/api/admin/remark-samples/:id', method: ['PATCH', 'DELETE'] }
