import { ListObjectsV2Command } from '@aws-sdk/client-s3'
import { summarise, summariseCapsule, type Capsule, type CapsuleItem, type CapsuleSummary, type Reflection, type ReflectionSummary } from '../../../src/lib/keepsakes/model.js'
import { r2, R2_BUCKET, r2Key } from './r2.js'
import { deleteKey, readJsonAt, writeJsonAt } from './store.js'

/**
 * Reflections and time capsules, one object each, with an index beside them for
 * the library. The index is a cache: a listing checks it against the objects
 * that exist, so two saves landing together can never lose a piece of writing.
 */
type Kind = 'reflections' | 'capsules'
type Summary = { id: string; updatedAt: string }

export const isId = (v: unknown): v is string => typeof v === 'string' && /^[a-z0-9-]{8,64}$/i.test(v)

const dir = (u: string, kind: Kind) => ['personal', u.toLowerCase(), kind]
const itemKey = (u: string, kind: Kind, id: string) => [...dir(u, kind), 'items', `${id}.json`]
const indexKey = (u: string, kind: Kind) => [...dir(u, kind), 'index.json']
export const mediaKey = (u: string, capsuleId: string, mediaId: string) => [...dir(u, 'capsules'), 'media', capsuleId, mediaId]

async function idsOf(u: string, kind: Kind): Promise<Set<string>> {
  const prefix = r2Key(...dir(u, kind), 'items', '')
  const ids = new Set<string>()
  let token: string | undefined
  do {
    const res = await r2.send(new ListObjectsV2Command({ Bucket: R2_BUCKET, Prefix: prefix, ContinuationToken: token }))
    for (const o of res.Contents ?? []) if (o.Key?.endsWith('.json')) ids.add(o.Key.slice(prefix.length, -5))
    token = res.IsTruncated ? res.NextContinuationToken : undefined
  } while (token)
  return ids
}

async function list<T extends { id: string }, S extends Summary>(u: string, kind: Kind, sum: (t: T) => S): Promise<S[]> {
  const [ids, index] = await Promise.all([idsOf(u, kind), readJsonAt<S[]>(indexKey(u, kind), () => [])])
  const kept = index.filter((e) => ids.has(e.id))
  const known = new Set(kept.map((e) => e.id))
  const found = await Promise.all([...ids].filter((id) => !known.has(id)).map((id) => readJsonAt<T | null>(itemKey(u, kind, id), () => null)))
  const out = [...kept, ...found.filter((t): t is Awaited<T> & T => !!t).map(sum)].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  if (out.length !== index.length || found.length) await writeJsonAt(indexKey(u, kind), out).catch(() => {})
  return out
}

async function save<T extends { id: string }, S extends Summary>(u: string, kind: Kind, value: T, sum: (t: T) => S): Promise<void> {
  await writeJsonAt(itemKey(u, kind, value.id), value)
  const index = await readJsonAt<S[]>(indexKey(u, kind), () => [])
  await writeJsonAt(indexKey(u, kind), [sum(value), ...index.filter((e) => e.id !== value.id)])
}

async function remove(u: string, kind: Kind, id: string): Promise<void> {
  await deleteKey(itemKey(u, kind, id))
  const index = await readJsonAt<Summary[]>(indexKey(u, kind), () => [])
  await writeJsonAt(indexKey(u, kind), index.filter((e) => e.id !== id))
}

export const listReflections = (u: string) => list<Reflection, ReflectionSummary>(u, 'reflections', summarise)
export const readReflection = (u: string, id: string) => readJsonAt<Reflection | null>(itemKey(u, 'reflections', id), () => null)
export const saveReflection = (u: string, r: Reflection) => save(u, 'reflections', r, summarise)
export const removeReflection = (u: string, id: string) => remove(u, 'reflections', id)

export const listCapsules = (u: string) => list<Capsule, CapsuleSummary>(u, 'capsules', summariseCapsule)
export const readCapsule = (u: string, id: string) => readJsonAt<Capsule | null>(itemKey(u, 'capsules', id), () => null)
export const saveCapsule = (u: string, c: Capsule) => save(u, 'capsules', c, summariseCapsule)

export async function dropMedia(u: string, capsuleId: string, items: CapsuleItem[]): Promise<void> {
  await Promise.all(items.map((i) => ('mediaId' in i ? deleteKey(mediaKey(u, capsuleId, i.mediaId)).catch(() => {}) : null)))
}

export async function removeCapsule(u: string, c: Capsule): Promise<void> {
  await remove(u, 'capsules', c.id)
  await dropMedia(u, c.id, c.items)
}
