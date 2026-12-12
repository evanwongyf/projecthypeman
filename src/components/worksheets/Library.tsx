import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ConfirmModal } from '../ConfirmModal'
import { IconTrash } from '../Icons'
import { Select } from '../Select'
import { formatStamp } from '../../lib/format'
import { LEVELS, type ProjectEntry } from '../../lib/worksheet'
import { ProjectPanel } from './ProjectPanel'
import { SearchField } from '../SearchField'
import { worksheetCode } from '../../lib/codes'

type Sort = 'new' | 'old' | 'name'
const SORTS: { value: Sort; label: string }[] = [
  { value: 'new', label: 'Newest first' },
  { value: 'old', label: 'Oldest first' },
  { value: 'name', label: 'Name A–Z' },
]
/** Only maths so far; the filter is ready for more. */
const SUBJECTS = ['Maths']

const when = (p: ProjectEntry) => Date.parse(p.createdAt ?? p.updatedAt) || 0

/**
 * Every saved worksheet project: filter by level and subject, search, sort by
 * date or name. Opening a project expands it in place, with the preview,
 * print buttons and copilot; its address is /worksheets/library/:id.
 */
export function Library({ projects, loaded, openId, reload }: { projects: ProjectEntry[]; loaded: boolean; openId: string | null; reload: () => void }) {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [level, setLevel] = useState<string>('all')
  const [subject, setSubject] = useState<string>('all')
  const [sort, setSort] = useState<Sort>('new')
  const [deleting, setDeleting] = useState<ProjectEntry | null>(null)

  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean)
    const list = projects.filter((p) => {
      if (level !== 'all' && p.level !== level) return false
      if (subject !== 'all' && (p.subject ?? 'Maths') !== subject) return false
      const hay = `${p.projectName} ${p.title} ${p.subtitle ?? ''} ${p.level ?? ''} ${worksheetCode(p.id)}`.toLowerCase()
      return words.every((w) => hay.includes(w))
    })
    return list.sort((a, b) => (sort === 'name' ? a.projectName.localeCompare(b.projectName) : sort === 'old' ? when(a) - when(b) : when(b) - when(a)))
  }, [projects, q, level, subject, sort])

  // The open project stays visible even if a filter would hide it.
  const open = openId ? projects.find((p) => p.id === openId) : undefined
  const list = open && !shown.includes(open) ? [open, ...shown] : shown

  const counts = useMemo(() => {
    const m = new Map<string, number>()
    for (const p of projects) if (p.level) m.set(p.level, (m.get(p.level) ?? 0) + 1)
    return m
  }, [projects])

  return (
    <div className="space-y-4 p-5 sm:p-8">
      <div className="panel space-y-3 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="lib-search">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4.5 4.5" />
            </svg>
            <SearchField className="field" value={q} onChange={setQ} placeholder="Search projects, titles, subtitles…" aria-label="Search worksheet projects" />
          </label>
          <div className="ml-auto flex items-center gap-2">
            <span className="label">sort</span>
            <Select fit ariaLabel="Sort" value={sort} onChange={(v) => setSort(v as Sort)} options={SORTS} />
          </div>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div>
            <p className="label mb-1.5">level</p>
            <div className="seg">
              <button type="button" className={level === 'all' ? 'on' : ''} onClick={() => setLevel('all')}>
                All
              </button>
              {LEVELS.map((l) => (
                <button key={l} type="button" className={level === l ? 'on' : ''} onClick={() => setLevel(l)} title={`${counts.get(l) ?? 0} projects`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="label mb-1.5">subject</p>
            <div className="seg">
              <button type="button" className={subject === 'all' ? 'on' : ''} onClick={() => setSubject('all')}>
                All
              </button>
              {SUBJECTS.map((s) => (
                <button key={s} type="button" className={subject === s ? 'on' : ''} onClick={() => setSubject(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="label">
        {shown.length} of {projects.length} {projects.length === 1 ? 'project' : 'projects'}
      </p>

      {!loaded ? (
        <p className="label">loading library…</p>
      ) : projects.length === 0 ? (
        <div className="panel px-4 py-8 text-center">
          <p className="font-medium">Nothing cooked yet</p>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-faint)' }}>
            Make a worksheet in the Generator and it lands here.
          </p>
        </div>
      ) : list.length === 0 ? (
        <div className="panel px-4 py-8 text-center">
          <p className="text-sm" style={{ color: 'var(--ink-faint)' }}>
            No projects match. Try another level, subject or search.
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {list.map((p) => {
            const isOpen = p.id === openId
            const cooking = p.status === 'pending' || p.status === 'running'
            return (
              <li key={p.id} className={`lib-item panel${isOpen ? ' open' : ''}`}>
                <div className="flex items-center gap-2 pr-2">
                  <button
                    type="button"
                    className="lib-row"
                    aria-expanded={isOpen}
                    onClick={() => navigate(isOpen ? '/worksheets/library' : `/worksheets/library/${p.id}`)}
                  >
                    <span className="lib-caret" aria-hidden="true">
                      {isOpen ? '▾' : '▸'}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{p.projectName}</span>
                      <span className="block truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                        {p.title}
                        {p.subtitle ? ` · ${p.subtitle}` : ''}
                      </span>
                    </span>
                    <span className="hidden flex-wrap items-center justify-end gap-1.5 sm:flex">
                      <span className="lib-chip mono">{worksheetCode(p.id)}</span>
                      {p.level && <span className="lib-chip">{p.level}</span>}
                      <span className="lib-chip">{p.subject ?? 'Maths'}</span>
                      {p.questions ? <span className="lib-chip">{p.questions} Qs</span> : null}
                      {cooking && <span className="lib-chip hot">cooking…</span>}
                      {p.status === 'error' && <span className="lib-chip bad">failed</span>}
                    </span>
                    <span className="mono hidden w-36 shrink-0 text-right text-xs md:block" style={{ color: 'var(--ink-faint)' }}>
                      {formatStamp(p.createdAt ?? p.updatedAt)}
                    </span>
                  </button>
                  <button type="button" className="btn btn-delete shrink-0 !px-2" onClick={() => setDeleting(p)} aria-label={`Delete ${p.projectName}`}>
                    <IconTrash className="h-3.5 w-3.5" />
                  </button>
                </div>
                {isOpen && (
                  <div className="border-t hairline">
                    <ProjectPanel id={p.id} onChanged={reload} />
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}

      {deleting && (
        <ConfirmModal
          title={`Delete ${deleting.projectName}?`}
          body="The worksheet, its answer key, copilot chat and earlier versions are removed. This cannot be undone."
          confirmLabel="Delete project"
          onConfirm={async () => {
            await fetch(`/api/worksheets/${deleting.id}`, { method: 'DELETE', credentials: 'same-origin' })
            if (deleting.id === openId) navigate('/worksheets/library', { replace: true })
            reload()
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  )
}
