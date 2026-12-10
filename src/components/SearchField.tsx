import { useEffect, useRef, useState } from 'react'
import type { InputHTMLAttributes } from 'react'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'> & {
  value: string
  onChange: (value: string) => void
  /** How long typing must pause before the page filters, in ms. */
  delay?: number
}

/**
 * A search box that always keeps up with typing. The box holds its own text,
 * so each letter shows at once, and the page only re-filters once typing
 * pauses. On a phone or iPad, filtering a long list on every keystroke froze
 * the page and the letters never appeared. Search text is not kept as a draft.
 */
export function SearchField({ value, onChange, delay = 220, onKeyDown, onBlur, ...rest }: Props) {
  const [text, setText] = useState(value)
  const sent = useRef(value)
  const timer = useRef<number | undefined>(undefined)
  const latest = useRef(onChange)
  latest.current = onChange

  // The page cleared or changed the search itself (a reset button, a pick).
  useEffect(() => {
    if (value !== sent.current) {
      sent.current = value
      setText(value)
    }
  }, [value])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const emit = (v: string) => {
    window.clearTimeout(timer.current)
    if (v === sent.current) return
    sent.current = v
    latest.current(v)
  }

  return (
    <input
      {...rest}
      type="search"
      value={text}
      enterKeyHint="search"
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      data-no-draft=""
      onChange={(e) => {
        const v = e.target.value
        setText(v)
        window.clearTimeout(timer.current)
        // Clearing the box shows everything straight away.
        if (!v) emit(v)
        else timer.current = window.setTimeout(() => emit(v), delay)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') emit(e.currentTarget.value)
        onKeyDown?.(e)
      }}
      onBlur={(e) => {
        emit(e.currentTarget.value)
        onBlur?.(e)
      }}
    />
  )
}
