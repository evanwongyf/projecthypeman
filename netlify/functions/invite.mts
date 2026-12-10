import type { Config } from '@netlify/functions'
import bcrypt from 'bcryptjs'
import { configError } from './_shared/config.js'
import { createUser, listUsers } from './_shared/users.js'
import { EMAIL_RE, USERNAME_RE, findInvite, mutateInvites, normaliseCode, type Invite, type InviteStatus } from './_shared/invites.js'

const MIN_PASSWORD = 8

/** What a person with a code may see about it: never another invitation, never the permissions. */
function view(inv: Invite) {
  return inv.kind === 'single' ? { kind: inv.kind, name: inv.name, username: inv.username, email: inv.email } : { kind: inv.kind }
}

/** A wrong code gets the same answer, a beat later, whatever was wrong with it. */
async function refuse(message: string, status: number) {
  await new Promise((r) => setTimeout(r, 400))
  return Response.json({ error: message }, { status })
}

/**
 * The invitation page's two steps, open to anyone holding a code:
 *   POST /api/invite/verify    { code }                                  -> who the code is for
 *   POST /api/invite/register  { code, name, username, email, password } -> the account
 */
export default async (req: Request) => {
  const bad = configError()
  if (bad) return bad

  const step = new URL(req.url).pathname.endsWith('/register') ? 'register' : 'verify'
  const body = (await req.json().catch(() => ({}))) as { code?: string; name?: string; username?: string; email?: string; password?: string }
  const code = normaliseCode(body.code ?? '')
  if (code.length !== 8) return refuse('That code doesn’t look right. It has 8 letters and numbers.', 400)

  const found = await findInvite(code)
  if (!found || found.status === 'revoked') return refuse('That code isn’t valid. Check it with whoever sent it.', 404)
  if (found.status === 'registered') return refuse('That code has already been used to make an account.', 410)

  if (step === 'verify') {
    if (found.status === 'pending') {
      const now = new Date().toISOString()
      await mutateInvites((all) => {
        const inv = all.find((i) => normaliseCode(i.code) === code)
        if (inv && inv.status === 'pending') {
          inv.status = 'opened'
          inv.openedAt = now
          inv.events.push({ at: now, type: 'opened' })
        }
      })
    }
    return Response.json({ ok: true, invite: view(found) })
  }

  // register: a single invitation's details were set by the admin; a bulk one's come from the form.
  const name = (found.kind === 'single' ? found.name : body.name)?.trim() ?? ''
  const username = (found.kind === 'single' ? found.username : body.username)?.trim().toLowerCase() ?? ''
  const email = (found.kind === 'single' ? found.email : body.email)?.trim().toLowerCase() ?? ''
  const password = body.password ?? ''
  if (!name) return Response.json({ error: 'Enter your name.' }, { status: 400 })
  if (!USERNAME_RE.test(username)) return Response.json({ error: 'A username is 3 to 24 lower-case letters or digits.' }, { status: 400 })
  if (!EMAIL_RE.test(email)) return Response.json({ error: 'Enter a valid email address.' }, { status: 400 })
  if (password.length < MIN_PASSWORD) return Response.json({ error: `Use a password of at least ${MIN_PASSWORD} characters.` }, { status: 400 })

  const users = await listUsers()
  if (users.some((u) => u.username === username)) return Response.json({ error: 'That username is taken. Pick another.' }, { status: 409 })
  if (users.some((u) => u.email?.toLowerCase() === email)) return Response.json({ error: 'That email already has an account.' }, { status: 409 })

  // Claim the code first, so the same code can't make two accounts at once; give it back if the account can't be made.
  const now = new Date().toISOString()
  let before: InviteStatus = 'opened'
  try {
    await mutateInvites((all) => {
      const inv = all.find((i) => normaliseCode(i.code) === code)
      if (!inv || inv.status === 'revoked') throw new Error('That code isn’t valid.')
      if (inv.status === 'registered') throw new Error('That code has already been used to make an account.')
      if (inv.kind === 'bulk') {
        const held = all.some((i) => i !== inv && i.kind === 'single' && (i.status === 'pending' || i.status === 'opened') && (i.username === username || i.email === email))
        if (held) throw new Error('That username or email is saved for someone else. Pick another.')
      }
      before = inv.status
      inv.status = 'registered'
      inv.registeredAt = now
      inv.registeredUsername = username
      if (inv.kind === 'bulk') Object.assign(inv, { name, username, email })
      inv.events.push({ at: now, type: 'registered', note: `as ${username}` })
    })
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : 'Could not use that code.' }, { status: 409 })
  }

  try {
    await createUser({ username, email, name, passwordHash: await bcrypt.hash(password, 12), permissions: found.permissions, inviteCode: found.code })
  } catch (err) {
    await mutateInvites((all) => {
      const inv = all.find((i) => normaliseCode(i.code) === code)
      if (!inv) return
      inv.status = before
      delete inv.registeredAt
      delete inv.registeredUsername
      if (inv.kind === 'bulk') {
        delete inv.name
        delete inv.username
        delete inv.email
      }
      inv.events = inv.events.filter((e) => !(e.type === 'registered' && e.at === now))
    }).catch(() => {})
    return Response.json({ error: err instanceof Error ? err.message : 'Could not make the account.' }, { status: 409 })
  }

  return Response.json({ ok: true, name, username }, { status: 201 })
}

export const config: Config = { path: ['/api/invite/verify', '/api/invite/register'], method: 'POST' }
