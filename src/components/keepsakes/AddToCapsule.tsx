import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { capsules } from '../../lib/keepsakes/api'
import type { CapsuleSummary } from '../../lib/keepsakes/model'
import { Modal } from '../Modal'
import { IconPlus } from '../Icons'
import { CapsuleGlyph } from './CapsuleGlyph'

/** Puts a reflection into a capsule that is still open, or a new one. */
export function AddToCapsule({ reflectionId, title, onClose }: { reflectionId: string; title: string; onClose: () => void }) {
  const [list, setList] = useState<CapsuleSummary[] | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [added, setAdded] = useState<{ id: string; name: string } | null>(null)

  useEffect(() => {
    capsules.list().then((l) => setList(l.filter((c) => c.status === 'draft')), (e: Error) => setError(e.message))
  }, [])

  async function add(to: CapsuleSummary | null) {
    setBusy(true)
    setError(null)
    try {
      const c = to ?? (await capsules.create({ name: title ? `${title}, sealed` : undefined }))
      await capsules.add(c.id, { type: 'reflection', reflectionId })
      setAdded({ id: c.id, name: c.name })
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title="Add to a time capsule" onClose={onClose}>
      {error && (
        <p className="mb-3 text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
          {error}
        </p>
      )}
      {added ? (
        <div className="text-center">
          <p className="text-sm">
            In <strong>{added.name}</strong>. Edits you make before the capsule is sealed go in too.
          </p>
          <Link to={`/personal/time-capsule/${added.id}`} className="btn btn-primary mt-4">
            Go to the capsule
          </Link>
        </div>
      ) : (
        <div className="grid gap-2">
          {!list && !error && <p className="label">loading…</p>}
          {list?.map((c) => (
            <button key={c.id} type="button" className="pick !flex items-center gap-3" disabled={busy} onClick={() => add(c)}>
              <CapsuleGlyph design={c.design} className="h-10 w-7 shrink-0" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{c.name}</span>
                <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>
                  {Object.values(c.manifest).reduce((a, b) => a + b, 0)} inside, not sealed
                </span>
              </span>
            </button>
          ))}
          {list && (
            <button type="button" className="btn" disabled={busy} onClick={() => add(null)}>
              <IconPlus />
              Start a new capsule with it
            </button>
          )}
        </div>
      )}
    </Modal>
  )
}
