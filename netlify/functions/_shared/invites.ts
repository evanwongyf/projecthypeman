import { randomInt } from 'node:crypto'
import { GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { r2, R2_BUCKET, r2Key } from './r2.js'
import type { Permissions } from '../../../src/lib/permissions.js'

/**
 * Invitations to make an account, kept at projecthypeman/auth/invites.json.
 *
 * A code is never reused: a new one is checked against every code ever issued
 * (pending, used or revoked), and the file is written with a conditional put, so
 * two admins issuing codes at the same moment can't overwrite each other or
 * mint the same code. Each code makes one account.
 */
const INVITES_KEY = r2Key('auth', 'invites.json')

export type InviteStatus = 'pending' | 'opened' | 'registered' | 'revoked'
export type InviteEvent = { at: string; type: 'created' | 'opened' | 'registered' | 'revoked' | 'permissions'; note?: string }

export type Invite = {
  code: string
  /** single: the admin set the name, username and email. bulk: the person fills them in. */
  kind: 'single' | 'bulk'
  name?: string
  username?: string
  email?: string
  /** Codes made together in one bulk run share a batch id. */
  batch?: string
  permissions: Permissions
  status: InviteStatus
  createdAt: string
  createdBy: string
  openedAt?: string
  registeredAt?: string
  /** The account the code became. */
  registeredUsername?: string
  events: InviteEvent[]
}

export const USERNAME_RE = /^[a-z0-9]{3,24}$/
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** No 0/O, 1/I/L, so a code read aloud or off a screen can't be mistyped. */
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'

/** Upper case, no spaces or dashes: how a code is compared, whatever was typed. */
export const normaliseCode = (code: string) => code.toUpperCase().replace(/[^A-Z0-9]/g, '')

function makeCode(): string {
  let s = ''
  for (let i = 0; i < 8; i++) s += ALPHABET[randomInt(ALPHABET.length)]
  return `${s.slice(0, 4)}-${s.slice(4)}`
}

/** A code no invitation has ever had (or is being issued alongside it). */
export function uniqueCode(taken: Set<string>): string {
  for (;;) {
    const c = makeCode()
    if (!taken.has(normaliseCode(c))) {
      taken.add(normaliseCode(c))
      return c
    }
  }
}

async function read(): Promise<{ invites: Invite[]; etag?: string }> {
  try {
    const res = await r2.send(new GetObjectCommand({ Bucket: R2_BUCKET, Key: INVITES_KEY }))
    return { invites: JSON.parse(await res.Body!.transformToString()) as Invite[], etag: res.ETag }
  } catch (err: unknown) {
    const name = err instanceof Error ? err.name : undefined
    const status = (err as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode
    if (name === 'NoSuchKey' || status === 404) return { invites: [] }
    throw err
  }
}

export async function listInvites(): Promise<Invite[]> {
  return (await read()).invites
}

export async function findInvite(code: string): Promise<Invite | undefined> {
  const want = normaliseCode(code)
  return (await read()).invites.find((i) => normaliseCode(i.code) === want)
}

/**
 * Read, change, write, refusing the write if someone else wrote in between
 * (then it reads again and redoes the change). `change` returns a result, or
 * throws to abort without writing.
 */
export async function mutateInvites<T>(change: (invites: Invite[]) => T): Promise<T> {
  for (let attempt = 0; attempt < 6; attempt++) {
    const { invites, etag } = await read()
    const result = change(invites)
    try {
      await r2.send(
        new PutObjectCommand({
          Bucket: R2_BUCKET,
          Key: INVITES_KEY,
          Body: JSON.stringify(invites, null, 2),
          ContentType: 'application/json',
          // Only if the file is still the one we read (or, the first time, still absent).
          ...(etag ? { IfMatch: etag } : { IfNoneMatch: '*' }),
        })
      )
      return result
    } catch (err: unknown) {
      const status = (err as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode
      if (status === 412 || (err instanceof Error && err.name === 'PreconditionFailed')) continue
      throw err
    }
  }
  throw new Error('Too many changes at once. Try again.')
}
