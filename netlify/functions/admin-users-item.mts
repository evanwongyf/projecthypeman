import type { Config } from '@netlify/functions'
import { requireAdmin } from './_shared/auth.js'
import { toPublic, updateUser } from './_shared/users.js'
import { normalisePermissions } from '../../src/lib/permissions.js'

/** Change an account's permissions, or switch it off and on. */
export default async (req: Request, context: { params: { username: string } }) => {
  const guard = await requireAdmin(req)
  if ('response' in guard) return guard.response

  const body = (await req.json().catch(() => ({}))) as { permissions?: unknown; disabled?: unknown }
  try {
    const user = await updateUser(decodeURIComponent(context.params.username), {
      permissions: body.permissions ? normalisePermissions(body.permissions) : undefined,
      disabled: typeof body.disabled === 'boolean' ? body.disabled : undefined,
    })
    if (!user) return Response.json({ error: 'No such account.' }, { status: 404 })
    return Response.json({ user: toPublic(user) })
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : 'Could not update the account.' }, { status: 400 })
  }
}

export const config: Config = { path: '/api/admin/users/:username', method: 'PATCH' }
