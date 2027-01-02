import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { useAuth } from '../auth-context'
import { useTabVisible } from '../tabs-context'
import { useNow } from '../useNow'
import type { CategoryId, CompanyKind, CycleId, FinanceBook, SourceId } from './model'
import { dayFrom, incomeLedger, ledger } from './stats'

/**
 * One copy of the finance book for every open tab, so adding an expense on one
 * page moves the charts on another. It belongs to one account and is dropped
 * the moment a different one is signed in.
 */
type State = { owner: string | null; book: FinanceBook | null; error: string | null }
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

async function call(path: string, method = 'GET', body?: unknown): Promise<FinanceBook> {
  const raw = body instanceof Blob
  const mine = ++turn
  const owner = state.owner
  const res = await fetch(`/api/finance${path}`, {
    method,
    headers: raw ? { 'Content-Type': body.type } : body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: raw ? body : body === undefined ? undefined : JSON.stringify(body),
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(err?.error ?? `That did not go through (${res.status}). Try again.`)
  }
  const book = (await res.json()) as FinanceBook
  if (owner === state.owner) {
    if (mine === turn) set({ book, error: null })
    // Two answers crossed on the way back; ask once more for how things stand.
    else if (method !== 'GET') void refresh()
  }
  return book
}

const refresh = () => call('').then(() => {}, (e: Error) => set({ error: e.message }))

type Where = { companyId?: string; companyName?: string }
export type ExpenseBody = Where & { date: string; amount: number; category: CategoryId; note: string }
export type SubscriptionBody = Where & { name: string; category: CategoryId; cycle: CycleId; startsOn: string; endsOn: string | null; amount: number; priceFrom?: string }
export type IncomeBody = Where & { source: SourceId; note: string; cycle: CycleId | null; startsOn: string; endsOn: string | null; amount: number; priceFrom?: string }

const save = (kind: string) => (id: string | null, body: unknown) => (id ? call(`/${kind}/${id}`, 'PUT', body) : call(`/${kind}`, 'POST', body))
export const finance = {
  refresh,
  saveExpense: save('expenses') as (id: string | null, body: ExpenseBody) => Promise<FinanceBook>,
  saveSubscription: save('subscriptions') as (id: string | null, body: SubscriptionBody) => Promise<FinanceBook>,
  saveIncome: save('income') as (id: string | null, body: IncomeBody) => Promise<FinanceBook>,
  saveCompany: save('companies') as (id: string | null, body: { name: string; kind: CompanyKind; category: CategoryId | SourceId }) => Promise<FinanceBook>,
  remove: (kind: 'expenses' | 'subscriptions' | 'income' | 'companies', id: string) => call(`/${kind}/${id}`, 'DELETE'),
  setBudget: (budget: number | null) => call('/settings', 'PUT', { budget }),
  saveLogo: (companyId: string, image: Blob) => call(`/logos/${companyId}`, 'PUT', image),
  removeLogo: (companyId: string) => call(`/logos/${companyId}`, 'DELETE'),
  logoUrl: (companyId: string, logoAt: string) => `/api/finance/logos/${companyId}?v=${encodeURIComponent(logoAt)}`,
}

/** The book, today's date, and all that has gone out (`charges`) and come in (`income`) so far. Re-read each time the page comes to the front. */
export function useFinance() {
  const { user } = useAuth()
  const owner = user?.username ?? null
  const visible = useTabVisible()
  const snap = useSyncExternalStore(subscribe, () => state)
  const today = dayFrom(useNow())

  useEffect(() => {
    if (!visible || !owner) return
    if (state.owner !== owner) set({ owner, book: null, error: null })
    void refresh()
  }, [visible, owner])

  const book = snap.owner === owner ? snap.book : null
  const charges = useMemo(() => (book ? ledger(book, today) : []), [book, today])
  const income = useMemo(() => (book ? incomeLedger(book, today) : []), [book, today])
  return { book, charges, income, today, error: snap.error }
}

const MAX_SIDE = 320
const MAX_BYTES = 500 * 1024

/** Any picture the browser can draw, SVG included, as a small image that keeps its transparency. */
export async function shrinkLogo(file: Blob): Promise<Blob> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode().catch(() => {
      throw new Error('That file is not a picture this browser can open. Try a PNG or JPEG.')
    })
    // An SVG without a size of its own reports none; draw it at the full size.
    const w = img.naturalWidth || MAX_SIDE
    const h = img.naturalHeight || MAX_SIDE
    const svg = file.type === 'image/svg+xml'
    const k = svg ? MAX_SIDE / Math.max(w, h) : Math.min(1, MAX_SIDE / Math.max(w, h))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(w * k))
    canvas.height = Math.max(1, Math.round(h * k))
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
    const as = (type: string, q?: number) => new Promise<Blob | null>((ok) => canvas.toBlob(ok, type, q))
    const png = await as('image/png')
    if (png && png.size <= MAX_BYTES) return png
    const webp = await as('image/webp', 0.9)
    if (webp && webp.type === 'image/webp' && webp.size <= MAX_BYTES) return webp
    throw new Error('That picture is too detailed to keep. Try a simpler logo.')
  } finally {
    URL.revokeObjectURL(url)
  }
}
