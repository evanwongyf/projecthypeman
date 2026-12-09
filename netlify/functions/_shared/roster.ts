import type { ClassRoom, Student } from './types.js'

/** Whether a student is on a class's roster: a subject class lists its members; a home class is everyone whose class it is. */
export function inClass(cls: ClassRoom | undefined, s: Student): boolean {
  if (!cls) return false
  return cls.memberIds ? cls.memberIds.includes(s.id) : s.classId === cls.id
}
