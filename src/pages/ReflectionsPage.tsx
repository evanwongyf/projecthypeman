import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconPlus, IconTrash } from '../components/Icons'
import { ConfirmModal } from '../components/ConfirmModal'
import { PageHeader } from '../components/PageHeader'
import { Fit, PaperRoll } from '../components/keepsakes/Paper'
import { reflections } from '../lib/keepsakes/api'
import type { ReflectionSummary } from '../lib/keepsakes/model'
import { useTabVisible } from '../lib/tabs-context'

const LAST_SHEET = 'hypeman.reflection.sheet'

/** Personal → Reflections: everything typed so far. */
export function ReflectionsPage() {
  const navigate = useNavigate()
  const visible = useTabVisible()
  const [list, setList] = useState<ReflectionSummary[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const [removing, setRemoving] = useState<ReflectionSummary | null>(null)

  const load = useCallback(() => {
    reflections.list().then(setList, (e: Error) => setError(e.message))
  }, [])
  useEffect(() => {
    if (visible) load()
  }, [visible, load])

  async function create() {
    setBusy(true)
    setError(null)
    try {
      let sheet
      try {
        sheet = JSON.parse(localStorage.getItem(LAST_SHEET) ?? 'null') ?? undefined
      } catch {
        /* start from the defaults */
      }
      const r = await reflections.create({ sheet })
      navigate(`/personal/reflections/${r.id}`)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (list ?? []).filter((r) => !q || `${r.title} ${r.excerpt}`.toLowerCase().includes(q))
  }, [list, query])

  return (
    <>
      <PageHeader
        eyebrow="Personal"
        title="Reflections"
        actions={
          <button type="button" className="btn btn-primary" onClick={create} disabled={busy}>
            <IconPlus />
            New reflection
          </button>
        }
      />
      <div className="px-5 py-6 sm:px-8">
        {error && (
          <p className="mb-4 text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
        {!list && !error && <p className="label">loading…</p>}
        {list && list.length > 3 && <input type="search" className="field mb-6 max-w-sm" placeholder="Search titles and opening lines" aria-label="Search reflections" value={query} onChange={(e) => setQuery(e.target.value)} />}
        {list?.length === 0 && (
          <div className="panel mx-auto mt-6 max-w-md p-8 text-center">
            <h2 className="text-lg font-semibold">A fresh sheet is waiting</h2>
            <p className="mt-2 text-sm" style={{ color: 'var(--ink-soft)' }}>
              Choose a typeface, paper and ribbon, then type. Finished pages can go into a time capsule.
            </p>
            <button type="button" className="btn btn-primary mt-5" onClick={create} disabled={busy}>
              Start typing
            </button>
          </div>
        )}
        {list && list.length > 0 && !shown.length && <p className="text-sm">Nothing matches “{query}”.</p>}
        <div className="grid gap-x-7 gap-y-9 [grid-template-columns:repeat(auto-fill,minmax(210px,1fr))]">
          {shown.map((r) => (
            <article key={r.id} className="group relative">
              <Link to={`/personal/reflections/${r.id}`} className="tw-card">
                <div className="tw-thumb">
                  <Fit>
                    <PaperRoll plain sheet={{ ...r.sheet, size: Math.max(26, r.sheet.size * 1.45) }} paras={r.excerpt.split('\n').map((t) => ({ runs: t ? [{ t }] : [] }))} />
                  </Fit>
                </div>
                <h2 className="mt-3 truncate font-medium">{r.title || 'Untitled'}</h2>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-faint)' }}>
                  {new Date(r.updatedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })} · {r.words} {r.words === 1 ? 'word' : 'words'}
                </p>
              </Link>
              <button type="button" className="tw-tool absolute right-0 bottom-0" aria-label={`Delete ${r.title || 'untitled reflection'}`} title="Delete" onClick={() => setRemoving(r)}>
                <IconTrash />
              </button>
            </article>
          ))}
        </div>
      </div>
      {removing && (
        <ConfirmModal
          title={`Delete “${removing.title || 'Untitled'}”?`}
          body="It will be gone from your library. Copies already inside a time capsule stay there."
          confirmLabel="Delete"
          onConfirm={async () => {
            await reflections.remove(removing.id)
            setList((l) => l?.filter((x) => x.id !== removing.id) ?? null)
          }}
          onClose={() => setRemoving(null)}
        />
      )}
    </>
  )
}
