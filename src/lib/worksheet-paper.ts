import { ITEM_MAX_QUESTIONS, type HomeworkQuestion } from './types'
import { paperOf, type WorksheetJob } from './worksheet'

/**
 * The paper of a worksheet from the Worksheet Studio, ready for item analysis:
 * each numbered question's full marks and concept. Null when the worksheet is
 * gone or has no questions yet.
 */
export async function loadPaper(worksheetId: string): Promise<HomeworkQuestion[] | null> {
  const res = await fetch(`/api/worksheets/${encodeURIComponent(worksheetId)}`, { credentials: 'same-origin', cache: 'no-store' })
  if (!res.ok) return null
  const job = (await res.json()) as WorksheetJob
  if (!job.worksheet) return null
  const paper = paperOf(job.worksheet).slice(0, ITEM_MAX_QUESTIONS)
  return paper.length ? paper : null
}

/**
 * Whether a homework's questions already match a worksheet's paper: the same
 * number of questions with the same full marks. Concepts are left out, so a
 * teacher's own wording of them never counts as out of step.
 */
export const samePaper = (a: HomeworkQuestion[] | undefined, b: HomeworkQuestion[]) => !!a && a.length === b.length && a.every((q, i) => q.marks === b[i].marks)
