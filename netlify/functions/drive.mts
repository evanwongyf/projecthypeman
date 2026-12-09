import type { Config } from '@netlify/functions'
import { requireSession } from './_shared/auth.js'
import { cleanName, dropFiles, fileKey, readDrive, subtree, writeDrive, type DriveFile } from './_shared/drive.js'
import { getBlob, newId, nowIso, putBlob } from './_shared/store.js'
import { readProject, validId } from './_shared/worksheet-store.js'

const MAX_BYTES = 5 * 1024 * 1024

/**
 * Drive: folders, files, descriptions and notes.
 *   GET    /api/drive                          the whole tree
 *   POST   /api/drive/folders                  { name, parentId }
 *   PATCH  /api/drive/folders/:id              { name?, parentId? }
 *   DELETE /api/drive/folders/:id              the folder, everything inside it
 *   POST   /api/drive/files?name=&folderId=    raw bytes: upload a file
 *   POST   /api/drive/import                   { worksheetId, folderId }: copy a worksheet in
 *   GET    /api/drive/files/:id/content        the bytes
 *   PATCH  /api/drive/files/:id                { name?, description?, folderId? }
 *   DELETE /api/drive/files/:id
 *   POST   /api/drive/files/:id/notes          { text }: add a note
 *   DELETE /api/drive/files/:id/notes/:noteId
 */
export default async (req: Request, context: { params: Record<string, string | undefined> }) => {
  const guard = await requireSession(req)
  if ('response' in guard) return guard.response
  const u = guard.session.username
  const url = new URL(req.url)
  const path = url.pathname.replace(/\/+$/, '')
  const { id, noteId } = context.params
  const bad = (error: string, status = 400) => Response.json({ error }, { status })

  // ---- the tree ----
  if (path === '/api/drive' && req.method === 'GET') return Response.json(await readDrive(u), { headers: { 'Cache-Control': 'no-store' } })

  // ---- folders ----
  if (path.startsWith('/api/drive/folders')) {
    const d = await readDrive(u)
    if (req.method === 'POST' && !id) {
      const body = (await req.json().catch(() => ({}))) as { name?: string; parentId?: string | null }
      const name = cleanName(body.name)
      if (!name) return bad('Give the folder a name.')
      const parentId = body.parentId && d.folders.some((f) => f.id === body.parentId) ? body.parentId : null
      const folder = { id: newId(), name, parentId, createdAt: nowIso() }
      d.folders.push(folder)
      await writeDrive(u, d)
      return Response.json(folder, { status: 201 })
    }
    const folder = d.folders.find((f) => f.id === id)
    if (!folder) return bad('Folder not found.', 404)
    if (req.method === 'PATCH') {
      const body = (await req.json().catch(() => ({}))) as { name?: string; parentId?: string | null }
      if (body.name !== undefined) {
        const name = cleanName(body.name)
        if (!name) return bad('Give the folder a name.')
        folder.name = name
      }
      if (body.parentId !== undefined) {
        // A folder can't move into itself or anything inside it.
        if (body.parentId && (subtree(d, folder.id).has(body.parentId) || !d.folders.some((f) => f.id === body.parentId))) return bad('A folder cannot go inside itself.')
        folder.parentId = body.parentId || null
      }
      await writeDrive(u, d)
      return Response.json(folder)
    }
    if (req.method === 'DELETE') {
      const gone = subtree(d, folder.id)
      const files = d.files.filter((f) => f.folderId && gone.has(f.folderId))
      d.folders = d.folders.filter((f) => !gone.has(f.id))
      d.files = d.files.filter((f) => !files.includes(f))
      await writeDrive(u, d)
      await dropFiles(u, files)
      return Response.json({ ok: true, removedFiles: files.length })
    }
  }

  // ---- upload ----
  if (path === '/api/drive/files' && req.method === 'POST') {
    const name = cleanName(url.searchParams.get('name'), 160)
    if (!name) return bad('The file needs a name.')
    const bytes = new Uint8Array(await req.arrayBuffer())
    if (!bytes.byteLength) return bad('The file was empty.')
    if (bytes.byteLength > MAX_BYTES) return bad('Files must be 5 MB or smaller.', 413)
    const contentType = req.headers.get('content-type')?.split(';')[0]?.trim() || 'application/octet-stream'
    const d = await readDrive(u)
    const folderId = url.searchParams.get('folderId')
    const now = nowIso()
    const file: DriveFile = {
      id: newId(),
      name,
      description: '',
      notes: [],
      folderId: folderId && d.folders.some((f) => f.id === folderId) ? folderId : null,
      kind: 'upload',
      contentType,
      size: bytes.byteLength,
      createdAt: now,
      updatedAt: now,
    }
    await putBlob(fileKey(u, file.id), bytes, contentType)
    d.files.push(file)
    await writeDrive(u, d)
    return Response.json(file, { status: 201 })
  }

  // ---- import a worksheet from the library: a snapshot, so later edits to the project don't change it ----
  if (path === '/api/drive/import' && req.method === 'POST') {
    const body = (await req.json().catch(() => ({}))) as { worksheetId?: string; folderId?: string | null }
    if (!validId(body.worksheetId)) return bad('Pick a worksheet.')
    const p = await readProject(u, body.worksheetId)
    if (!p?.worksheet) return bad('That worksheet has nothing in it yet.', 404)
    const snapshot = JSON.stringify({ title: p.title, subtitle: p.subtitle, spec: p.spec, worksheet: p.worksheet })
    const bytes = new TextEncoder().encode(snapshot)
    const d = await readDrive(u)
    const now = nowIso()
    const file: DriveFile = {
      id: newId(),
      name: p.projectName || p.title || 'Worksheet',
      description: [p.title, p.subtitle].filter(Boolean).join(' · '),
      notes: [],
      folderId: body.folderId && d.folders.some((f) => f.id === body.folderId) ? body.folderId : null,
      kind: 'worksheet',
      contentType: 'application/vnd.hypeman.worksheet+json',
      size: bytes.byteLength,
      worksheetId: p.id,
      createdAt: now,
      updatedAt: now,
    }
    await putBlob(fileKey(u, file.id), bytes, file.contentType)
    d.files.push(file)
    await writeDrive(u, d)
    return Response.json(file, { status: 201 })
  }

  // ---- one file ----
  if (path.startsWith('/api/drive/files/') && id) {
    if (path.endsWith('/content') && req.method === 'GET') {
      const d = await readDrive(u)
      const file = d.files.find((f) => f.id === id)
      const blob = file ? await getBlob(fileKey(u, id)) : null
      if (!file || !blob) return new Response('Not found', { status: 404 })
      const download = url.searchParams.has('download')
      return new Response(blob.bytes as unknown as string, {
        headers: {
          'Content-Type': file.contentType,
          'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(file.name)}`,
          'Cache-Control': 'private, max-age=60',
          'X-Content-Type-Options': 'nosniff',
          // Uploaded HTML or SVG must never run as the app.
          'Content-Security-Policy': "sandbox; default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'",
        },
      })
    }
    const d = await readDrive(u)
    const file = d.files.find((f) => f.id === id)
    if (!file) return bad('File not found.', 404)

    if (path.includes('/notes')) {
      if (req.method === 'POST' && !noteId) {
        const body = (await req.json().catch(() => ({}))) as { text?: string }
        const text = typeof body.text === 'string' ? body.text.trim().slice(0, 4000) : ''
        if (!text) return bad('Write the note first.')
        file.notes.push({ id: newId(), text, at: nowIso() })
      } else if (req.method === 'DELETE' && noteId) file.notes = file.notes.filter((n) => n.id !== noteId)
      else return bad('Not supported.', 405)
      file.updatedAt = nowIso()
      await writeDrive(u, d)
      return Response.json(file)
    }

    if (req.method === 'PATCH') {
      const body = (await req.json().catch(() => ({}))) as { name?: string; description?: string; folderId?: string | null }
      if (body.name !== undefined) {
        const name = cleanName(body.name, 160)
        if (!name) return bad('The file needs a name.')
        file.name = name
      }
      if (typeof body.description === 'string') file.description = body.description.trim().slice(0, 4000)
      if (body.folderId !== undefined) file.folderId = body.folderId && d.folders.some((f) => f.id === body.folderId) ? body.folderId : null
      file.updatedAt = nowIso()
      await writeDrive(u, d)
      return Response.json(file)
    }
    if (req.method === 'DELETE') {
      d.files = d.files.filter((f) => f.id !== id)
      await writeDrive(u, d)
      await dropFiles(u, [file])
      return Response.json({ ok: true })
    }
  }

  return bad('Not supported.', 405)
}

export const config: Config = {
  path: [
    '/api/drive',
    '/api/drive/folders',
    '/api/drive/folders/:id',
    '/api/drive/files',
    '/api/drive/import',
    '/api/drive/files/:id',
    '/api/drive/files/:id/content',
    '/api/drive/files/:id/notes',
    '/api/drive/files/:id/notes/:noteId',
  ],
}
