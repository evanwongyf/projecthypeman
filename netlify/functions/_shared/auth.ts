import { SignJWT, jwtVerify } from 'jose'
import { parseCookies, serializeCookie } from './cookies.js'
import { configError } from './config.js'
import { getUserByUsername, permissionsOf } from './users.js'
import { canUse, moduleForApi } from '../../../src/lib/permissions.js'

export const SESSION_COOKIE = 'session'

// Only reached locally: a deployed request is refused by configError() before
// it can sign or verify anything with this stand-in.
const secret = new TextEncoder().encode(process.env.SESSION_SECRET ?? 'dev-only-insecure-secret-change-me')

export type SessionPayload = {
  sub: string
  username: string
  email: string
  name: string
  role: 'admin' | 'user'
}

export async function createSessionToken(payload: SessionPayload) {
  return new SignJWT(payload).setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('30d').sign(secret)
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload as unknown as SessionPayload
  } catch {
    return null
  }
}

export async function getSession(req: Request): Promise<SessionPayload | null> {
  const token = parseCookies(req)[SESSION_COOKIE]
  if (!token) return null
  return verifySessionToken(token)
}

export async function buildSessionCookie(payload: SessionPayload): Promise<string> {
  const token = await createSessionToken(payload)
  return serializeCookie(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.CONTEXT === 'production' || process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
}

export function buildClearCookie(): string {
  return serializeCookie(SESSION_COOKIE, '', { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 0 })
}

/**
 * Guard for every data route. Reports a misconfigured server before anything
 * else, so a missing variable never reads as an auth problem or a crash.
 */
export async function requireSession(req: Request): Promise<{ session: SessionPayload } | { response: Response }> {
  const bad = configError()
  if (bad) return { response: bad }

  const session = await getSession(req)
  if (!session) return { response: Response.json({ error: 'Unauthorized' }, { status: 401 }) }
  if (session.role === 'admin') return { session }

  // Other accounts are checked against their record on every request, so a
  // permission switched off or an account disabled takes effect at once, not
  // when the 30-day cookie runs out.
  const user = await getUserByUsername(session.username)
  if (!user) return { response: Response.json({ error: 'Unauthorized' }, { status: 401 }) }
  if (user.disabled) return { response: Response.json({ error: 'This account has been disabled.' }, { status: 403 }) }
  const module = moduleForApi(new URL(req.url).pathname)
  if (module && !canUse(permissionsOf(user), module)) {
    return { response: Response.json({ error: 'Your account does not have access to this part of Hypeman.' }, { status: 403 }) }
  }
  return { session }
}

/** Guard for the user-management routes: the admin account only. */
export async function requireAdmin(req: Request): Promise<{ session: SessionPayload } | { response: Response }> {
  const bad = configError()
  if (bad) return { response: bad }
  const session = await getSession(req)
  if (!session) return { response: Response.json({ error: 'Unauthorized' }, { status: 401 }) }
  if (session.role !== 'admin') return { response: Response.json({ error: 'Only the admin can manage users.' }, { status: 403 }) }
  return { session }
}
