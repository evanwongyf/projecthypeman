import { useEffect, useState } from 'react'
import { useTabVisible } from '../tabs-context'
import type { ItemType, Manifest } from './model'

/** The time now, ticking each second while the page is in front. */
export function useSecond(): number {
  const visible = useTabVisible()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!visible) return
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [visible])
  return now
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

/** The two largest units between two moments, by the calendar: "1 year, 2 months". */
export function gap(a: number, b: number): string {
  if (b < a) [a, b] = [b, a]
  const from = new Date(a)
  const to = new Date(b)
  let months = (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth()
  const plus = (n: number) => {
    const d = new Date(from)
    d.setDate(1)
    d.setMonth(d.getMonth() + n)
    d.setDate(Math.min(from.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()))
    return d.getTime()
  }
  if (plus(months) > b) months--
  const rest = b - plus(months)
  const days = Math.floor(rest / 86_400_000)
  const parts: [number, string][] = [
    [Math.floor(months / 12), 'year'],
    [months % 12, 'month'],
    [days, 'day'],
    [Math.floor(rest / 3_600_000) % 24, 'hour'],
    [Math.floor(rest / 60_000) % 60, 'minute'],
  ]
  const first = parts.findIndex(([n]) => n > 0)
  if (first < 0) return 'less than a minute'
  return parts
    .slice(first, first + 2)
    .filter(([n]) => n > 0)
    .map(([n, w]) => plural(n, w))
    .join(', ')
}

/** Time still to go. A hair under a year reads as a year, not as 11 months and 29 days. */
export const until = (now: number, at: number) => gap(now, at + Math.max(0, at - now) * 0.002)

export const longDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })
export const longTime = (iso: string) => new Date(iso).toLocaleString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' })

const NAMES: Record<ItemType, string> = { reflection: 'reflection', letter: 'letter', photo: 'photo', voice: 'voice note', prediction: 'prediction' }

/** "3 reflections, 1 photo" */
export function contents(m: Manifest): string {
  return (Object.keys(NAMES) as ItemType[])
    .filter((k) => m[k])
    .map((k) => plural(m[k]!, NAMES[k]))
    .join(', ')
}

/** For a datetime-local field, which has no time zone of its own. */
export function toLocalField(iso: string | null): string {
  if (!iso) return ''
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}
