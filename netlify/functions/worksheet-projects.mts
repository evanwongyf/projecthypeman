import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { listProjects } from './_shared/worksheet-store.js'

/** The teacher's worksheet projects, newest first. */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  return Response.json(await listProjects(guard.session.username), { headers: { 'Cache-Control': 'no-store' } })
}

export const config: Config = { path: '/api/worksheet-projects', method: 'GET' }
