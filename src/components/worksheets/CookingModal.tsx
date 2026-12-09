import { useEffect, useState } from 'react'
import { useTabVisible } from '../../lib/tabs-context'
import type { WorksheetJob } from '../../lib/worksheet'
import { ChefScene } from './ChefScene'
import { clock, Elapsed, took } from './timer'

/** What the chef is up to, one line at a time while the worksheet cooks. */
const STEPS = [
  'Chopping the numbers…',
  'Picking questions from the book…',
  'Adding a pinch of fractions…',
  'Stirring in the diagrams…',
  'Seasoning with word problems…',
  'Tasting every answer…',
  'Plating the answer key…',
]

/**
 * The generator's kitchen: a pixel chef cooks the worksheet while the clock
 * runs, then cheers when it is served, with the time it took and a way to the
 * finished project. It can't be dismissed mid-cook (the form behind is locked
 * anyway); the project is saved either way, so leaving the page is safe.
 */
export function CookingModal({
  job,
  localStart,
  doneAt,
  onOpen,
  onClose,
}: {
  job: WorksheetJob
  localStart: number | null
  /** When this page saw the job finish: the clock stops here if the server has no finish time. */
  doneAt: number | null
  onOpen: () => void
  onClose: () => void
}) {
  const visible = useTabVisible()
  const cooking = job.status === 'pending' || job.status === 'running'
  const state = cooking ? 'cooking' : job.status === 'done' ? 'done' : 'error'
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!cooking) return
    const t = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 3200)
    return () => window.clearInterval(t)
  }, [cooking])

  useEffect(() => {
    if (!visible || cooking) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Enter' && state === 'done') onOpen()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, cooking, state, onClose, onOpen])

  // The server's own start and finish give the true time; the page's clock is the fallback.
  const server = took(job)
  const stoppedAt = cooking ? null : server != null && localStart == null ? null : (doneAt ?? Date.now())

  return (
    <div className="cook-overlay" style={visible ? undefined : { display: 'none' }} role="dialog" aria-modal="true" aria-label="Cooking the worksheet">
      <div className="cook-card panel">
        <p className="label text-center">{cooking ? 'worksheet studio · now cooking' : state === 'done' ? 'order up!' : 'kitchen trouble'}</p>
        <h2 className="mt-1 truncate text-center text-lg font-semibold tracking-tight">{job.title || job.projectName || 'Worksheet'}</h2>

        <div className={`cook-stage ${state}`}>
          <ChefScene state={state} />
        </div>

        <div className="cook-clock" aria-live="off">
          <span className="label">{cooking ? 'cooking for' : state === 'done' ? 'served in' : 'stopped after'}</span>
          <span className={`cook-time${cooking ? '' : ' stopped'}`}>
            {!cooking && server != null && localStart == null ? (
              <span className="mono tabular-nums">{clock(server)}</span>
            ) : (
              <Elapsed job={job} localStart={localStart} stoppedAt={stoppedAt} />
            )}
          </span>
        </div>

        <p className="cook-step" aria-live="polite">
          {cooking ? STEPS[step] : state === 'done' ? 'Fresh out of the pot, with its answer key. Bon appétit!' : (job.error ?? 'Something went wrong in the kitchen.')}
        </p>

        {cooking ? (
          <p className="text-center text-xs" style={{ color: 'var(--ink-faint)' }}>
            It's saved as a project in the Library, so it's fine to leave this page.
          </p>
        ) : (
          <div className="mt-1 flex justify-center gap-2">
            <button type="button" className="btn" onClick={onClose}>
              {state === 'done' ? 'Cook another' : 'Close'}
            </button>
            {state === 'done' && (
              <button type="button" className="btn btn-primary" onClick={onOpen} autoFocus>
                Go to project →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

