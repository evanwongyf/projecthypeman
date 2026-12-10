import type { Config } from '@netlify/functions'
import { getSession } from './_shared/auth.js'
import { configError } from './_shared/config.js'
import { getUserByUsername, permissionsOf } from './_shared/users.js'

export default async (req: Request) => {
  const bad = configError()
  if (bad) return bad

  const session = await getSession(req)
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  // Read fresh, so changed permissions show without signing out and back in.
  const user = await getUserByUsername(session.username)
  if (!user || user.disabled) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  return Response.json({
    user: { username: user.username, email: user.email, name: user.name, role: user.role, permissions: permissionsOf(user) },
  })
}

export const config: Config = { path: '/api/session' }
