import { useEffect, useState } from 'react'
import type { WorksheetJob } from '../../lib/worksheet'

/** m:ss for a duration in ms. */
export function clock(ms: number) {
  const s = Math.max(0, Math.round(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/** How long a finished job took, from the server's own start and finish times. */
export function took(job: WorksheetJob | null): number | null {
  if (!job?.startedAt || !job.finishedAt) return null
  const ms = Date.parse(job.finishedAt) - Date.parse(job.startedAt)
  return Number.isFinite(ms) ? ms : null
}

/**
 * A live count of how long the job has run, ticking four times a second.
 * Starts from when this page pressed the button, or the server's start time
 * for a job opened mid-run; freezes at `stoppedAt` once the job is done.
 */
export function Elapsed({ job, localStart, stoppedAt }: { job: WorksheetJob | null; localStart: number | null; stoppedAt?: number | null }) {
  const [now, setNow] = useState(() => Date.now())
  const running = stoppedAt == null
  useEffect(() => {
    if (!running) return
    const t = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(t)
  }, [running])
  const server = job?.startedAt ? Date.parse(job.startedAt) : NaN
  const start = localStart ?? (Number.isFinite(server) ? server : now)
  return <span className="mono tabular-nums">{clock((stoppedAt ?? now) - start)}</span>
}
