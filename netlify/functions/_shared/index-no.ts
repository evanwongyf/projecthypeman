import type { Student } from './types.js'

/** A class register runs from 1 to 42. */
export const MAX_INDEX = 42

/**
 * Why a student cannot take this index number in this class, or null when they
 * can. Index numbers are unique within a class; no number is always fine.
 */
export function checkIndexNo(students: Student[], classId: string | null, indexNo: number | undefined, selfId: string): string | null {
  if (indexNo === undefined || indexNo === null) return null
  if (!classId) return 'Put the student in a class before giving them an index number.'
  if (!Number.isInteger(indexNo) || indexNo < 1 || indexNo > MAX_INDEX) return `Index numbers run from 1 to ${MAX_INDEX}.`
  const other = students.find((s) => s.id !== selfId && s.classId === classId && s.indexNo === indexNo)
  return other ? `Index number ${indexNo} is already ${other.preferredName || other.fullName}'s in this class. Choose another.` : null
}
