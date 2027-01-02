import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { useAuth } from '../auth-context'
import { useTabVisible } from '../tabs-context'
import { paceFor, type Conditions, type DataSheet, type DrillKind, type GoingId, type LoadId, type NavBook, type NavSettings, type PaceAnswer, type SlopeId } from './model'

/**
 * One copy of the navigation book for every open tab, so a pace run recorded on
 * the pacing page changes the paces column on a data sheet in another tab. It
 * belongs to one account and is dropped the moment a different one is signed in.
 */
type State = { owner: string | null; book: NavBook | null; error: string | null }
let state: State = { owner: null, book: null, error: null }
const listeners = new Set<() => void>()
const set = (next: Partial<State>) => {
  state = { ...state, ...next }
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}

/** Counts requests, so an answer that was overtaken by a later one is ignored. */
let turn = 0

async function call(path: string, method = 'GET', body?: unknown): Promise<NavBook> {
  const mine = ++turn
  const owner = state.owner
  const res = await fetch(`/api/navigation${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(err?.error ?? `That did not go through (${res.status}). Try again.`)
  }
  const book = (await res.json()) as NavBook
  if (owner === state.owner) {
    if (mine === turn) set({ book, error: null })
    // Two answers crossed on the way back; ask once more for how things stand.
    else if (method !== 'GET') void refresh()
  }
  return book
}

const refresh = () => call('').then(() => {}, (e: Error) => set({ error: e.message }))

export type PaceBody = { date: string; distanceM: number; paces: number; going: GoingId; slope: SlopeId; load: LoadId; night: boolean; note: string }
export type SheetBody = Omit<DataSheet, 'id' | 'createdAt' | 'updatedAt'>

export const nav = {
  refresh,
  saveSettings: (settings: Partial<NavSettings>) => call('/settings', 'PUT', settings),
  savePace: (id: string | null, body: PaceBody) => (id ? call(`/paces/${id}`, 'PUT', body) : call('/paces', 'POST', body)),
  saveSheet: (id: string | null, body: SheetBody) => (id ? call(`/sheets/${id}`, 'PUT', body) : call('/sheets', 'POST', body)),
  remove: (kind: 'paces' | 'sheets', id: string) => call(`/${kind}/${id}`, 'DELETE'),
  /** Writing an answer must never interrupt a drill, so a failure here is quiet. */
  logDrill: (kind: DrillKind, correct: boolean, error: number) => void call('/drills', 'POST', { kind, correct, error }).catch(() => {}),
}

/** The book, and your pace for a set of conditions. Re-read each time the page comes to the front. */
export function useNavigation() {
  const { user } = useAuth()
  const owner = user?.username ?? null
  const visible = useTabVisible()
  const snap = useSyncExternalStore(subscribe, () => state)

  useEffect(() => {
    if (!visible || !owner) return
    if (state.owner !== owner) set({ owner, book: null, error: null })
    void refresh()
  }, [visible, owner])

  const book = snap.owner === owner ? snap.book : null
  const pace = useMemo(() => (c: Conditions): PaceAnswer | null => (book ? paceFor(book, c) : null), [book])
  return { book, settings: book?.settings ?? null, pace, error: snap.error }
}
