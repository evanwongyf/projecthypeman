/** Drive: folders and files with descriptions and notes (mirrors netlify/functions/_shared/drive.ts). */
export type DriveFolder = { id: string; name: string; parentId: string | null; createdAt: string }
export type DriveNote = { id: string; text: string; at: string }
export type DriveFile = {
  id: string
  name: string
  description: string
  notes: DriveNote[]
  folderId: string | null
  kind: 'upload' | 'worksheet'
  contentType: string
  size: number
  worksheetId?: string
  createdAt: string
  updatedAt: string
}
export type DriveIndex = { folders: DriveFolder[]; files: DriveFile[] }

async function call<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { credentials: 'same-origin', cache: 'no-store', ...init })
  const data = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status}).`)
  return data
}
const json = (method: string, body: unknown): RequestInit => ({ method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

export const drive = {
  list: () => call<DriveIndex>('/api/drive'),
  newFolder: (name: string, parentId: string | null) => call<DriveFolder>('/api/drive/folders', json('POST', { name, parentId })),
  updateFolder: (id: string, body: { name?: string; parentId?: string | null }) => call<DriveFolder>(`/api/drive/folders/${id}`, json('PATCH', body)),
  deleteFolder: (id: string) => call<{ ok: true; removedFiles: number }>(`/api/drive/folders/${id}`, { method: 'DELETE' }),
  upload: (file: File, folderId: string | null) =>
    call<DriveFile>(`/api/drive/files?name=${encodeURIComponent(file.name)}${folderId ? `&folderId=${folderId}` : ''}`, {
      method: 'POST',
      headers: { 'Content-Type': file.type || 'application/octet-stream' },
      body: file,
    }),
  importWorksheet: (worksheetId: string, folderId: string | null) => call<DriveFile>('/api/drive/import', json('POST', { worksheetId, folderId })),
  updateFile: (id: string, body: { name?: string; description?: string; folderId?: string | null }) => call<DriveFile>(`/api/drive/files/${id}`, json('PATCH', body)),
  deleteFile: (id: string) => call<{ ok: true }>(`/api/drive/files/${id}`, { method: 'DELETE' }),
  addNote: (id: string, text: string) => call<DriveFile>(`/api/drive/files/${id}/notes`, json('POST', { text })),
  deleteNote: (id: string, noteId: string) => call<DriveFile>(`/api/drive/files/${id}/notes/${noteId}`, { method: 'DELETE' }),
  contentUrl: (id: string, download = false) => `/api/drive/files/${id}/content${download ? '?download' : ''}`,
}

export const MAX_UPLOAD = 5 * 1024 * 1024

export function formatSize(n: number): string {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10 * 1024 ? 1 : 0)} KB`
  return `${(n / 1024 / 1024).toFixed(1)} MB`
}

/** What kind of preview a file gets. */
export function previewKind(f: DriveFile): 'worksheet' | 'image' | 'pdf' | 'text' | 'video' | 'audio' | 'none' {
  if (f.kind === 'worksheet') return 'worksheet'
  const t = f.contentType
  if (t.startsWith('image/') && t !== 'image/svg+xml') return 'image'
  if (t === 'application/pdf') return 'pdf'
  if (t.startsWith('video/')) return 'video'
  if (t.startsWith('audio/')) return 'audio'
  if (t.startsWith('text/') || /json|xml|csv|markdown/.test(t) || /\.(txt|md|csv|json)$/i.test(f.name)) return 'text'
  return 'none'
}

/** A short label for a file's type: the extension, or the kind. */
export function typeLabel(f: DriveFile): string {
  if (f.kind === 'worksheet') return 'WORKSHEET'
  const ext = /\.([a-z0-9]{1,5})$/i.exec(f.name)?.[1]
  return (ext ?? f.contentType.split('/')[1] ?? 'file').toUpperCase().slice(0, 5)
}
