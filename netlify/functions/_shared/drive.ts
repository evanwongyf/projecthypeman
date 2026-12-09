import { deleteKey, readJsonAt, writeJsonAt } from './store.js'

/**
 * The teacher's Drive: folders and files, like a small file system. The tree
 * (names, descriptions, notes) is one JSON index per teacher; each file's bytes
 * are their own object, so listing the drive never downloads a file.
 */
export type DriveFolder = { id: string; name: string; parentId: string | null; createdAt: string }
export type DriveNote = { id: string; text: string; at: string }
export type DriveFile = {
  id: string
  name: string
  description: string
  notes: DriveNote[]
  folderId: string | null
  /** An upload, or a worksheet copied in from the Worksheet Studio library. */
  kind: 'upload' | 'worksheet'
  contentType: string
  size: number
  /** For a worksheet: the project it was copied from. */
  worksheetId?: string
  createdAt: string
  updatedAt: string
}
export type DriveIndex = { folders: DriveFolder[]; files: DriveFile[] }

const user = (u: string) => u.toLowerCase()
const indexKey = (u: string) => ['drive', user(u), 'index.json']
export const fileKey = (u: string, id: string) => ['drive', user(u), 'files', id]

export const readDrive = (u: string) => readJsonAt<DriveIndex>(indexKey(u), () => ({ folders: [], files: [] }))
export const writeDrive = (u: string, d: DriveIndex) => writeJsonAt(indexKey(u), d)

/** A folder and every folder inside it, at any depth. */
export function subtree(d: DriveIndex, id: string): Set<string> {
  const out = new Set([id])
  let grew = true
  while (grew) {
    grew = false
    for (const f of d.folders) if (f.parentId && out.has(f.parentId) && !out.has(f.id)) out.add(f.id), (grew = true)
  }
  return out
}

export async function dropFiles(u: string, files: DriveFile[]) {
  await Promise.all(files.map((f) => deleteKey(fileKey(u, f.id)).catch(() => {})))
}

/** Names are trimmed and kept to one line; a blank name is refused by the caller. */
export const cleanName = (s: unknown, max = 120) => (typeof s === 'string' ? s.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max) : '')
