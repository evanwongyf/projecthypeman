import { useEffect, useState } from 'react'
import { ConfirmModal } from '../ConfirmModal'
import { IconDownload, IconTrash } from '../Icons'
import { Modal } from '../Modal'
import { drive, formatSize, previewKind, typeLabel, type DriveFile, type DriveFolder } from '../../lib/drive'
import { formatStamp } from '../../lib/format'
import { printOpts, worksheetHtml, type Worksheet, type WorksheetSpec } from '../../lib/worksheet'
import { NativeSelect } from '../NativeSelect'
import { useData } from '../../lib/data-context'

/**
 * One file, opened: a preview on the left; on the right its name, description,
 * folder, and the notes, which keep growing (newest at the bottom, each with
 * its time). Name and description save when you leave the field.
 */
export function FilePanel({
  file,
  folders,
  pathOf,
  onChange,
  onDeleted,
  onClose,
}: {
  file: DriveFile
  folders: DriveFolder[]
  pathOf: (id: string | null) => string
  onChange: (f: DriveFile) => void
  onDeleted: () => void
  onClose: () => void
}) {
  const [name, setName] = useState(file.name)
  const [description, setDescription] = useState(file.description)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [saved, setSaved] = useState<string | null>(null)

  async function save(body: Parameters<typeof drive.updateFile>[1], what: string) {
    setError(null)
    try {
      onChange(await drive.updateFile(file.id, body))
      setSaved(what)
      window.setTimeout(() => setSaved((s) => (s === what ? null : s)), 1500)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
    }
  }

  async function addNote() {
    const text = note.trim()
    if (!text) return
    setBusy(true)
    setError(null)
    try {
      onChange(await drive.addNote(file.id, text))
      setNote('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add the note.')
    }
    setBusy(false)
  }

  return (
    <Modal xl eyebrow={`Drive · ${pathOf(file.folderId)}`} title={file.name} onClose={onClose}>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <Preview file={file} />

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            <span className="lib-chip">{typeLabel(file)}</span>
            <span className="lib-chip">{formatSize(file.size)}</span>
            <span className="lib-chip">added {formatStamp(file.createdAt)}</span>
          </div>

          <label className="block">
            <span className="label mb-1 block">name {saved === 'name' && <em className="not-italic" style={{ color: 'var(--accent)' }}>· saved</em>}</span>
            <input
              className="field"
              value={name}
              maxLength={160}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => (name.trim() && name.trim() !== file.name ? save({ name: name.trim() }, 'name') : setName(file.name))}
            />
          </label>
          <label className="block">
            <span className="label mb-1 block">description {saved === 'description' && <em className="not-italic" style={{ color: 'var(--accent)' }}>· saved</em>}</span>
            <textarea
              className="field"
              rows={3}
              value={description}
              maxLength={4000}
              placeholder="What is this file? Who is it for?"
              onChange={(e) => setDescription(e.target.value)}
              onBlur={() => description.trim() !== file.description && save({ description }, 'description')}
            />
          </label>
          <label className="block">
            <span className="label mb-1 block">folder {saved === 'folder' && <em className="not-italic" style={{ color: 'var(--accent)' }}>· moved</em>}</span>
            <NativeSelect className="field" value={file.folderId ?? ''} onChange={(e) => save({ folderId: e.target.value || null }, 'folder')}>
              <option value="">My Drive</option>
              {folders
                .map((f) => ({ id: f.id, path: pathOf(f.id) }))
                .sort((a, b) => a.path.localeCompare(b.path))
                .map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.path}
                  </option>
                ))}
            </NativeSelect>
          </label>

          <div>
            <p className="label mb-1.5">notes · {file.notes.length}</p>
            <ul className="space-y-2">
              {file.notes.map((n) => (
                <li key={n.id} className="drive-note">
                  <p className="whitespace-pre-wrap text-sm">{n.text}</p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="mono text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                      {formatStamp(n.at)}
                    </span>
                    <button
                      type="button"
                      className="text-[11px] underline opacity-60 hover:opacity-100"
                      onClick={async () => onChange(await drive.deleteNote(file.id, n.id))}
                      aria-label="Delete note"
                    >
                      remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <form
              className="mt-2 space-y-2"
              onSubmit={(e) => {
                e.preventDefault()
                addNote()
              }}
            >
              <textarea
                className="field"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                    e.preventDefault()
                    addNote()
                  }
                }}
                placeholder="Add a note… (Ctrl+Enter)"
              />
              <button type="submit" className="btn w-full justify-center" disabled={busy || !note.trim()}>
                {busy ? 'Adding…' : 'Add note'}
              </button>
            </form>
          </div>

          {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}

          <div className="flex gap-2 border-t pt-4 hairline">
            {file.kind === 'upload' && (
              <a className="btn flex-1 justify-center" href={drive.contentUrl(file.id, true)}>
                <IconDownload />
                Download
              </a>
            )}
            <button type="button" className="btn btn-delete" onClick={() => setDeleting(true)}>
              <IconTrash />
              Delete
            </button>
          </div>
        </div>
      </div>

      {deleting && (
        <ConfirmModal
          title={`Delete “${file.name}”?`}
          body={`The file${file.notes.length ? ` and its ${file.notes.length} ${file.notes.length === 1 ? 'note' : 'notes'}` : ''} will be removed for good.`}
          confirmLabel="Delete file"
          onConfirm={async () => {
            await drive.deleteFile(file.id)
            onDeleted()
          }}
          onClose={() => setDeleting(false)}
        />
      )}
    </Modal>
  )
}

/** The file itself: worksheets rendered on A4, images, PDFs, media, text; anything else offers a download. */
function Preview({ file }: { file: DriveFile }) {
  const kind = previewKind(file)
  const url = drive.contentUrl(file.id)
  const [text, setText] = useState<string | null>(null)
  const [html, setHtml] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const logoAt = useData().data.settings.logoAt

  useEffect(() => {
    if (kind !== 'text' && kind !== 'worksheet') return
    let alive = true
    fetch(url, { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((t) => {
        if (!alive) return
        if (kind === 'text') setText(t.length > 200_000 ? `${t.slice(0, 200_000)}\n…` : t)
        else {
          const w = JSON.parse(t) as { title?: string; subtitle?: string; spec?: WorksheetSpec; worksheet: Worksheet }
          setHtml(worksheetHtml(w.worksheet, w.title ?? 'Worksheet', w.subtitle ?? '', `${w.spec?.level ?? 'P6'} · MATHS`, printOpts(w.spec, logoAt)))
        }
      })
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [kind, url, logoAt])

  const box = 'drive-preview'
  if (failed) return <div className={`${box} empty`}>Could not load a preview.</div>
  if (kind === 'worksheet')
    return html ? (
      <div className={box}>
        <iframe title={file.name} srcDoc={html} className="h-[70vh] w-full" style={{ background: '#e9e9e9' }} />
        <PrintBar html={html} />
      </div>
    ) : (
      <div className={`${box} empty`}>Opening worksheet…</div>
    )
  if (kind === 'image')
    return (
      <div className={`${box} img`}>
        <img src={url} alt={file.name} />
      </div>
    )
  if (kind === 'pdf') return <iframe title={file.name} src={url} className={`${box} h-[70vh] w-full`} />
  if (kind === 'video') return <video className={box} src={url} controls />
  if (kind === 'audio') return <audio className="w-full" src={url} controls />
  if (kind === 'text') return <pre className={`${box} text`}>{text ?? 'Loading…'}</pre>
  return (
    <div className={`${box} empty`}>
      <p>No preview for this kind of file.</p>
      <a className="btn mt-3" href={drive.contentUrl(file.id, true)}>
        <IconDownload />
        Download it
      </a>
    </div>
  )
}

function PrintBar({ html }: { html: string }) {
  const open = (print: boolean) => {
    const w = window.open('', '_blank')
    if (!w) return
    w.document.write(html)
    w.document.close()
    if (print) {
      let tries = 0
      const go = () => (w.document.documentElement.dataset.paged || ++tries > 80 ? setTimeout(() => w.print(), 200) : setTimeout(go, 150))
      go()
    }
  }
  return (
    <div className="flex gap-2 border-t p-2 hairline">
      <button type="button" className="btn btn-primary flex-1 justify-center" onClick={() => open(true)}>
        Save PDF / print
      </button>
      <button type="button" className="btn flex-1 justify-center" onClick={() => open(false)}>
        Open in tab
      </button>
    </div>
  )
}
