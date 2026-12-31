import type { Capsule, CapsuleSummary, CapsuleView, Outcome, Reflection, ReflectionSummary } from './model'

async function send<T>(url: string, method = 'GET', body?: unknown, extra?: RequestInit): Promise<T> {
  const raw = body instanceof Blob
  const res = await fetch(url, {
    method,
    headers: raw ? { 'Content-Type': body.type } : body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: raw ? body : body === undefined ? undefined : JSON.stringify(body),
    ...extra,
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(err?.error ?? `Request failed (${res.status})`)
  }
  return (await res.json()) as T
}

export type ReflectionBody = Pick<Reflection, 'title' | 'paras' | 'sheet'>

export const reflections = {
  list: () => send<ReflectionSummary[]>('/api/reflections'),
  get: (id: string) => send<Reflection>(`/api/reflections/${id}`),
  create: (body: Partial<ReflectionBody> = {}) => send<Reflection>('/api/reflections', 'POST', body),
  save: (id: string, body: ReflectionBody) => send<Reflection>(`/api/reflections/${id}`, 'PUT', body),
  remove: (id: string) => send<{ ok: true }>(`/api/reflections/${id}`, 'DELETE'),
}

export type NewItem =
  | { type: 'letter'; title: string; text: string }
  | { type: 'prediction'; question: string; answer: string }
  | { type: 'reflection'; reflectionId: string }

const at = (id: string) => `/api/capsules/${id}`

export const capsules = {
  list: () => send<CapsuleSummary[]>('/api/capsules'),
  get: (id: string) => send<CapsuleView>(at(id)),
  create: (body: { name?: string } = {}) => send<CapsuleView>('/api/capsules', 'POST', body),
  update: (id: string, body: Partial<Pick<Capsule, 'name' | 'design' | 'unlockAt' | 'strict'>>) => send<CapsuleView>(at(id), 'PATCH', body),
  remove: (id: string) => send<{ ok: true }>(at(id), 'DELETE'),
  seal: (id: string) => send<CapsuleView>(`${at(id)}/seal`, 'POST', {}),
  open: (id: string, early = false) => send<CapsuleView>(`${at(id)}/open`, 'POST', { early }),
  add: (id: string, item: NewItem) => send<CapsuleView>(`${at(id)}/items`, 'POST', item),
  addMedia: (id: string, blob: Blob, caption = '', seconds = 0) =>
    send<CapsuleView>(`${at(id)}/media?caption=${encodeURIComponent(caption)}&seconds=${Math.round(seconds)}`, 'POST', blob),
  editItem: (id: string, itemId: string, body: { title?: string; text?: string; caption?: string; outcome?: Outcome | null }) =>
    send<CapsuleView>(`${at(id)}/items/${itemId}`, 'PATCH', body),
  removeItem: (id: string, itemId: string) => send<CapsuleView>(`${at(id)}/items/${itemId}`, 'DELETE'),
  mediaUrl: (id: string, mediaId: string) => `${at(id)}/media/${mediaId}`,
}
