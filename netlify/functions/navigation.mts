import type { Config } from '@netlify/functions'
import {
  MAX_DRILLS,
  cleanDrill,
  cleanPaceRun,
  cleanSettings,
  cleanSheet,
  type DataSheet,
  type DrillEntry,
  type NavBook,
  type PaceRun,
} from '../../src/lib/navigation/model.js'
import { requireSession } from './_shared/auth.js'
import { changeBook, readBook } from './_shared/navbook.js'
import { newId, nowIso } from './_shared/store.js'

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
 * The navigation book. Every change answers with the whole book, so each open
 * page shows the same figures.
 *   GET    /api/navigation
 *   PUT    /api/navigation/settings          { unit, gmaMils, compassErrorMils, … }
 *   POST   /api/navigation/:kind             kind: paces, sheets, drills
 *   PUT    /api/navigation/:kind/:id
 *   DELETE /api/navigation/:kind/:id
 */
export default async (req: Request, context: { params: { kind?: string; id?: string } }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const { kind, id } = context.params
  const { method } = req

  const change = async (fn: (book: NavBook) => void, status = 200) => {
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

    const body = method === 'DELETE' ? {} : ((await req.json().catch(() => null)) as Record<string, unknown> | null)
    if (!body || typeof body !== 'object') throw new Refused('That did not arrive whole, so it was not saved.')

    if (kind === 'settings') {
      if (method !== 'PUT') throw new Refused('Not supported.', 405)
      return await change((b) => void (b.settings = need(cleanSettings(body, b.settings))))
    }

    const adding = method === 'POST' && !id
    if (!adding && !(id && (method === 'PUT' || method === 'DELETE'))) throw new Refused('Not supported.', 405)

    if (kind === 'paces') {
      if (method === 'DELETE') return await change((b) => void b.paces.splice(b.paces.indexOf(find(b.paces, id)), 1))
      const next = need(cleanPaceRun(body))
      return await change((b) => {
        if (adding) b.paces.push({ id: newId(), ...next, createdAt: nowIso() } satisfies PaceRun)
        else Object.assign(find(b.paces, id), next)
      }, adding ? 201 : 200)
    }

    if (kind === 'sheets') {
      if (method === 'DELETE') return await change((b) => void b.sheets.splice(b.sheets.indexOf(find(b.sheets, id)), 1))
      const next = need(cleanSheet(body))
      return await change((b) => {
        if (adding) b.sheets.push({ id: newId(), ...next, createdAt: nowIso(), updatedAt: nowIso() } satisfies DataSheet)
        else Object.assign(find(b.sheets, id), next, { updatedAt: nowIso() })
      }, adding ? 201 : 200)
    }

    if (kind === 'drills') {
      // An answer is written once and never edited: a record you can correct is not a record.
      if (!adding) throw new Refused('Not supported.', 405)
      const next = need(cleanDrill(body))
      return await change((b) => {
        b.drills.push({ id: newId(), ...next, at: nowIso() } satisfies DrillEntry)
        if (b.drills.length > MAX_DRILLS) b.drills = b.drills.slice(-MAX_DRILLS)
      }, 201)
    }

    throw new Refused('Not found.', 404)
  } catch (err) {
    if (err instanceof Refused) return Response.json({ error: err.message }, { status: err.status })
    // Anything else is a fault here, including missing configuration, which the
    // platform reports as a 503 naming what is unset. Swallowing it would lose that.
    throw err
  }
}

export const config: Config = { path: ['/api/navigation', '/api/navigation/:kind', '/api/navigation/:kind/:id'] }
