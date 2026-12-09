import type { ClassRoom, Student } from './types'

/**
 * A class's students. A subject class ("same class, new subject") lists its
 * members; a home class is everyone whose class it is. Use this wherever a
 * class's students are shown or counted, never s.classId === cls.id alone.
 */
export function inClass(cls: ClassRoom | undefined | null, s: Student): boolean {
  if (!cls) return false
  return cls.memberIds ? cls.memberIds.includes(s.id) : s.classId === cls.id
}

export function rosterOf(cls: ClassRoom | undefined | null, students: Student[]): Student[] {
  return cls ? students.filter((s) => inClass(cls, s)) : []
}

/** Subject classes a student also belongs to (besides their home class). */
export function subjectClassesOf(s: Student, classes: ClassRoom[]): ClassRoom[] {
  return classes.filter((c) => c.memberIds?.includes(s.id) && c.id !== s.classId)
}
