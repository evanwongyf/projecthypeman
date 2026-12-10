import { GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { r2, R2_BUCKET, r2Key } from './r2.js'
import { fullPermissions, normalisePermissions, type Permissions } from '../../../src/lib/permissions.js'

// Same R2 key credentials as the sibling apps; this app keeps its own user list
// at projecthypeman/auth/users.json.
const USERS_KEY = r2Key('auth', 'users.json')

export type Role = 'admin' | 'user'

export type User = {
  id: number
  /** Kept as the storage key for the account's data blob; sign-in uses email. */
  username: string
  email: string
  name: string
  passwordHash: string
  role: Role
  disabled?: boolean
  createdAt: string
  /** What the account may open. Admins always have everything; missing means the defaults (teaching only). */
  permissions?: Permissions
  /** The invitation the account was made from. */
  inviteCode?: string
}

/** A user as the admin screen sees it: never the password hash. */
export type PublicUser = Omit<User, 'passwordHash'> & { permissions: Permissions }

export function permissionsOf(user: Pick<User, 'role' | 'permissions'>): Permissions {
  return user.role === 'admin' ? fullPermissions() : normalisePermissions(user.permissions)
}

export function toPublic(user: User): PublicUser {
  const { passwordHash: _, ...rest } = user
  return { ...rest, permissions: permissionsOf(user) }
}

async function readUsers(): Promise<User[]> {
  try {
    const res = await r2.send(new GetObjectCommand({ Bucket: R2_BUCKET, Key: USERS_KEY }))
    return JSON.parse(await res.Body!.transformToString()) as User[]
  } catch (err: unknown) {
    const name = err instanceof Error ? err.name : undefined
    const status = (err as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode
    if (name === 'NoSuchKey' || status === 404) return []
    throw err
  }
}

async function writeUsers(users: User[]): Promise<void> {
  await r2.send(
    new PutObjectCommand({
      Bucket: R2_BUCKET,
      Key: USERS_KEY,
      Body: JSON.stringify(users, null, 2),
      ContentType: 'application/json',
    })
  )
}

/**
 * Whether any account exists yet. Signup is open only while this is false, so
 * the route closes itself the moment the first account is claimed.
 */
export async function hasAnyUser(): Promise<boolean> {
  const users = await readUsers()
  return users.length > 0
}

export async function getUserByEmail(email: string): Promise<User | undefined> {
  const users = await readUsers()
  const wanted = email.trim().toLowerCase()
  return users.find((u) => u.email?.toLowerCase() === wanted)
}

export async function upsertUser(params: {
  username: string
  email: string
  name: string
  passwordHash: string
  role: Role
}): Promise<User> {
  const users = await readUsers()
  const username = params.username.toLowerCase()
  const email = params.email.trim().toLowerCase()

  // Another account already signing in with this email would make the login
  // ambiguous, so refuse rather than shadow it.
  const clash = users.find((u) => u.email?.toLowerCase() === email && u.username !== username)
  if (clash) throw new Error(`Email "${email}" is already used by "${clash.username}".`)

  const idx = users.findIndex((u) => u.username === username)

  if (idx >= 0) {
    users[idx] = {
      ...users[idx],
      email,
      name: params.name,
      passwordHash: params.passwordHash,
      role: params.role,
    }
    await writeUsers(users)
    return users[idx]
  }

  const user: User = {
    id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    username,
    email,
    name: params.name,
    passwordHash: params.passwordHash,
    role: params.role,
    createdAt: new Date().toISOString(),
  }
  users.push(user)
  await writeUsers(users)
  return user
}

export async function listUsers(): Promise<User[]> {
  return readUsers()
}

export async function getUserByUsername(username: string): Promise<User | undefined> {
  const wanted = username.trim().toLowerCase()
  return (await readUsers()).find((u) => u.username === wanted)
}

/**
 * A new account from an invitation. Refuses a username or email already taken,
 * re-checked here right before the write so two sign-ups can't both claim one.
 */
export async function createUser(params: {
  username: string
  email: string
  name: string
  passwordHash: string
  permissions: Permissions
  inviteCode: string
}): Promise<User> {
  const users = await readUsers()
  const username = params.username.trim().toLowerCase()
  const email = params.email.trim().toLowerCase()
  if (users.some((u) => u.username === username)) throw new Error('That username is taken. Pick another.')
  if (users.some((u) => u.email?.toLowerCase() === email)) throw new Error('That email already has an account.')
  const user: User = {
    id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    username,
    email,
    name: params.name.trim(),
    passwordHash: params.passwordHash,
    role: 'user',
    createdAt: new Date().toISOString(),
    permissions: params.permissions,
    inviteCode: params.inviteCode,
  }
  users.push(user)
  await writeUsers(users)
  return user
}

/** Changes an account's permissions or switches it off. Admin accounts keep everything and can't be disabled here. */
export async function updateUser(username: string, patch: { permissions?: Permissions; disabled?: boolean }): Promise<User | null> {
  const users = await readUsers()
  const u = users.find((x) => x.username === username.trim().toLowerCase())
  if (!u) return null
  if (u.role === 'admin') throw new Error('The admin account always has full access.')
  if (patch.permissions) u.permissions = normalisePermissions(patch.permissions)
  if (typeof patch.disabled === 'boolean') u.disabled = patch.disabled
  await writeUsers(users)
  return u
}
