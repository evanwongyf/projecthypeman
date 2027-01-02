import type { ReactNode } from 'react'
import { formatAngle, type Unit } from '../../lib/navigation/model'
import { nav } from '../../lib/navigation/store'

/** What a navigation page shows until the book arrives, or if it cannot be read. */
export function Status({ error, loading }: { error: string | null; loading: boolean }) {
  if (error)
    return (
      <p className="text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
        {error}
      </p>
    )
  return loading ? <p className="label">loading…</p> : null
}

/** A figure in the size it is read at. */
export function Readout({ label, value, tone, note }: { label: string; value: ReactNode; tone?: 'warn' | 'go'; note?: string }) {
  return (
    <div className="nav-readout" data-tone={tone}>
      <span>{label}</span>
      <b>{value}</b>
      {note && <span style={{ textTransform: 'none', letterSpacing: 0 }}>{note}</span>}
    </div>
  )
}

export const Angle = ({ mils, unit }: { mils: number; unit: Unit }) => <>{formatAngle(mils, unit)}</>

/** Mils or degrees, saved to the account so every page agrees. */
export function UnitToggle({ unit }: { unit: Unit }) {
  return (
    <div className="seg" role="group" aria-label="Angle unit">
      {(['mils', 'degrees'] as const).map((u) => (
        <button key={u} type="button" className={unit === u ? 'on' : ''} onClick={() => void nav.saveSettings({ unit: u }).catch(() => {})}>
          {u === 'mils' ? 'Mils' : 'Degrees'}
        </button>
      ))}
    </div>
  )
}

/** The sheet every page in this mode draws on, named once. */
export function SheetNote({ children }: { children?: ReactNode }) {
  return (
    <p className="nav-hint">
      Drawn on <b>TANJONG MERBAU</b>, sheet 3, 1:50 000 — an invented sheet, generated relief, not for navigation. {children}
    </p>
  )
}
