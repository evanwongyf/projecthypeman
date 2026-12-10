import type { Config } from '@netlify/functions'
import { randomUUID } from 'node:crypto'
import { requireAdmin } from './_shared/auth.js'
import { listUsers } from './_shared/users.js'
import { EMAIL_RE, USERNAME_RE, mutateInvites, normaliseCode, uniqueCode, type Invite } from './_shared/invites.js'
import { normalisePermissions } from '../../src/lib/permissions.js'

const MAX_BULK = 100

/**
 * Make invitations. single: the admin names the person (name, username, email)
 * and gets one code. bulk: `count` blank codes, each for one person who fills
 * in their own details when they sign up.
 */
export default async (req: Request) => {
  const guard = await requireAdmin(req)
  if ('response' in guard) return guard.response

  const body = (await req.json().catch(() => ({}))) as {
    kind?: string
    name?: string
    username?: string
    email?: string
    count?: number
    permissions?: unknown
  }
  const permissions = normalisePermissions(body.permissions)
  const now = new Date().toISOString()
  const by = guard.session.username

  if (body.kind === 'single') {
    const name = body.name?.trim() ?? ''
    const username = body.username?.trim().toLowerCase() ?? ''
    const email = body.email?.trim().toLowerCase() ?? ''
    if (!name) return Response.json({ error: 'Enter the person’s name.' }, { status: 400 })
    if (!USERNAME_RE.test(username)) return Response.json({ error: 'A username is 3 to 24 lower-case letters or digits.' }, { status: 400 })
    if (!EMAIL_RE.test(email)) return Response.json({ error: 'Enter a valid email address.' }, { status: 400 })
    const users = await listUsers()
    if (users.some((u) => u.username === username)) return Response.json({ error: 'That username already has an account.' }, { status: 409 })
    if (users.some((u) => u.email?.toLowerCase() === email)) return Response.json({ error: 'That email already has an account.' }, { status: 409 })
    try {
      const invite = await mutateInvites((all) => {
        const live = all.filter((i) => i.kind === 'single' && (i.status === 'pending' || i.status === 'opened'))
        if (live.some((i) => i.username === username)) throw new Error('An open invitation already holds that username.')
        if (live.some((i) => i.email === email)) throw new Error('An open invitation already holds that email.')
        const inv: Invite = {
          code: uniqueCode(new Set(all.map((i) => normaliseCode(i.code)))),
          kind: 'single',
          name,
          username,
          email,
          permissions,
          status: 'pending',
          createdAt: now,
          createdBy: by,
          events: [{ at: now, type: 'created', note: `for ${name}` }],
        }
        all.push(inv)
        return inv
      })
      return Response.json({ invites: [invite] }, { status: 201 })
    } catch (err) {
      return Response.json({ error: err instanceof Error ? err.message : 'Could not make the invitation.' }, { status: 409 })
    }
  }

  if (body.kind === 'bulk') {
    const count = Math.floor(Number(body.count))
    if (!(count >= 1 && count <= MAX_BULK)) return Response.json({ error: `Make between 1 and ${MAX_BULK} codes at a time.` }, { status: 400 })
    const batch = randomUUID().slice(0, 8)
    const invites = await mutateInvites((all) => {
      const taken = new Set(all.map((i) => normaliseCode(i.code)))
      const made: Invite[] = []
      for (let n = 0; n < count; n++) {
        made.push({
          code: uniqueCode(taken),
          kind: 'bulk',
          batch,
          permissions,
          status: 'pending',
          createdAt: now,
          createdBy: by,
          events: [{ at: now, type: 'created', note: `batch of ${count}` }],
        })
      }
      all.push(...made)
      return made
    })
    return Response.json({ invites }, { status: 201 })
  }

  return Response.json({ error: 'Choose single or bulk.' }, { status: 400 })
}

export const config: Config = { path: '/api/admin/invites', method: 'POST' }
