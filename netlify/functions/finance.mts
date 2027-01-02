import type { Config } from '@netlify/functions'
import {
  MAX_CENTS,
  cleanCompany,
  cleanCompanyName,
  cleanExpense,
  cleanIncome,
  cleanSubscription,
  sameName,
  type CategoryId,
  type Company,
  type CompanyKind,
  type Expense,
  type FinanceBook,
  type Income,
  type SourceId,
  type Subscription,
} from '../../src/lib/finance/model.js'
import { requireSession } from './_shared/auth.js'
import { changeBook, companyLogoKey, readBook } from './_shared/finance.js'
import { deleteKey, getBlob, newId, nowIso, putBlob } from './_shared/store.js'

const LOGO_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp'])
/** The browser shrinks a logo before sending it; this only stops a bad client. */
const MAX_LOGO_BYTES = 512 * 1024

/** Something the sender can put right, as opposed to a fault here. */
class Refused extends Error {
  status: number
  constructor(message: string, status = 400) {
    super(message)
    this.status = status
  }
}

const need = <T,>(r: { value: T } | { error: string }): T => {
  if ('error' in r) throw new Refused(r.error)
  return r.value
}

const find = <T extends { id: string }>(list: T[], id: string | undefined): T => {
  const hit = list.find((x) => x.id === id)
  if (!hit) throw new Refused('That entry no longer exists.', 404)
  return hit
}

/**
 * The company a record names: by id, by name, or a new one made on the spot.
 * A new one joins the part of the archive the record itself belongs to.
 */
function companyFor(book: FinanceBook, body: Record<string, unknown>, kind: CompanyKind, category: CategoryId | SourceId): string | null {
  if (typeof body.companyId === 'string' && body.companyId) return find(book.companies, body.companyId).id
  const name = cleanCompanyName(body.companyName)
  if (!name) return null
  const known = book.companies.find((c) => sameName(c.name, name))
  if (known) return known.id
  const made: Company = { id: newId(), name, kind, category, createdAt: nowIso() }
  book.companies.push(made)
  return made.id
}

/**
 * The finance book. Every change answers with the whole book, so each open
 * page shows the same figures.
 *   GET    /api/finance
 *   PUT    /api/finance/settings              { budget }
 *   POST   /api/finance/:kind                 kind: companies, expenses, subscriptions, income
 *   PUT    /api/finance/:kind/:id
 *   DELETE /api/finance/:kind/:id
 *   GET    /api/finance/logos/:id             a company's logo
 *   PUT    /api/finance/logos/:id             raw image bytes
 *   DELETE /api/finance/logos/:id
 */
export default async (req: Request, context: { params: { kind?: string; id?: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const { kind, id } = context.params
  const { method } = req

  const change = async (fn: (book: FinanceBook) => void, status = 200) => {
    const book = await changeBook(u, (b) => {
      fn(b)
      return b
    })
    return Response.json(book, { status, headers: { 'Cache-Control': 'no-store' } })
  }

  try {
    if (!kind) {
      if (method !== 'GET') throw new Refused('Not supported.', 405)
      return Response.json(await readBook(u), { headers: { 'Cache-Control': 'no-store' } })
    }
    if (kind === 'logos') return await logos(req, u, id ?? '', change)

    const body = method === 'DELETE' ? {} : ((await req.json().catch(() => null)) as Record<string, unknown> | null)
    if (!body || typeof body !== 'object') throw new Refused('That did not arrive whole, so it was not saved.')

    if (kind === 'settings' && method === 'PUT') {
      const { budget } = body
      if (budget !== null && !(Number.isInteger(budget) && (budget as number) > 0 && (budget as number) <= MAX_CENTS)) throw new Refused('Enter a budget above zero.')
      return await change((b) => void (b.settings = { ...b.settings, budget: budget as number | null }))
    }

    const adding = method === 'POST' && !id
    if (!adding && !(id && (method === 'PUT' || method === 'DELETE'))) throw new Refused('Not supported.', 405)

    if (kind === 'companies') {
      if (method === 'DELETE') {
        const res = await change((b) => {
          const gone = find(b.companies, id)
          b.companies = b.companies.filter((c) => c !== gone)
          // What was spent or earned there stays, with the name kept in words.
          for (const e of b.expenses) if (e.companyId === id) Object.assign(e, { companyId: null, note: e.note || gone.name })
          for (const s of b.subscriptions) if (s.companyId === id) Object.assign(s, { companyId: null, name: s.name || gone.name })
          for (const i of b.income) if (i.companyId === id) Object.assign(i, { companyId: null, note: i.note || gone.name })
        })
        await deleteKey(companyLogoKey(u, id!)).catch(() => {})
        return res
      }
      const next = need(cleanCompany(body))
      return await change((b) => {
        if (b.companies.some((c) => c.id !== id && sameName(c.name, next.name))) throw new Refused(`${next.name} is already in your archive.`, 409)
        if (adding) b.companies.push({ id: newId(), ...next, createdAt: nowIso() })
        else Object.assign(find(b.companies, id), next)
      }, adding ? 201 : 200)
    }

    if (kind === 'expenses') {
      if (method === 'DELETE') return await change((b) => void b.expenses.splice(b.expenses.indexOf(find(b.expenses, id)), 1))
      const next = need(cleanExpense(body))
      return await change((b) => {
        const row = adding ? null : find(b.expenses, id)
        const companyId = companyFor(b, body, 'expense', next.category)
        if (!companyId && !next.note) throw new Refused('Say where it was spent, or add a note.')
        if (row) Object.assign(row, next, { companyId })
        else b.expenses.push({ id: newId(), ...next, companyId, createdAt: nowIso() } satisfies Expense)
      }, adding ? 201 : 200)
    }

    if (kind === 'subscriptions') {
      if (method === 'DELETE') return await change((b) => void b.subscriptions.splice(b.subscriptions.indexOf(find(b.subscriptions, id)), 1))
      return await change((b) => {
        const row = adding ? undefined : find(b.subscriptions, id)
        const next = need(cleanSubscription(body, row))
        const companyId = companyFor(b, body, 'subscription', next.category)
        if (!companyId && !next.name) throw new Refused('Say who it is paid to.')
        if (row) Object.assign(row, next, { companyId })
        else b.subscriptions.push({ id: newId(), ...next, companyId, createdAt: nowIso() } satisfies Subscription)
      }, adding ? 201 : 200)
    }

    if (kind === 'income') {
      if (method === 'DELETE') return await change((b) => void b.income.splice(b.income.indexOf(find(b.income, id)), 1))
      return await change((b) => {
        const row = adding ? undefined : find(b.income, id)
        const next = need(cleanIncome(body, row))
        const companyId = companyFor(b, body, 'income', next.source)
        if (row) Object.assign(row, next, { companyId })
        else b.income.push({ id: newId(), ...next, companyId, createdAt: nowIso() } satisfies Income)
      }, adding ? 201 : 200)
    }

    throw new Refused('Not found.', 404)
  } catch (err) {
    if (err instanceof Refused) return Response.json({ error: err.message }, { status: err.status })
    throw err
  }
}

async function logos(req: Request, u: string, id: string, change: (fn: (b: FinanceBook) => void) => Promise<Response>): Promise<Response> {
  if (!/^[a-z0-9-]{8,64}$/i.test(id)) throw new Refused('Not found.', 404)

  if (req.method === 'GET') {
    const logo = await getBlob(companyLogoKey(u, id))
    if (!logo) return new Response('Not found', { status: 404 })
    // The URL carries the upload time, so a cached copy is never stale.
    return new Response(logo.bytes as unknown as string, {
      headers: { 'Content-Type': logo.contentType, 'Cache-Control': 'private, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' },
    })
  }

  if (req.method === 'DELETE') {
    const res = await change((b) => void delete find(b.companies, id).logoAt)
    await deleteKey(companyLogoKey(u, id)).catch(() => {})
    return res
  }

  if (req.method !== 'PUT') throw new Refused('Not supported.', 405)
  const type = req.headers.get('content-type')?.split(';')[0]?.trim() ?? ''
  if (!LOGO_TYPES.has(type)) throw new Refused('Use a PNG, JPEG or WebP image.')
  const bytes = new Uint8Array(await req.arrayBuffer())
  if (!bytes.byteLength) throw new Refused('The image was empty.')
  if (bytes.byteLength > MAX_LOGO_BYTES) throw new Refused('The logo must be 512 KB or smaller.', 413)
  find((await readBook(u)).companies, id)
  await putBlob(companyLogoKey(u, id), bytes, type)
  return change((b) => void (find(b.companies, id).logoAt = nowIso()))
}

export const config: Config = { path: ['/api/finance', '/api/finance/:kind', '/api/finance/:kind/:id'] }
