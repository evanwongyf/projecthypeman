import { useEffect, useMemo, useState } from 'react'
import { Modal } from '../Modal'
import { formatStamp } from '../../lib/format'
import type { ProjectEntry } from '../../lib/worksheet'
import { SearchField } from '../SearchField'

/** Pick finished worksheets from the Worksheet Studio library to copy into the open folder. */
export function ImportModal({ folderName, onImport, onClose }: { folderName: string; onImport: (ids: string[]) => Promise<void>; onClose: () => void }) {
  const [projects, setProjects] = useState<ProjectEntry[] | null>(null)
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [q, setQ] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/worksheet-projects', { credentials: 'same-origin', cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : []))
      .then((list: ProjectEntry[]) => setProjects(list.filter((p) => p.status === 'done')))
      .catch(() => setProjects([]))
  }, [])

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    return (projects ?? []).filter((p) => words.every((w) => `${p.projectName} ${p.title} ${p.level ?? ''}`.toLowerCase().includes(w)))
  }, [projects, q])

  async function go() {
    setBusy(true)
    setError(null)
    try {
      await onImport([...picked])
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not import.')
      setBusy(false)
    }
  }

  return (
    <Modal
      wide
      eyebrow={`Import into ${folderName}`}
      title="Worksheets from the Library"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={go} disabled={busy || picked.size === 0}>
            {busy ? 'Importing…' : `Import ${picked.size || ''}`.trim()}
          </button>
        </>
      }
    >
      <div className="space-y-3">
        <SearchField className="field" value={q} onChange={setQ} placeholder="Search worksheets…" autoFocus />
        {!projects ? (
          <p className="label">loading library…</p>
        ) : shown.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--ink-faint)' }}>
            {projects.length ? 'No worksheets match.' : 'No finished worksheets yet. Make one in Worksheet Studio.'}
          </p>
        ) : (
          <ul className="max-h-[50vh] space-y-1 overflow-y-auto">
            {shown.map((p) => {
              const on = picked.has(p.id)
              return (
                <li key={p.id}>
                  <label className={`drive-pick${on ? ' on' : ''}`}>
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() =>
                        setPicked((s) => {
                          const n = new Set(s)
                          if (n.has(p.id)) n.delete(p.id)
                          else n.add(p.id)
                          return n
                        })
                      }
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{p.projectName}</span>
                      <span className="block truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                        {[p.level, p.title, p.questions ? `${p.questions} Qs` : '', formatStamp(p.createdAt ?? p.updatedAt)].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                  </label>
                </li>
              )
            })}
          </ul>
        )}
        <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
          Each worksheet is copied as it is now, answer key included; later changes in the Studio don't change the copy.
        </p>
        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      </div>
    </Modal>
  )
}
