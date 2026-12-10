import type { Config } from '@netlify/functions'
import { requireAdmin } from './_shared/auth.js'
import { listUsers, toPublic } from './_shared/users.js'
import { listInvites } from './_shared/invites.js'

/** Everything the user-management screen shows: the accounts and every invitation ever made. */
export default async (req: Request) => {
  const guard = await requireAdmin(req)
  if ('response' in guard) return guard.response
  const [users, invites] = await Promise.all([listUsers(), listInvites()])
  return Response.json({
    users: users.map(toPublic).sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    invites: invites.sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  })
}

export const config: Config = { path: '/api/admin/users', method: 'GET' }
