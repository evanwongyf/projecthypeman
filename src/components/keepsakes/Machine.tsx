import { forwardRef, useImperativeHandle, useRef } from 'react'

export type MachineHandle = { press: (key: string) => void; carriage: (x: number) => void }

const ROWS = ['1234567890-', 'qwertyuiop', "asdfghjkl;'", 'zxcvbnm,.?']

/** The typewriter under the page: its roller follows the caret, and its keys go down as you type. */
export const Machine = forwardRef<MachineHandle, { onType: (ch: string) => void }>(function Machine({ onType }, ref) {
  const keys = useRef(new Map<string, HTMLButtonElement>())
  const platen = useRef<HTMLDivElement>(null)

  // Written straight to the elements: a key press shouldn't re-render the page.
  useImperativeHandle(ref, () => ({
    press(key) {
      const el = keys.current.get(key.toLowerCase())
      if (!el) return
      el.dataset.on = 'true'
      setTimeout(() => delete el.dataset.on, 110)
    },
    carriage(x) {
      if (platen.current) platen.current.style.translate = `${((0.5 - x) * 70).toFixed(1)}px 0`
    },
  }))

  const key = (k: string, cls = 'tw-key') => (
    <button
      key={k}
      type="button"
      tabIndex={-1}
      ref={(el) => {
        if (el) keys.current.set(k, el)
      }}
      className={cls}
      aria-label={k === ' ' ? 'Space' : k}
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => onType(e.shiftKey ? k.toUpperCase() : k)}
    >
      {k === ' ' ? '' : k.toUpperCase()}
    </button>
  )

  return (
    <div className="tw-machine">
      <div ref={platen} className="tw-platen" />
      <div className="tw-body">
        {ROWS.map((r) => (
          <div key={r} className="tw-row">
            {[...r].map((k) => key(k))}
          </div>
        ))}
        <div className="tw-row !mb-0">{key(' ', 'tw-key tw-space')}</div>
      </div>
    </div>
  )
})
