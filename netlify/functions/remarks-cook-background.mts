import { requireSession } from './_shared/auth.js'
import { newId, nowIso, readData } from './_shared/store.js'
import { clip, cookRemarks, mutateRemarks, readSamples, studentBrief } from './_shared/remarks.js'
import { REMARK_COVERAGE, REMARK_TONES, type Remark, type StudioDraft } from './_shared/types.js'
import { remarkSampleCode } from '../../src/lib/codes.js'

/** The studio generator's job key: it writes drafts not tied to a student. */
const STUDIO = 'studio'

/**
 * Writes remark drafts for one student, rewrites one draft, or (from the
 * Remarks Studio's generator) writes drafts with no student, in the background.
 * Up to 3 sample codes (RS-…) can be given: the drafts follow those samples
 * closely. The browser polls /api/remarks: the job shows as running until the
 * drafts land, or as an error it can dismiss.
 */
export default async (req: Request) => {
  const guard = await requireSession(req)
  if ('response' in guard) return
  const u = guard.session.username
  const body = (await req.json().catch(() => null)) as {
    studentId?: string
    tone?: string
    coverage?: string[]
    prompt?: string
    refineId?: string
    count?: number
    sampleCodes?: string[]
    studio?: boolean
  } | null
  if (!body) return
  const data = await readData(u)
  const student = body.studentId ? data.students.find((s) => s.id === body.studentId) : undefined
  if (body.studentId && !student) return
  if (!student && !body.studio) return
  const key = student?.id ?? STUDIO

  const tone = (REMARK_TONES as readonly string[]).includes(body.tone ?? '') ? body.tone! : 'Balanced'
  const coverage = (Array.isArray(body.coverage) ? body.coverage : []).filter((c) => (REMARK_COVERAGE as readonly string[]).includes(c))
  const prompt = clip(body.prompt, 2000)
  const count = Math.max(1, Math.min(4, Math.round(Number(body.count) || 3)))
  const startedAt = nowIso()

  const samples = await readSamples()
  const wanted = [...new Set((Array.isArray(body.sampleCodes) ? body.sampleCodes : []).map((c) => String(c).trim().toUpperCase()))].slice(0, 3)
  const refs = wanted.map((c) => samples.find((s) => remarkSampleCode(s.id) === c)).filter((s) => s !== undefined)
  const codes = refs.map((s) => remarkSampleCode(s.id))

  const refine = await mutateRemarks(u, (s) => {
    s.jobs[key] = { status: 'running', startedAt, refineId: body.refineId }
    return body.refineId && student ? s.remarks.find((r) => r.id === body.refineId) : undefined
  })

  const inClass = student ? data.classes.filter((c) => (c.memberIds ? c.memberIds.includes(student.id) : student.classId === c.id)) : []
  try {
    const drafts = await cookRemarks({
      brief: student ? studentBrief(data, student) : '',
      tone,
      coverage,
      prompt,
      samples,
      refs,
      form: student ? inClass.some((c) => c.isFormClass) : data.classes.some((c) => c.isFormClass),
      refine: refine?.text,
      count,
    })
    await mutateRemarks(u, (s) => {
      delete s.jobs[key]
      if (!student) {
        const made: StudioDraft[] = drafts.map((text) => ({ id: newId(), text, tone, coverage, prompt, codes, createdAt: nowIso() }))
        s.studio = [...made, ...(s.studio ?? [])].slice(0, 60)
        return
      }
      const target = refine && s.remarks.find((r) => r.id === refine.id)
      if (target) {
        target.history = [{ text: target.text, at: target.updatedAt, prompt: target.prompt }, ...(target.history ?? [])].slice(0, 50)
        target.text = drafts[0]
        target.prompt = prompt || target.prompt
        target.updatedAt = nowIso()
        return
      }
      const made: Remark[] = drafts.map((text) => ({ id: newId(), studentId: student.id, text, status: 'draft', tone, coverage, prompt, createdAt: nowIso(), updatedAt: nowIso() }))
      s.remarks.unshift(...made)
    })
  } catch (err) {
    const error = err instanceof Error ? err.message : 'Could not write the remark.'
    await mutateRemarks(u, (s) => void (s.jobs[key] = { status: 'error', error, startedAt, refineId: body.refineId }))
  }
}
