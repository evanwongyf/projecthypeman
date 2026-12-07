import { Children, Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode, type SVGProps } from 'react'
import './math-text.css'

/**
 * Maths in running text, set the way a textbook sets it.
 *
 *   3/4, 6w/5, p/3          a stacked fraction: numerator above, denominator below
 *   (2 + 2)/3, 5/(1 + 4)    a bracket over or under the bar loses its brackets
 *   2 1/3                   a mixed number: the whole, then the stacked fraction
 *   3 + 4 × (5 − 2) = 15    signs spaced evenly, ÷ drawn large, brackets set light
 *
 * A fraction is never left as "2/3" on screen. Units with a slash (km/h, $3/kg)
 * are left alone because their denominator is not a number.
 */

/** A stacked fraction. The parts may hold their own maths, e.g. 2 + 2 over 3. */
export function Frac({ n, d }: { n: ReactNode; d: ReactNode }) {
  return (
    <span className="lx-frac">
      <b>{n}</b>
      <i>{d}</i>
    </span>
  )
}

const GROUP = String.raw`\((?:[^()]|\([^()]*\))*\)`
const NUMER = String.raw`${GROUP}|\d+(?:\.\d+)?[a-z]?|\b[a-z]`
const DENOM = String.raw`${GROUP}|\d+(?:\.\d+)?`
/** numerator/denominator, not inside a longer word or a date such as 12/3/2024. */
const FRAC = new RegExp(String.raw`(?<![\w.)/])(${NUMER})\/(${DENOM})(?!(?!s\b)[\w/])`, 'g')

/** Signs between two pieces of maths: before it a number, letter, bracket or ?, after it the same. */
const SIGN = /(?<=[\w)?%°²³′¢])\s*([×÷+−=<>≈≠≤≥])\s*(?=[\w(?$√−])/g

const unwrap = (g: string) => (g.startsWith('(') && g.endsWith(')') ? g.slice(1, -1) : g)

/** Plain text with its signs and brackets set. */
function signs(s: string, key: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of s.matchAll(SIGN)) {
    if (m.index! > last) out.push(...brackets(s.slice(last, m.index), `${key}t${k}`))
    const sign = m[1]
    out.push(
      <span key={`${key}s${k}`} className={`lx-op ${sign === '÷' ? 'lx-div' : ''}`}>
        {sign}
      </span>
    )
    last = m.index! + m[0].length
    k++
  }
  if (last < s.length) out.push(...brackets(s.slice(last), `${key}t${k}`))
  return out
}

/** Brackets that hold maths are set lighter, so the numbers inside stand out. */
function brackets(s: string, key: string): ReactNode[] {
  if (!/[()]/.test(s) || !/\d/.test(s)) return [s]
  return s.split(/([()])/).map((p, i) =>
    p === '(' || p === ')' ? (
      <span key={`${key}b${i}`} className="lx-par">
        {p}
      </span>
    ) : (
      p
    )
  )
}

/** A run of maths: fractions stacked, signs spaced, brackets set. */
export function mathParts(s: string, key = 'm'): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of s.matchAll(FRAC)) {
    if (m.index! > last) out.push(...signs(s.slice(last, m.index), `${key}${k}`))
    out.push(<Frac key={`${key}f${k}`} n={mathParts(unwrap(m[1]), `${key}n${k}`)} d={mathParts(unwrap(m[2]), `${key}d${k}`)} />)
    last = m.index! + m[0].length
    k++
  }
  if (last < s.length) out.push(...signs(s.slice(last), `${key}${k}`))
  return out
}

/** Text with its maths set: fractions stacked, signs spaced. Anything that is not a string is passed through. */
export function withFracs(o: ReactNode): ReactNode {
  if (typeof o === 'number') return o
  if (typeof o !== 'string') return o != null && typeof o === 'object' ? deepFracs(o) : o
  if (!/[/×÷+−=<>≈≠≤≥()]/.test(o)) return o
  const parts = mathParts(o)
  return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : <Fragment>{parts}</Fragment>
}

/**
 * withFracs through a whole tree: every string inside plain HTML elements (and
 * fragments) gets its fractions stacked. Pictures (svg) and components are left alone.
 */
export function deepFracs(node: ReactNode): ReactNode {
  if (typeof node === 'string') return withFracs(node)
  if (node == null || typeof node !== 'object') return node
  if (Array.isArray(node)) return Children.map(node, deepFracs)
  if (!isValidElement(node)) return node
  const el = node as ReactElement<{ children?: ReactNode; className?: string }>
  if (el.type === 'svg' || /\blx-(frac|op|par)\b/.test(el.props.className ?? '')) return el
  if ((typeof el.type === 'string' || el.type === Fragment) && el.props.children != null) return cloneElement(el, {}, Children.map(el.props.children, deepFracs))
  return el
}

/** The mark on a true or false button: a white round badge with a green tick or a red cross. */
export function TfBadge({ value }: { value: boolean }) {
  return (
    <i className={`tf-badge ${value ? 'is-true' : 'is-false'}`} aria-hidden>
      <svg viewBox="0 0 20 20">{value ? <path d="M4 10.5 L8.3 14.6 L16 5.6" /> : <path d="M5 5 L15 15 M15 5 L5 15" />}</svg>
    </i>
  )
}

/** "True" or "False" as an option: the word with its badge. Other options come back as they are. */
export function tfOption(o: ReactNode): ReactNode {
  if (o !== 'True' && o !== 'False') return o
  return (
    <span className="tf-option">
      <TfBadge value={o === 'True'} />
      {o}
    </span>
  )
}

const SVG_FRAC = /^(.*?)(?:(\d+)\s)?(\d+)\/(\d+)(.*)$/

/**
 * Text inside an svg with its fraction stacked: "2 1/2" draws the 2, then 1 over 2
 * with a bar between. Text with no fraction comes back as a plain <text>.
 * (x, y) is where the plain text's baseline would be.
 */
export function SvgMath({ x, y, text, size = 14, anchor = 'middle', ...rest }: { x: number; y: number; text: string; size?: number; anchor?: 'start' | 'middle' | 'end' } & Omit<SVGProps<SVGTextElement>, 'x' | 'y'>) {
  const m = text.match(SVG_FRAC)
  if (!m || /\d\/\d+\//.test(text)) return (
    <text x={x} y={y} fontSize={size} textAnchor={anchor} {...rest}>
      {text}
    </text>
  )
  const [, pre, whole, n, d, post] = m
  const head = `${pre}${whole ?? ''}`
  const fs = size * 0.82
  const cw = (t: string, f: number) => t.length * f * 0.58
  const fw = Math.max(cw(n, fs), cw(d, fs)) + size * 0.3
  const gap = head ? size * 0.18 : 0
  const total = cw(head, size) + gap + fw + cw(post, size)
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - total : x - total / 2
  const fx = x0 + cw(head, size) + gap
  const bar = y - size * 0.32
  return (
    <g {...(rest as SVGProps<SVGGElement>)}>
      {head && (
        <text x={x0} y={y} fontSize={size} textAnchor="start">
          {head}
        </text>
      )}
      <text x={fx + fw / 2} y={bar - size * 0.14} fontSize={fs} textAnchor="middle">
        {n}
      </text>
      <line x1={fx} x2={fx + fw} y1={bar} y2={bar} stroke="currentColor" strokeWidth={Math.max(1.2, size * 0.09)} strokeLinecap="round" />
      <text x={fx + fw / 2} y={bar + fs * 0.86} fontSize={fs} textAnchor="middle">
        {d}
      </text>
      {post && (
        <text x={fx + fw} y={y} fontSize={size} textAnchor="start">
          {post}
        </text>
      )}
    </g>
  )
}
