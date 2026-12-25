import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { readProject, removeProject, saveProject, validId } from './_shared/worksheet-store.js'

/** The header blanks a teacher asked for, kept only where they make sense. */
function fieldsOf(raw: unknown): Record<string, unknown> | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const r = raw as Record<string, unknown>
  const out: Record<string, unknown> = {}
  for (const k of ['name', 'class', 'date', 'score']) if (typeof r[k] === 'boolean') out[k] = r[k]
  if (Array.isArray(r.extra))
    out.extra = r.extra
      .filter((x): x is string => typeof x === 'string')
      .map((x) => x.trim().slice(0, 24))
      .filter(Boolean)
      .slice(0, 3)
  return out
}

type Ws = { parts: { questions: unknown[]; stimulus?: unknown[] }[] }

/**
 * The worksheet with its questions moved and removed by hand. `plan` lists, for
 * each section in order, the [section, question] it now holds from the saved
 * worksheet. A section with a shared passage keeps its questions; no question
 * may appear twice; sections left empty go. Null when the plan does not fit.
 */
function rearranged(ws: Ws, plan: unknown): Ws | null {
  if (!Array.isArray(plan) || plan.length !== ws.parts.length) return null
  const seen = new Set<string>()
  const parts: Ws['parts'] = []
  for (let i = 0; i < ws.parts.length; i++) {
    const part = ws.parts[i]
    const list = plan[i]
    if (part.stimulus?.length) {
      parts.push(part)
      continue
    }
    if (!Array.isArray(list)) return null
    const questions: unknown[] = []
    for (const ref of list) {
      if (!Array.isArray(ref) || ref.length !== 2) return null
      const [s, q] = ref
      if (!Number.isInteger(s) || !Number.isInteger(q)) return null
      const from = ws.parts[s]
      // Questions that belong to a passage cannot leave it.
      if (!from || from.stimulus?.length || !from.questions[q]) return null
      const key = `${s}:${q}`
      if (seen.has(key)) return null
      seen.add(key)
      questions.push(from.questions[q])
    }
    if (questions.length) parts.push({ ...part, questions })
  }
  return parts.some((p) => p.questions.length) ? { ...ws, parts } : null
}

/** One worksheet project: read it, rename it, change its header or print options, rearrange its questions, restore an earlier version, or delete it. */
export default async (req: Request, context: { params: { id: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const { id } = context.params
  if (!validId(id)) return Response.json({ error: 'Bad id.' }, { status: 400 })

  if (req.method === 'DELETE') {
    await removeProject(u, id)
    return Response.json({ ok: true })
  }

  const p = await readProject(u, id)
  if (req.method === 'GET') return Response.json(p ?? { id, status: 'pending' }, { headers: { 'Cache-Control': 'no-store' } })
  if (!p) return Response.json({ error: 'Not found.' }, { status: 404 })

  const body = (await req.json().catch(() => ({}))) as { projectName?: string; title?: string; subtitle?: string; restore?: number; arrange?: unknown; display?: { marks?: unknown; font?: unknown; boxes?: unknown; showSubtitle?: unknown; fields?: unknown; logo?: unknown } }
  const next = { ...p, updatedAt: new Date().toISOString() }
  if (typeof body.projectName === 'string' && body.projectName.trim()) next.projectName = body.projectName.trim().slice(0, 120)
  if (typeof body.title === 'string') next.title = body.title.trim().slice(0, 120)
  if (typeof body.subtitle === 'string') next.subtitle = body.subtitle.trim().slice(0, 160)
  // Print options only change how the worksheet is drawn, so they are kept on the spec.
  if (body.display && typeof body.display === 'object') {
    const spec = { ...((p.spec ?? {}) as Record<string, unknown>) }
    if (typeof body.display.marks === 'boolean') spec.marks = body.display.marks
    if (body.display.font === 'pixel' || body.display.font === 'arial' || body.display.font === 'calibri') spec.font = body.display.font
    if (typeof body.display.boxes === 'boolean') spec.boxes = body.display.boxes
    if (typeof body.display.showSubtitle === 'boolean') spec.showSubtitle = body.display.showSubtitle
    if (typeof body.display.logo === 'boolean') spec.logo = body.display.logo
    const fields = fieldsOf(body.display.fields)
    if (fields) spec.fields = fields
    next.spec = spec
  }
  if (body.arrange !== undefined) {
    if (!p.worksheet) return Response.json({ error: 'This worksheet has no questions yet.' }, { status: 400 })
    const ws = rearranged(p.worksheet as Ws, body.arrange)
    if (!ws) return Response.json({ error: 'That arrangement does not fit this worksheet. Reload and try again.' }, { status: 400 })
    next.worksheet = ws as typeof p.worksheet
    // The worksheet before the change goes into the history, so it can be undone.
    next.versions = [{ at: next.updatedAt, note: 'before rearranging questions', title: p.title, subtitle: p.subtitle, worksheet: p.worksheet }, ...(p.versions ?? [])].slice(0, 40)
  }
  if (typeof body.restore === 'number' && p.versions?.[body.restore]) {
    const v = p.versions[body.restore]
    next.worksheet = v.worksheet
    next.title = v.title
    next.subtitle = v.subtitle
    // The version being left goes into the history too, so a restore can itself be undone.
    next.versions = [{ at: next.updatedAt, note: `before restoring an earlier version`, title: p.title, subtitle: p.subtitle, worksheet: p.worksheet }, ...p.versions].slice(0, 40)
    next.chat = [...(p.chat ?? []), { role: 'assistant', text: `Restored the version from before “${v.note}”. The version you left is saved in History.`, at: next.updatedAt }]
  }
  await saveProject(u, next)
  return Response.json(next)
}

export const config: Config = { path: '/api/worksheets/:id', method: ['GET', 'PATCH', 'DELETE'] }
