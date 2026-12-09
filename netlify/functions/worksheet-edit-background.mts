import { requireSession } from './_shared/auth.js'
import { readProject, saveProject, validId } from './_shared/worksheet-store.js'
import { editWorksheet, type Worksheet } from './_shared/worksheet-ai.js'

/** The worksheet copilot: apply one chat request to a saved worksheet, keeping the old version for undo. */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return
  const u = guard.session.username
  const body = (await req.json().catch(() => null)) as { id?: string; message?: string } | null
  const message = body?.message?.trim()
  if (!body || !validId(body.id) || !message) return
  const p = await readProject(u, body.id)
  if (!p || !p.worksheet) return
  const now = () => new Date().toISOString()
  const chat = [...(p.chat ?? []), { role: 'user' as const, text: message.slice(0, 4000), at: now() }]
  await saveProject(u, { ...p, status: 'running', task: 'edit', chat, error: undefined, startedAt: now(), finishedAt: undefined })
  try {
    const out = await editWorksheet({ worksheet: p.worksheet as Worksheet, title: p.title, subtitle: p.subtitle, chat: p.chat ?? [], message })
    const latest = (await readProject(u, p.id)) ?? p
    const versions = [{ at: now(), note: message.slice(0, 120), title: p.title, subtitle: p.subtitle, worksheet: p.worksheet }, ...(p.versions ?? [])].slice(0, 15)
    await saveProject(u, {
      ...latest,
      status: 'done',
      task: undefined,
      title: out.title.trim() || p.title,
      subtitle: out.subtitle,
      worksheet: out.worksheet,
      versions,
      chat: [...chat, { role: 'assistant', text: out.reply, at: now() }],
      updatedAt: now(),
      finishedAt: now(),
    })
  } catch (err) {
    const latest = (await readProject(u, p.id)) ?? p
    const text = err instanceof Error ? err.message : 'Could not make that change.'
    await saveProject(u, { ...latest, status: 'done', task: undefined, finishedAt: now(), chat: [...chat, { role: 'assistant', text: `Sorry, that didn't work: ${text}`, at: now() }] })
  }
}
