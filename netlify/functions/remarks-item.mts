import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { nowIso } from './_shared/store.js'
import { clip, mutateRemarks } from './_shared/remarks.js'

/**
 * One remark: edit its wording, submit it for the report book (which sends any
 * other submitted remark for that student back to drafts), undo the last
 * rewrite, or delete it. Dismissing a failed draft job goes through here too.
 */
export default async (req: Request, context: { params: { id: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const { id } = context.params

  if (req.method === 'DELETE') {
    const ok = await mutateRemarks(u, (s) => {
      if (id.startsWith('job-')) return delete s.jobs[id.slice(4)]
      const n = s.remarks.length + (s.studio?.length ?? 0)
      s.remarks = s.remarks.filter((r) => r.id !== id)
      s.studio = (s.studio ?? []).filter((d) => d.id !== id)
      return s.remarks.length + s.studio.length < n
    })
    return ok ? Response.json({ ok: true }) : Response.json({ error: 'Remark not found.' }, { status: 404 })
  }

  const body = (await req.json().catch(() => ({}))) as { text?: string; status?: string; undo?: boolean; restore?: number }
  const out = await mutateRemarks(u, (s) => {
    const r = s.remarks.find((x) => x.id === id)
    if (!r) return null
    if (typeof body.text === 'string' && body.text.trim() !== r.text) {
      r.text = clip(body.text, 3000)
      r.updatedAt = nowIso()
    }
    if (body.undo && r.history?.length) {
      const [prev, ...rest] = r.history
      r.text = prev.text
      r.history = rest
      r.updatedAt = nowIso()
    }
    // Going back to an earlier version keeps the current wording in the history too, so nothing is lost.
    if (typeof body.restore === 'number' && r.history?.[body.restore]) {
      const pick = r.history[body.restore]
      r.history = [{ text: r.text, at: r.updatedAt, prompt: 'Before going back to an earlier version' }, ...r.history].slice(0, 50)
      r.text = pick.text
      r.updatedAt = nowIso()
    }
    if (body.status === 'submitted' || body.status === 'draft') {
      if (body.status === 'submitted') for (const o of s.remarks) if (o.studentId === r.studentId && o.status === 'submitted') o.status = 'draft'
      r.status = body.status
      r.updatedAt = nowIso()
    }
    return r
  })
  return out ? Response.json(out) : Response.json({ error: 'Remark not found.' }, { status: 404 })
}

export const config: Config = { path: '/api/remarks/:id', method: ['PATCH', 'DELETE'] }
