/**
 * Short, stable codes for students, users, worksheets and remark samples, e.g. STU-7K3F9Q.
 * Each is worked out from the record's id, so every record has one from the
 * start, it never changes, and nothing has to be stored or migrated.
 * Letters that read like digits (I, L, O, U) are left out.
 */
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'

export function codeFor(prefix: 'STU' | 'USR' | 'WS' | 'RS', id: string): string {
  // Two FNV-1a passes with different seeds give 64 bits; 30 are used.
  let a = 0x811c9dc5
  let b = 0x01000193 ^ 0x5bd1e995
  for (let i = 0; i < id.length; i++) {
    const c = id.charCodeAt(i)
    a = Math.imul(a ^ c, 0x01000193)
    b = Math.imul(b ^ c, 0x01000193 + 2)
  }
  const n = ((a >>> 0) ^ ((b >>> 0) << 7)) >>> 0
  let out = ''
  for (let i = 0, x = n; i < 6; i++, x = Math.floor(x / 32)) out = ALPHABET[x % 32] + out
  return `${prefix}-${out}`
}

export const studentCode = (id: string) => codeFor('STU', id)
export const userCode = (username: string) => codeFor('USR', username.toLowerCase())
export const worksheetCode = (id: string) => codeFor('WS', id)
export const remarkSampleCode = (id: string) => codeFor('RS', id)

/** A code chip that copies itself when clicked. */
export function copyCode(code: string) {
  // Typed loosely: the server imports this file too, and has no DOM types.
  const nav = (globalThis as { navigator?: { clipboard?: { writeText(t: string): Promise<void> } } }).navigator
  void nav?.clipboard?.writeText(code)
}
