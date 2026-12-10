import type { Config } from '@netlify/functions'
import { requireAdmin } from './_shared/auth.js'
import { mutateInvites, normaliseCode } from './_shared/invites.js'
import { normalisePermissions } from '../../src/lib/permissions.js'

/** Revoke an unused invitation, or set the permissions its account will start with. */
export default async (req: Request, context: { params: { code: string } }) => {
  const guard = await requireAdmin(req)
  if ('response' in guard) return guard.response

  const body = (await req.json().catch(() => ({}))) as { action?: string; permissions?: unknown }
  const want = normaliseCode(decodeURIComponent(context.params.code))
  const now = new Date().toISOString()
  try {
    const invite = await mutateInvites((all) => {
      const inv = all.find((i) => normaliseCode(i.code) === want)
      if (!inv) throw new Error('No such invitation.')
      if (body.action === 'revoke') {
        if (inv.status === 'registered') throw new Error('This code has already made an account.')
        if (inv.status !== 'revoked') {
          inv.status = 'revoked'
          inv.events.push({ at: now, type: 'revoked' })
        }
      } else if (body.permissions) {
        if (inv.status === 'registered') throw new Error('Change the account’s permissions instead.')
        inv.permissions = normalisePermissions(body.permissions)
        inv.events.push({ at: now, type: 'permissions' })
      } else throw new Error('Nothing to change.')
      return inv
    })
    return Response.json({ invite })
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : 'Could not change the invitation.' }, { status: 400 })
  }
}

export const config: Config = { path: '/api/admin/invites/:code', method: 'PATCH' }
