import type { Student } from './types'

/** A class register runs from 1 to 42. */
export const MAX_INDEX = 42

/** Why this number can't be used in this class, or null when it can. Mirrors the server's check. */
export function indexClash(students: Student[], classId: string, n: number | null, selfId?: string): string | null {
  if (n === null) return null
  if (!Number.isInteger(n) || n < 1 || n > MAX_INDEX) return `Index numbers run from 1 to ${MAX_INDEX}.`
  const other = students.find((s) => s.id !== selfId && s.classId === classId && s.indexNo === n)
  return other ? `Index number ${n} is already ${other.preferredName || other.fullName}'s in this class. Choose another.` : null
}

/** Register order: numbered students by number, then the rest by name. */
export function byIndex(a: Student, b: Student, byName: (a: Student, b: Student) => number): number {
  if (a.indexNo && b.indexNo) return a.indexNo - b.indexNo
  if (a.indexNo) return -1
  if (b.indexNo) return 1
  return byName(a, b)
}
