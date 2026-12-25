import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { worksheetCode } from '../lib/codes'
import type { ProjectEntry } from '../lib/worksheet'
import { Select } from './Select'
import { api } from '../lib/api'
import { useData } from '../lib/data-context'
import { todayIso } from '../lib/format'
import type { Homework } from '../lib/types'
import { Field } from './Field'
import { Modal } from './Modal'
import { rosterOf } from '../lib/roster'
import { loadPaper } from '../lib/worksheet-paper'

export function HomeworkFormModal({
  classId,
  homework,
  onClose,
}: {
  classId: string
  /** Omit to create. */
  homework?: Homework
  onClose: () => void
}) {
  const { data, reload } = useData()
  const { classes, students } = data
  const cls = classes.find((c) => c.id === classId)
  const rosterSize = rosterOf(cls, students).length

  const [title, setTitle] = useState(homework?.title ?? '')
  const [description, setDescription] = useState(homework?.description ?? '')
  const [dueDate, setDueDate] = useState(homework?.dueDate ?? todayIso())
  const [worksheetId, setWorksheetId] = useState(homework?.worksheetId ?? '')
  const [projects, setProjects] = useState<ProjectEntry[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  // Worksheets from the Worksheet Studio that are ready to hand out.
  useEffect(() => {
    fetch('/api/worksheet-projects', { credentials: 'same-origin', cache: 'no-store' })
      .then((r) => (r.ok ? (r.json() as Promise<ProjectEntry[]>) : []))
      .then((list) => setProjects(list.filter((p) => p.status === 'done')))
      .catch(() => setProjects([]))
  }, [])
  const linked = projects?.find((p) => p.id === worksheetId)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return setError('A title is required.')
    if (!dueDate) return setError('A due date is required.')

    setBusy(true)
    setError(null)
    try {
      const body = {
        title: title.trim(),
        description: description.trim(),
        dueDate,
        worksheetId: worksheetId || null,
        worksheetName: linked?.projectName ?? homework?.worksheetName,
      }
      let id = homework?.id
      if (homework) await api.updateHomework(homework.id, body)
      else id = (await api.createHomework({ classId, ...body })).id
      // A linked worksheet brings its questions and their marks into item
      // analysis, unless the paper is already set up (it then offers a sync).
      if (id && worksheetId && !homework?.questions?.length) {
        const paper = await loadPaper(worksheetId).catch(() => null)
        if (paper) await api.setHomeworkQuestions(id, paper, false).catch(() => undefined)
      }
      await reload()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save.')
      setBusy(false)
    }
  }

  return (
    <Modal
      wide
      eyebrow={homework ? 'Edit homework' : `New homework · ${cls?.name ?? 'class'}`}
      title={homework ? homework.title : 'Set homework'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="homework-form" className="btn btn-primary" disabled={busy}>
            {busy ? 'Saving…' : homework ? 'Save' : 'Assign'}
          </button>
        </>
      }
    >
      <form id="homework-form" onSubmit={submit} className="space-y-4">
        <Field label="Title" required>
          <input
            className="field"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Workbook 3B, pages 44–47"
            autoFocus
            required
          />
        </Field>

        <Field label="Description">
          <textarea
            className="field"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What to do, what to bring, anything to watch for."
            rows={4}
          />
        </Field>

        <Field label="Due date" required>
          <input
            className="field mono"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />
        </Field>

        <Field label="Worksheet" hint="optional; its questions and marks set up item analysis">
          <Select
            ariaLabel="Linked worksheet"
            value={worksheetId}
            onChange={(v) => {
              setWorksheetId(v)
              const p = projects?.find((x) => x.id === v)
              if (p && !title.trim()) setTitle(p.title || p.projectName)
            }}
            options={[
              { value: '', label: projects === null ? 'Loading worksheets…' : projects.length ? 'No worksheet' : 'No finished worksheets yet' },
              ...(projects ?? []).map((p) => ({ value: p.id, label: `${worksheetCode(p.id)} · ${p.projectName}${p.level ? ` · ${p.level}` : ''}` })),
              // Keep a link to a worksheet that has since been deleted visible, so saving doesn't drop it silently.
              ...(homework?.worksheetId && projects && !projects.some((p) => p.id === homework.worksheetId)
                ? [{ value: homework.worksheetId, label: `${worksheetCode(homework.worksheetId)} · ${homework.worksheetName ?? 'Worksheet'} (not found)` }]
                : []),
            ]}
          />
          {worksheetId && (
            <Link to={`/worksheets/library/${worksheetId}`} className="mt-1.5 inline-block text-xs underline" onClick={onClose}>
              Open {worksheetCode(worksheetId)} in the Worksheet Studio →
            </Link>
          )}
        </Field>

        {error && (
          <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}

        {!homework && (
          <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
            {rosterSize === 0
              ? 'No students in this class yet, add some and they will show up on this homework.'
              : `All ${rosterSize} ${rosterSize === 1 ? 'student' : 'students'} in ${cls?.name} start out assigned.`}
          </p>
        )}
      </form>
    </Modal>
  )
}
