import { useEffect, useRef, useState, type ReactNode } from 'react'

/** A button for something that shouldn't happen by accident: it has to be held down. */
export function HoldButton({ children, seconds = 1.4, disabled, onHeld }: { children: ReactNode; seconds?: number; disabled?: boolean; onHeld: () => void }) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [held, setHeld] = useState(false)

  const stop = () => {
    clearTimeout(timer.current)
    setHeld(false)
  }
  const start = () => {
    if (disabled || held) return
    setHeld(true)
    timer.current = setTimeout(() => {
      setHeld(false)
      onHeld()
    }, seconds * 1000)
  }
  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <button
      type="button"
      className="ks-hold"
      data-held={held}
      disabled={disabled}
      style={{ '--hold': `${seconds}s` } as React.CSSProperties}
      onPointerDown={(e) => e.button === 0 && start()}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        if (!e.repeat) start()
      }}
      onKeyUp={(e) => {
        e.preventDefault()
        stop()
      }}
      onBlur={stop}
      // Screen readers click without pressing; there is nothing to hold.
      onClick={(e) => {
        if (e.detail === 0 && !disabled && !held) onHeld()
      }}
    >
      <span>{children}</span>
    </button>
  )
}
