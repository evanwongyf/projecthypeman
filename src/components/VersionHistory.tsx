import { useEffect, useRef, useState } from 'react'
import { formatStamp } from '../lib/format'

export type Version = { at: string; label?: string; text?: string }

/**
 * Every earlier version, newest first, each one restorable. Restoring keeps the
 * current version in the history as well, so going back can itself be undone.
 */
export function VersionHistory({ versions, onRestore, disabled }: { versions: Version[]; onRestore: (index: number) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])
  if (!versions.length) return null
  return (
    <div ref={root} className="relative">
      <button type="button" className="btn btn-ghost !py-1 text-xs" aria-expanded={open} onClick={() => setOpen(!open)} disabled={disabled}>
        History · {versions.length}
      </button>
      {open && (
        <ol className="version-menu panel">
          {versions.map((v, i) => (
            <li key={i}>
              <div className="min-w-0 flex-1">
                <p className="mono text-[10px]" style={{ color: 'var(--ink-faint)' }}>
                  {v.at ? formatStamp(v.at) : 'earlier'}
                  {v.label ? ` · ${v.label}` : ''}
                </p>
                {v.text && <p className="version-text">{v.text}</p>}
              </div>
              <button
                type="button"
                className="btn btn-ghost shrink-0 !py-1 text-xs"
                disabled={disabled}
                onClick={() => {
                  onRestore(i)
                  setOpen(false)
                }}
              >
                Restore
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
