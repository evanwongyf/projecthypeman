import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ConfirmModal } from '../components/ConfirmModal'
import { Fact, FactRow } from '../components/Facts'
import { IconEdit, IconFile, IconFolder, IconFolderPlus, IconPlus, IconTrash, IconUpload } from '../components/Icons'
import { Modal } from '../components/Modal'
import { PageHeader } from '../components/PageHeader'
import { FilePanel } from '../components/drive/FilePanel'
import { ImportModal } from '../components/drive/ImportModal'
import { drive, formatSize, MAX_UPLOAD, typeLabel, type DriveFile, type DriveFolder, type DriveIndex } from '../lib/drive'
import { formatStamp } from '../lib/format'
import { NativeSelect } from '../components/NativeSelect'
import { SearchField } from '../components/SearchField'

type Sort = 'name' | 'new' | 'old' | 'size'

/**
 * Drive: the teacher's own file system. Folders inside folders, files with a
 * description and running notes, worksheets copied in from Worksheet Studio.
 * The open folder is in the address (/drive/:folderId) and the open file in
 * ?file=, so both survive a reload and work in tabs.
 */
export function DrivePage() {
  const { folderId = null } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const [data, setData] = useState<DriveIndex | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('name')
  const [naming, setNaming] = useState<{ folder?: DriveFolder; parentId?: string | null } | null>(null)
  const [deleting, setDeleting] = useState<DriveFolder | null>(null)
  const [importing, setImporting] = useState(false)
  const [uploads, setUploads] = useState<{ name: string; done: boolean; error?: string }[]>([])
  const [dropping, setDropping] = useState(false)
  const [dragOver, setDragOver] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)

  const reload = useCallback(async () => {
    try {
      setData(await drive.list())
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not open your drive.')
    }
  }, [])
  useEffect(() => {
    reload()
  }, [reload])

  const folders = data?.folders ?? []
  const files = data?.files ?? []
  const here = folderId ? folders.find((f) => f.id === folderId) : null
  const openFile = params.get('file') ? files.find((f) => f.id === params.get('file')) : undefined

  const treeActions: TreeActions = {
    rename: (f) => setNaming({ folder: f }),
    remove: (f) => setDeleting(f),
    add: (f) => setNaming({ parentId: f.id }),
  }

  // The path from the root to the open folder, for the breadcrumbs.
  const trail = useMemo(() => {
    const out: DriveFolder[] = []
    let f = here
    while (f && out.length < 50) {
      out.unshift(f)
      f = f.parentId ? folders.find((x) => x.id === f!.parentId) : undefined
    }
    return out
  }, [here, folders])

  const searching = q.trim().length > 0
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const match = (s: string) => words.every((w) => s.toLowerCase().includes(w))
  const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, undefined, { numeric: true })
  const fileSort = (a: DriveFile, b: DriveFile) =>
    sort === 'new' ? b.createdAt.localeCompare(a.createdAt) : sort === 'old' ? a.createdAt.localeCompare(b.createdAt) : sort === 'size' ? b.size - a.size : byName(a, b)

  // Searching looks through the whole drive: names, descriptions and notes.
  const shownFolders = (searching ? folders.filter((f) => match(f.name)) : folders.filter((f) => f.parentId === folderId)).sort(byName)
  const shownFiles = (searching ? files.filter((f) => match(`${f.name} ${f.description} ${f.notes.map((n) => n.text).join(' ')}`)) : files.filter((f) => f.folderId === folderId)).sort(fileSort)

  const countIn = (id: string) => folders.filter((f) => f.parentId === id).length + files.filter((f) => f.folderId === id).length
  const pathOf = (id: string | null) => {
    const names: string[] = []
    let f = id ? folders.find((x) => x.id === id) : undefined
    while (f && names.length < 50) {
      names.unshift(f.name)
      f = f.parentId ? folders.find((x) => x.id === f!.parentId) : undefined
    }
    return names.length ? names.join(' / ') : 'My Drive'
  }

  async function uploadAll(list: File[]) {
    if (!list.length) return
    setUploads(list.map((f) => ({ name: f.name, done: false })))
    await Promise.all(
      list.map(async (f, i) => {
        let err: string | undefined
        if (f.size > MAX_UPLOAD) err = 'over 5 MB'
        else
          try {
            await drive.upload(f, folderId)
          } catch (e) {
            err = e instanceof Error ? e.message : 'failed'
          }
        setUploads((u) => u.map((x, j) => (j === i ? { ...x, done: true, error: err } : x)))
      })
    )
    await reload()
    window.setTimeout(() => setUploads((u) => (u.every((x) => x.done && !x.error) ? [] : u)), 1800)
  }

  async function moveFile(fileId: string, to: string | null) {
    const f = files.find((x) => x.id === fileId)
    if (!f || f.folderId === to) return
    setData((d) => d && { ...d, files: d.files.map((x) => (x.id === fileId ? { ...x, folderId: to } : x)) })
    await drive.updateFile(fileId, { folderId: to }).catch(() => {})
    reload()
  }

  const dropTarget = (to: string | null, key: string) => ({
    onDragOver: (e: React.DragEvent) => {
      if (!e.dataTransfer.types.includes('application/x-drive-file')) return
      e.preventDefault()
      e.stopPropagation()
      setDragOver(key)
    },
    onDragLeave: () => setDragOver((k) => (k === key ? null : k)),
    onDrop: (e: React.DragEvent) => {
      const id = e.dataTransfer.getData('application/x-drive-file')
      if (!id) return
      e.preventDefault()
      e.stopPropagation()
      setDragOver(null)
      moveFile(id, to)
    },
  })

  const openFileId = (id: string | null) => {
    const next = new URLSearchParams(params)
    if (id) next.set('file', id)
    else next.delete('file')
    setParams(next, { replace: true })
  }

  const totalSize = files.reduce((n, f) => n + f.size, 0)

  return (
    <>
      <PageHeader
        title="Drive"
        meta={
          <FactRow>
            <Fact label="folders">{folders.length}</Fact>
            <Fact label="files">{files.length}</Fact>
            <Fact label="stored">{formatSize(totalSize)}</Fact>
          </FactRow>
        }
        actions={
          <>
            <button type="button" className="btn" onClick={() => setNaming({})}>
              <IconFolder />
              New folder
            </button>
            <button type="button" className="btn" onClick={() => setImporting(true)}>
              <IconPlus />
              Import worksheet
            </button>
            <button type="button" className="btn btn-primary" onClick={() => input.current?.click()}>
              <IconUpload />
              Upload files
            </button>
            <input
              ref={input}
              type="file"
              multiple
              hidden
              onChange={(e) => {
                uploadAll([...(e.target.files ?? [])])
                e.target.value = ''
              }}
            />
          </>
        }
      />

      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
        {/* the folder tree */}
        <nav className="panel hidden self-start p-2 lg:block" aria-label="Folders">
          <TreeRow label="My Drive" depth={0} active={!folderId && !searching} to="/drive" over={dragOver === 'tree-root'} drop={dropTarget(null, 'tree-root')} onAdd={() => setNaming({ parentId: null })} />
          <Tree folders={folders} parentId={null} depth={1} activeId={folderId} dragOver={dragOver} dropTarget={dropTarget} actions={treeActions} />
        </nav>

        <section
          className={`min-w-0 space-y-4${dropping ? ' drive-dropping' : ''}`}
          onDragOver={(e) => {
            if (e.dataTransfer.types.includes('Files')) {
              e.preventDefault()
              setDropping(true)
            }
          }}
          onDragLeave={(e) => {
            if (e.currentTarget === e.target) setDropping(false)
          }}
          onDrop={(e) => {
            if (!e.dataTransfer.files.length) return
            e.preventDefault()
            setDropping(false)
            uploadAll([...e.dataTransfer.files])
          }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <nav className="drive-crumbs" aria-label="Path">
              <Link to="/drive" {...dropTarget(null, 'crumb-root')} className={dragOver === 'crumb-root' ? 'over' : ''}>
                My Drive
              </Link>
              {trail.map((f) => (
                <span key={f.id}>
                  <span aria-hidden="true">/</span>
                  <Link to={`/drive/${f.id}`} {...dropTarget(f.id, `crumb-${f.id}`)} className={dragOver === `crumb-${f.id}` ? 'over' : ''}>
                    {f.name}
                  </Link>
                </span>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-2">
              <label className="lib-search !min-w-0 !flex-none w-72">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="8.5" cy="8.5" r="5.5" />
                  <path d="M13 13l4.5 4.5" />
                </svg>
                <SearchField className="field" value={q} onChange={setQ} placeholder="Search the whole drive…" aria-label="Search drive" />
              </label>
              <NativeSelect className="field !w-auto" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort files">
                <option value="name">Name</option>
                <option value="new">Newest</option>
                <option value="old">Oldest</option>
                <option value="size">Largest</option>
              </NativeSelect>
            </div>
          </div>

          {uploads.length > 0 && (
            <div className="panel space-y-1 p-3 text-xs">
              {uploads.map((u, i) => (
                <p key={i} className="flex justify-between gap-3">
                  <span className="truncate">{u.name}</span>
                  <span className="mono shrink-0" style={{ color: u.error ? 'var(--overdue)' : u.done ? 'var(--ink-soft)' : 'var(--accent)' }}>
                    {u.error ?? (u.done ? 'uploaded' : 'uploading…')}
                  </span>
                </p>
              ))}
            </div>
          )}
          {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}

          {!data ? (
            <p className="label">opening drive…</p>
          ) : shownFolders.length === 0 && shownFiles.length === 0 ? (
            <div className="panel px-4 py-10 text-center">
              <p className="font-medium">{searching ? 'Nothing matches' : 'This folder is empty'}</p>
              {!searching && (
                <p className="mt-1 text-sm" style={{ color: 'var(--ink-faint)' }}>
                  Drop files here, upload them, make a folder, or import a worksheet from the Library.
                </p>
              )}
            </div>
          ) : (
            <>
              {shownFolders.length > 0 && (
                <div>
                  <ul className="drive-grid">
                    {shownFolders.map((f) => (
                      <li key={f.id}>
                        <button
                          type="button"
                          className={`drive-card folder${dragOver === `card-${f.id}` ? ' over' : ''}`}
                          onClick={() => {
                            setQ('')
                            navigate(`/drive/${f.id}`)
                          }}
                          {...dropTarget(f.id, `card-${f.id}`)}
                        >
                          <IconFolder className="h-7 w-7 shrink-0" />
                          <span className="min-w-0">
                            <span className="block truncate font-medium">{f.name}</span>
                            <span className="block truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                              {searching ? pathOf(f.parentId) : `${countIn(f.id)} items`}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {shownFiles.length > 0 && (
                <div>
                  <p className="label mb-2">files · {shownFiles.length}</p>
                  <ul className="drive-grid">
                    {shownFiles.map((f) => (
                      <li key={f.id}>
                        <button
                          type="button"
                          className={`drive-card${openFile?.id === f.id ? ' on' : ''}`}
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData('application/x-drive-file', f.id)
                            e.dataTransfer.effectAllowed = 'move'
                          }}
                          onClick={() => openFileId(f.id)}
                        >
                          <span className={`drive-type${f.kind === 'worksheet' ? ' ws' : ''}`}>
                            <IconFile className="h-6 w-6" />
                            <b>{typeLabel(f)}</b>
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-medium">{f.name}</span>
                            <span className="block truncate text-xs" style={{ color: 'var(--ink-faint)' }}>
                              {searching ? pathOf(f.folderId) : `${formatSize(f.size)} · ${formatStamp(f.createdAt)}`}
                            </span>
                            {(f.description || f.notes.length > 0) && (
                              <span className="block truncate text-xs" style={{ color: 'var(--ink-soft)' }}>
                                {f.notes.length > 0 && <span className="mr-1.5">✎ {f.notes.length}</span>}
                                {f.description}
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {openFile && data && (
        <FilePanel
          key={openFile.id}
          file={openFile}
          folders={folders}
          pathOf={pathOf}
          onChange={(f) => setData((d) => d && { ...d, files: d.files.map((x) => (x.id === f.id ? f : x)) })}
          onDeleted={() => {
            openFileId(null)
            reload()
          }}
          onClose={() => openFileId(null)}
        />
      )}

      {naming && (
        <NameFolder
          folder={naming.folder}
          parentName={naming.folder ? undefined : pathOf(naming.parentId !== undefined ? naming.parentId : folderId)}
          onClose={() => setNaming(null)}
          onSave={async (name) => {
            if (naming.folder) await drive.updateFolder(naming.folder.id, { name })
            else {
              const f = await drive.newFolder(name, naming.parentId !== undefined ? naming.parentId : folderId)
              navigate(`/drive/${f.id}`)
            }
            await reload()
          }}
        />
      )}
      {deleting && (
        <ConfirmModal
          title={`Delete “${deleting.name}”?`}
          body={(() => {
            const n = files.filter((f) => {
              let id = f.folderId
              while (id) {
                if (id === deleting.id) return true
                id = folders.find((x) => x.id === id)?.parentId ?? null
              }
              return false
            }).length
            return `The folder, every folder inside it and ${n} ${n === 1 ? 'file' : 'files'} are removed for good.`
          })()}
          confirmLabel="Delete folder"
          onConfirm={async () => {
            await drive.deleteFolder(deleting.id)
            // Only leave the open folder if it was the one deleted, or inside it.
            let id = folderId
            while (id && id !== deleting.id) id = folders.find((x) => x.id === id)?.parentId ?? null
            if (id) navigate(deleting.parentId ? `/drive/${deleting.parentId}` : '/drive', { replace: true })
            await reload()
          }}
          onClose={() => setDeleting(null)}
        />
      )}
      {importing && (
        <ImportModal
          folderName={pathOf(folderId)}
          onClose={() => setImporting(false)}
          onImport={async (ids) => {
            for (const id of ids) await drive.importWorksheet(id, folderId)
            await reload()
          }}
        />
      )}
    </>
  )
}

type TreeActions = { rename: (f: DriveFolder) => void; remove: (f: DriveFolder) => void; add: (f: DriveFolder) => void }

function Tree({
  folders,
  parentId,
  depth,
  activeId,
  dragOver,
  dropTarget,
  actions,
}: {
  folders: DriveFolder[]
  parentId: string | null
  depth: number
  activeId: string | null
  dragOver: string | null
  dropTarget: (to: string | null, key: string) => Record<string, unknown>
  actions: TreeActions
}) {
  const kids = folders.filter((f) => f.parentId === parentId).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
  if (!kids.length || depth > 12) return null
  return (
    <>
      {kids.map((f) => (
        <div key={f.id}>
          <TreeRow
            label={f.name}
            depth={depth}
            active={f.id === activeId}
            to={`/drive/${f.id}`}
            over={dragOver === `tree-${f.id}`}
            drop={dropTarget(f.id, `tree-${f.id}`)}
            onAdd={() => actions.add(f)}
            onRename={() => actions.rename(f)}
            onDelete={() => actions.remove(f)}
          />
          <Tree folders={folders} parentId={f.id} depth={depth + 1} activeId={activeId} dragOver={dragOver} dropTarget={dropTarget} actions={actions} />
        </div>
      ))}
    </>
  )
}

/** One folder in the tree: its link, then buttons to add a sub-folder, rename it and delete it. */
function TreeRow({
  label,
  depth,
  active,
  to,
  over,
  drop,
  onAdd,
  onRename,
  onDelete,
}: {
  label: string
  depth: number
  active: boolean
  to: string
  over: boolean
  drop: Record<string, unknown>
  onAdd?: () => void
  onRename?: () => void
  onDelete?: () => void
}) {
  return (
    <div className={`drive-tree${active ? ' on' : ''}${over ? ' over' : ''}`} style={{ paddingLeft: `${0.5 + depth * 0.8}rem` }} {...drop}>
      <Link to={to} className="drive-tree-link">
        <IconFolder className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{label}</span>
      </Link>
      <span className="drive-tree-actions">
        {onAdd && (
          <button type="button" onClick={onAdd} aria-label={`New folder in ${label}`} title="New sub-folder">
            <IconFolderPlus className="h-3.5 w-3.5" />
          </button>
        )}
        {onRename && (
          <button type="button" onClick={onRename} aria-label={`Rename ${label}`} title="Rename">
            <IconEdit className="h-3.5 w-3.5" />
          </button>
        )}
        {onDelete && (
          <button type="button" className="danger" onClick={onDelete} aria-label={`Delete ${label}`} title="Delete">
            <IconTrash className="h-3.5 w-3.5" />
          </button>
        )}
      </span>
    </div>
  )
}

function NameFolder({ folder, parentName, onSave, onClose }: { folder?: DriveFolder; parentName?: string; onSave: (name: string) => Promise<void>; onClose: () => void }) {
  const [name, setName] = useState(folder?.name ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return setError('Give the folder a name.')
    setBusy(true)
    try {
      await onSave(name.trim())
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
      setBusy(false)
    }
  }
  return (
    <Modal
      eyebrow="Drive"
      title={folder ? 'Rename folder' : parentName && parentName !== 'My Drive' ? `New folder in ${parentName}` : 'New folder'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="folder-form" className="btn btn-primary" disabled={busy}>
            {busy ? 'Saving…' : folder ? 'Rename' : 'Create folder'}
          </button>
        </>
      }
    >
      <form id="folder-form" onSubmit={submit} className="space-y-2">
        <input className="field" value={name} onChange={(e) => setName(e.target.value)} autoFocus placeholder="e.g. Term 2 · 6E" maxLength={120} />
        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
      </form>
    </Modal>
  )
}
