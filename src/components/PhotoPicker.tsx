import { useRef, useState } from 'react'
import { api, photoUrl } from '../lib/api'
import { useData } from '../lib/data-context'
import { initials } from '../lib/format'
import { IconCamera, IconTrash } from './Icons'

export function PhotoPicker({
  studentId,
  fullName,
  hasPhoto,
  version,
  compact,
}: {
  studentId: string
  fullName: string
  hasPhoto?: boolean
  version: number
  compact?: boolean
}) {
  const { reload } = useData()
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  async function upload(file: File) {
    setBusy(true)
    setError(null)
    try {
      await api.uploadPhoto(studentId, file)
      setFailed(false)
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not upload that image.')
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  async function remove() {
    setBusy(true)
    setError(null)
    try {
      await api.deletePhoto(studentId)
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove that image.')
    } finally {
      setBusy(false)
    }
  }

  const showPhoto = hasPhoto && !failed

  const fileInput = (
    <input
      ref={input}
      type="file"
      accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
      className="hidden"
      onChange={(e) => {
        const file = e.target.files?.[0]
        if (file) void upload(file)
      }}
    />
  )

  // In a page header: the photo is the button, a small × removes it.
  if (compact)
    return (
      <div className="group relative shrink-0">
        <button
          type="button"
          className="frame flex h-28 w-28 items-center justify-center overflow-hidden font-mono text-xl sm:h-36 sm:w-36 font-semibold tracking-widest"
          style={{ color: 'var(--ink-faint)', opacity: busy ? 0.5 : 1 }}
          onClick={() => input.current?.click()}
          disabled={busy}
          title={error ?? (showPhoto ? 'Replace photo' : 'Add photo')}
          aria-label={showPhoto ? 'Replace photo' : 'Add photo'}
        >
          {showPhoto ? (
            <img src={photoUrl(studentId, version)} alt={`${fullName}'s photo`} className="h-full w-full object-cover" onError={() => setFailed(true)} />
          ) : (
            <span className="flex flex-col items-center gap-1">
              {initials(fullName)}
              <IconCamera />
            </span>
          )}
        </button>
        {showPhoto && (
          <button
            type="button"
            className="btn btn-delete absolute -right-2 -top-2 !h-6 !w-6 !p-0 justify-center opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
            onClick={remove}
            disabled={busy}
            aria-label="Remove photo"
          >
            <IconTrash className="h-3 w-3" />
          </button>
        )}
        {fileInput}
        {error && (
          <p className="absolute left-0 top-full mt-1 w-48 font-mono text-[11px]" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
      </div>
    )

  return (
    <div className="flex flex-col items-start gap-3">
      <div
        className="frame h-28 w-28 shrink-0 overflow-hidden flex items-center justify-center font-mono text-2xl font-semibold tracking-widest"
        style={{ color: 'var(--ink-faint)' }}
      >
        {showPhoto ? (
          <img
            src={photoUrl(studentId, version)}
            alt={`${fullName}'s photo`}
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          initials(fullName)
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="btn" onClick={() => input.current?.click()} disabled={busy}>
          <IconCamera />
          {busy ? 'Working…' : showPhoto ? 'Replace' : 'Add photo'}
        </button>
        {showPhoto && (
          <button type="button" className="btn btn-delete !px-2" onClick={remove} disabled={busy} aria-label="Remove photo">
            <IconTrash />
          </button>
        )}
      </div>

      {fileInput}

      {error && (
        <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>
          {error}
        </p>
      )}
    </div>
  )
}
