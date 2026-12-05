import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { OneMapError, search } from './_shared/onemap.js'

/** Address and place search, through the server so the OneMap token stays here. */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response

  const q = new URL(req.url).searchParams.get('q')?.trim() ?? ''
  if (q.length < 2) return Response.json({ results: [] })
  try {
    return Response.json({ results: await search(q.slice(0, 120)) })
  } catch (err) {
    const status = err instanceof OneMapError ? err.status : 502
    return Response.json({ error: err instanceof Error ? err.message : 'OneMap search failed.' }, { status })
  }
}

export const config: Config = { path: '/api/onemap/search', method: 'GET' }
