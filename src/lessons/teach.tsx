import { createContext, Fragment, useContext, useEffect, useState, type ReactNode } from 'react'
import './teach.css'
import type { SlideDef } from './decks'
import { useSlide, useSteps, type Scene } from './kit'
import { withFracs } from './math-text'
import { sfx } from './sfx'
import { Backdrop } from './scenes'
import { CAST, Sprite, type CastId } from './pixel'
import { REMARKS } from './teach-remarks'

/**
 * Teaching slides: the part of a lesson where the teacher explains, before the
 * class practises. They sit in the same painted, pixel world as the activities:
 * the deck's scene behind, a framed board for the picture, step cards that
 * build up one press at a time, and a character who chips in with a remark.
 *
 *   Explain   a concept, beat by beat, with a picture that changes as it goes
 *             (also "Why it works" and "Where we see it", the same slide with
 *             its own plaque, for the reasoning behind a rule and for the
 *             places in real life where the idea turns up)
 *   Worked    a worked example: the question, each line of working, and why
 *   TwoWays   one question, two correct methods side by side, and when each helps
 *   WatchOut  a common mistake next to the right way, and why
 *   Remember  the key ideas and words to keep
 *   Check     questions for the class, each answer revealed after they try
 *
 * Text markup: *word* is highlighted, a/b becomes a fraction. In Eq,
 * [[part|note]] puts an arrow and a note under part, [[part^note]] above it.
 * A remark may start with a speaker: "bolt: ...", "jessie: ...", "kai: ...".
 */

export type Beat = { say: string; show?: ReactNode; remark?: string }
/** An explaining slide wears one of three plaques: the idea, the reasoning, or the real world. */
export type ExplainKind = 'explain' | 'why' | 'real' | 'trick'
export type Way = { name: string; lines: ReactNode[]; show?: ReactNode }
export type WorkLine = { work: ReactNode; why?: string; show?: ReactNode }
export type Point = { term?: string; text: string; show?: ReactNode }
export type CheckQ = { q: string; show?: ReactNode; a: string; how?: string }

// ---------------------------------------------------------------------------
// The deck around the slide: its scene, and which remarks belong to it.
// ---------------------------------------------------------------------------

type TeachDeck = { deck: string; scene: Scene; index?: number }
const TeachCtx = createContext<TeachDeck>({ deck: '', scene: 'class' })

/** Which deck a teaching slide is in, and where in the deck it sits. */
export const useTeachSpot = () => useContext(TeachCtx)

/** decks.tsx wraps each teaching slide in this, so it takes its deck's scene. */
export function TeachFrame({ deck, scene, index, children }: TeachDeck & { children: ReactNode }) {
  return <TeachCtx.Provider value={{ deck, scene, index }}>{children}</TeachCtx.Provider>
}

type Entry = string | null | undefined | (string | null)[]

/** The entries written for this slide in teach-remarks, one per beat (or step). */
function useEntries(id: string): Entry[] {
  const { deck } = useContext(TeachCtx)
  return REMARKS[`${deck}/${id}`] ?? REMARKS[id] ?? []
}

/** Just the remarks. */
function useRemarks(id: string): (string | undefined)[] {
  return useEntries(id).map((e) => (Array.isArray(e) ? e[0] : e) ?? undefined)
}

/** Callouts for a picture: "<text" on the left, ">text" on the right, "^text" above, "_text" below; "!" after the side makes it pink. */
function calloutsOf(e: Entry): Callout[] {
  if (!Array.isArray(e)) return []
  return e.slice(1).flatMap((t) => {
    if (!t) return []
    const side = ({ '<': 'left', '>': 'right', '^': 'top', _: 'bottom' } as const)[t[0] as '<' | '>' | '^' | '_'] ?? 'right'
    let text = /^[<>^_]/.test(t) ? t.slice(1) : t
    let tone: Callout['tone'] = 'yellow'
    if (text[0] === '!' || text[0] === '+') {
      tone = text[0] === '!' ? 'pink' : 'green'
      text = text.slice(1)
    }
    return [{ text, side, tone }]
  })
}

// ---------------------------------------------------------------------------
// Text
// ---------------------------------------------------------------------------

/** Turns *word* into a highlight and stacks fractions. */
export function md(text: ReactNode): ReactNode {
  if (typeof text !== 'string') return text
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <mark key={i}>{signs(withFracs(part.slice(1, -1)))}</mark> : <Fragment key={i}>{signs(withFracs(part))}</Fragment>
  )
}

/** The division sign is tiny in most fonts; draw it big and bold so it reads from the back of the room. */
function signs(o: ReactNode): ReactNode {
  if (Array.isArray(o)) return o.map((x, i) => <Fragment key={i}>{signs(x)}</Fragment>)
  if (typeof o !== 'string' || !o.includes('÷')) return o
  return o.split('÷').map((s, i) => (
    <Fragment key={i}>
      {i > 0 && <span className="lx-div">÷</span>}
      {s}
    </Fragment>
  ))
}

const SPEAKERS: Record<string, CastId> = { pip: 'pip', bolt: 'bolt', jessie: 'jessie', kai: 'ravi' }

/** "bolt: text" → who and text; otherwise the default speaker. */
function speaker(remark: string, fallback: CastId): { who: CastId; text: string } {
  const m = /^(pip|bolt|jessie|kai):\s*/i.exec(remark)
  return m ? { who: SPEAKERS[m[1].toLowerCase()], text: remark.slice(m[0].length) } : { who: fallback, text: remark }
}

/** Text that types itself out, like the dialogue in the stories. */
function useTyped(text: string) {
  const { active } = useSlide()
  const [shown, setShown] = useState({ text: '', n: 0 })
  useEffect(() => {
    if (!active) return
    const id = window.setInterval(
      () =>
        setShown((s) => {
          if (s.text !== text) return { text, n: 2 }
          if (s.n >= text.length) window.clearInterval(id)
          return s.n >= text.length ? s : { text, n: s.n + 2 }
        }),
      16
    )
    return () => window.clearInterval(id)
  }, [text, active])
  return shown.text === text ? text.slice(0, shown.n) : ''
}

/** A character at the bottom of the slide, saying the remark. */
function Guide({ remark, fallback, mood }: { remark?: string; fallback: CastId; mood?: 'oops' | 'yay' }) {
  const said = remark ? speaker(remark, fallback) : undefined
  const typed = useTyped(said?.text ?? '')
  if (!said)
    return (
      <div className="tc-guide is-quiet">
        <div className="tc-guide-char">
          <Sprite name={CAST[fallback].sprite} size={4.2} />
        </div>
      </div>
    )
  const c = CAST[said.who]
  return (
    <div className={`tc-guide ${mood ? `is-${mood}` : ''}`}>
      <div className="tc-guide-char" key={said.who}>
        <Sprite name={c.sprite} size={4.2} />
      </div>
      <div className="tc-say" key={said.text}>
        <span className="tc-say-who" style={{ background: c.colour }}>
          {c.name}
        </span>
        <p>
          {md(typed)}
          <span className="tc-say-rest">{said.text.slice(typed.length)}</span>
        </p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Frame
// ---------------------------------------------------------------------------

const KIND: Record<string, { label: string; icon: string; who: CastId }> = {
  explain: { label: 'Learn', icon: '★', who: 'pip' },
  why: { label: 'Why it works', icon: '∵', who: 'bolt' },
  real: { label: 'Where we see it', icon: '◎', who: 'jessie' },
  trick: { label: 'Memory trick', icon: '✦', who: 'ravi' },
  worked: { label: 'Worked example', icon: '✎', who: 'bolt' },
  two: { label: 'Two ways', icon: '⇄', who: 'ravi' },
  watch: { label: 'Watch out', icon: '!', who: 'jessie' },
  remember: { label: 'Remember', icon: '♥', who: 'ravi' },
  check: { label: 'Your turn', icon: '?', who: 'pip' },
}

function Frame({ kind, title, children, guide }: { kind: keyof typeof KIND; title: string; children: ReactNode; guide?: ReactNode }) {
  const { scene } = useContext(TeachCtx)
  const k = KIND[kind]
  return (
    <div className={`tc is-${kind}`}>
      <Backdrop scene={scene} quiet />
      <header className="tc-head">
        <span className="tc-kind">
          <i>{k.icon}</i>
          {k.label}
        </span>
        <h2>{md(title)}</h2>
      </header>
      <div className="tc-main">{children}</div>
      {guide}
    </div>
  )
}

/** A framed board for a picture, like a little retro window. */
function Board({ children, tag, at }: { children: ReactNode; tag?: string; at?: number }) {
  return (
    <div className="tc-board">
      <div className="tc-board-bar">
        <i />
        <i />
        <i />
        {tag && <span>{tag}</span>}
      </div>
      <div className="tc-visual" key={at}>
        {children}
      </div>
    </div>
  )
}

/** The picture for step k: the latest one given at or before it. */
function latest<T extends { show?: ReactNode }>(items: T[], k: number, first?: ReactNode) {
  for (let i = Math.min(k, items.length - 1); i >= 0; i--) if (items[i].show !== undefined) return { el: items[i].show, at: i }
  return { el: first, at: -1 }
}

const state = (i: number, k: number) => (i < k ? 'is-past' : i === k ? 'is-now' : 'is-next')

// ---------------------------------------------------------------------------
// Slides
// ---------------------------------------------------------------------------

export function Explain({ id, title, beats, show, kind = 'explain' }: { id: string; title: string; beats: Beat[]; show?: ReactNode; kind?: ExplainKind }) {
  const [k] = useSteps(beats.length, { onMove: () => sfx.flip() })
  const entries = useEntries(id)
  const remarks = beats.map((b, i) => b.remark ?? (Array.isArray(entries[i]) ? (entries[i] as (string | null)[])[0] : (entries[i] as string | null | undefined)) ?? undefined)
  const pic = latest(beats, k, show)
  const notes = calloutsOf(entries[k])
  const talks = remarks.some(Boolean)
  return (
    <Frame kind={kind} title={title} guide={talks ? <Guide remark={remarks[k]} fallback={KIND[kind].who} /> : undefined}>
      <div className={`tc-body ${pic.el ? '' : 'is-text'}`}>
        {pic.el && (
          <Board tag={`step ${k + 1} of ${beats.length}`} at={notes.length ? 100 + k : pic.at}>
            {notes.length ? <Note notes={notes}>{pic.el}</Note> : pic.el}
          </Board>
        )}
        <ol className="tc-beats">
          {beats.map((b, i) => (
            <li key={i} className={state(i, k)}>
              <span className="tc-num">{i + 1}</span>
              <span className="tc-text">{md(b.say)}</span>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  )
}

/**
 * Lines that carry on a calculation start with "=". Each gets, before it, the
 * text of the line it carries on from up to that line's "=", drawn but unseen,
 * so the two "=" signs sit exactly one above the other in any font and size.
 * A short line with no "=" (like "$2.35") counts as the left-hand side.
 */
export function eqPads(lines: ReactNode[]): (string | undefined)[] {
  let left: string | undefined
  return lines.map((l) => {
    if (typeof l !== 'string') {
      left = undefined
      return undefined
    }
    const t = l.trim()
    if (t.startsWith('=')) return left
    const i = t.indexOf('=')
    left = i > 0 ? t.slice(0, i) : t.length <= 16 ? `${t} ` : undefined
    return undefined
  })
}
/**
 * "a = b = c" becomes "a = b" then "= c": one "=" per row. Only a plain chain
 * is split; an "=" inside brackets, or equations separated by commas, stay.
 */
export function eqChain(line: string): string[] {
  const parts: string[] = []
  let depth = 0, start = 0
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '(') depth++
    else if (ch === ')') depth--
    else if (ch === '=' && depth === 0) {
      parts.push(line.slice(start, i).trim())
      start = i + 1
    }
  }
  parts.push(line.slice(start).trim())
  const eqs = parts.length - 1 - (parts[0] === '' ? 1 : 0)
  if (eqs < 2 || parts.slice(1, -1).some((x) => /,\s/.test(x))) return [line]
  const rows = parts[0] === '' ? [`= ${parts[1]}`] : [`${parts[0]} = ${parts[1]}`]
  for (const x of parts.slice(2)) rows.push(`= ${x}`)
  return rows
}
/** Lines of working laid out as rows: chains split, and each "=" row padded under the one above. */
export function eqLayout(lines: ReactNode[]): { node: ReactNode; pad?: string }[][] {
  const rows = lines.map((l) => (typeof l === 'string' ? eqChain(l) : [l]))
  const pads = eqPads(rows.flat())
  let k = 0
  return rows.map((r) => r.map((node) => ({ node, pad: pads[k++] })))
}
/** One line of working: its rows, one "=" each, lined up. */
export const EqRows = ({ rows }: { rows: { node: ReactNode; pad?: string }[] }) => (
  <>
    {rows.map((r, i) => (
      <span key={i} style={{ display: 'block' }}>
        <EqLine pad={r.pad}>{typeof r.node === 'string' ? md(r.node) : r.node}</EqLine>
      </span>
    ))}
  </>
)
/** A line of working; given a pad, its "=" sits under the one above and any wrap stays under the "=". */
export const EqLine = ({ pad, children }: { pad?: string; children: ReactNode }) =>
  pad ? (
    <span style={{ display: 'flex' }}>
      <span aria-hidden style={{ visibility: 'hidden', whiteSpace: 'pre', flex: 'none' }}>{md(pad)}</span>
      <span>{children}</span>
    </span>
  ) : (
    <>{children}</>
  )

export function Worked({ id, title, problem, show, steps, answer }: { id: string; title: string; problem: string; show?: ReactNode; steps: WorkLine[]; answer: string }) {
  const done = steps.length
  const [k] = useSteps(steps.length + 1, { onMove: (n) => (n === done ? sfx.yes() : sfx.flip()) })
  const extra = useRemarks(id)
  const pic = latest(steps, k, show)
  const lay = eqLayout(steps.map((s) => s.work))
  const remark = k < done ? (extra[k] ?? steps[k].why) : (extra[done] ?? 'bolt: Read the question again. Does the answer make sense?')
  return (
    <Frame kind="worked" title={title} guide={<Guide remark={remark} fallback="bolt" mood={k === done ? 'yay' : undefined} />}>
      <div className="tc-problem">
        <span className="tc-problem-tag">Question</span>
        <p>{md(problem)}</p>
      </div>
      <div className={`tc-body ${pic.el ? '' : 'is-text'}`}>
        {pic.el && <Board tag="model" at={pic.at}>{pic.el}</Board>}
        <div className="tc-work">
          {steps.map((_, i) => (
            <div key={i} className={`tc-line ${state(i, k)}`}>
              <span className="tc-num">{i + 1}</span>
              <div className="tc-math">
                <EqRows rows={lay[i]} />
              </div>
            </div>
          ))}
          {k >= done && (
            <div className="tc-answer">
              <span>Answer</span>
              {md(answer)}
            </div>
          )}
        </div>
      </div>
    </Frame>
  )
}

/**
 * One question, two correct methods side by side. The class sees the first
 * method, then the second, then a line on when each one is the easy choice.
 * Comparing methods is where the maths stops being a recipe.
 */
export function TwoWays({ id, title, problem, a, b, when }: { id: string; title: string; problem: string; a: Way; b: Way; when: string }) {
  const [k] = useSteps(3, { onMove: (n) => (n === 2 ? sfx.yes() : sfx.flip()) })
  const extra = useRemarks(id)
  const remark = [extra[0] ?? `kai: ${a.name} first. Follow every line.`, extra[1] ?? `bolt: Now ${b.name}. Same answer, different road.`, extra[2] ?? when][k]
  const ways: [Way, boolean][] = [
    [a, true],
    [b, k >= 1],
  ]
  return (
    <Frame kind="two" title={title} guide={<Guide remark={remark} fallback="ravi" mood={k === 2 ? 'yay' : undefined} />}>
      <div className="tc-problem">
        <span className="tc-problem-tag">Question</span>
        <p>{md(problem)}</p>
      </div>
      <div className="tc-pair is-ways">
        {ways.map(([w, open], i) => (
          <div key={i} className={`tc-side is-way ${open ? '' : 'is-hidden'}`}>
            <div className="tc-side-head">{w.name}</div>
            {w.show && <div className="tc-side-pic">{w.show}</div>}
            <ol className="tc-way-lines">
              {w.lines.map((_, j) => (
                <li key={j} style={{ animationDelay: `${0.15 + j * 0.25}s` }}>
                  <div className="tc-math">
                    <EqRows rows={eqLayout(w.lines)[j]} />
                  </div>
                </li>
              ))}
            </ol>
            {open && <span className="tc-stamp">✓</span>}
          </div>
        ))}
      </div>
      {k >= 2 && (
        <div className="tc-whybar">
          <b>Which one?</b> {md(when)}
        </div>
      )}
    </Frame>
  )
}

export function WatchOut({ id, title, wrong, right, why }: { id: string; title: string; wrong: { work: ReactNode; show?: ReactNode }; right: { work: ReactNode; show?: ReactNode }; why: string }) {
  const [k] = useSteps(3, { onMove: (n) => (n === 0 ? sfx.no() : n === 1 ? sfx.yes() : sfx.flip()) })
  const extra = useRemarks(id)
  const remark = [extra[0] ?? 'jessie: Hmm. Lots of people write this. Can you spot what went wrong?', extra[1] ?? 'kai: Here is the right way. Compare the two.', extra[2] ?? why][k]
  return (
    <Frame kind="watch" title={title} guide={<Guide remark={remark} fallback="jessie" mood={k === 0 ? 'oops' : undefined} />}>
      <div className="tc-pair">
        <div className="tc-side is-wrong">
          <div className="tc-side-head">Not like this</div>
          {wrong.show && <div className="tc-side-pic">{wrong.show}</div>}
          <div className="tc-math">{md(wrong.work)}</div>
          <span className="tc-stamp">✗</span>
        </div>
        <div className={`tc-side is-right ${k >= 1 ? '' : 'is-hidden'}`}>
          <div className="tc-side-head">Like this</div>
          {right.show && <div className="tc-side-pic">{right.show}</div>}
          <div className="tc-math">{md(right.work)}</div>
          {k >= 1 && <span className="tc-stamp">✓</span>}
        </div>
      </div>
      {k >= 2 && extra[2] && (
        <div className="tc-whybar">
          <b>Why?</b> {md(why)}
        </div>
      )}
    </Frame>
  )
}

const POINT_TONES = ['#ffd23f', '#7fd3ff', '#ff9fc4', '#9be38a', '#c9a6ff', '#ffb36b']

export function Remember({ id, title, points }: { id: string; title: string; points: Point[] }) {
  const [k] = useSteps(points.length, { onMove: () => sfx.blip() })
  const extra = useRemarks(id)
  const remark = extra[k] ?? (k === points.length - 1 ? 'kai: That is the whole set. Keep these in your head for the practice!' : undefined)
  const cols = points.length <= 2 ? 2 : points.length === 4 ? 2 : 3
  return (
    <Frame kind="remember" title={title} guide={<Guide remark={remark} fallback="ravi" mood={k === points.length - 1 ? 'yay' : undefined} />}>
      <div className="tc-points" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {points.map((p, i) => (
          <div key={i} className={`tc-point ${i <= k ? 'is-in' : ''}`} style={{ ['--tone' as string]: POINT_TONES[i % POINT_TONES.length] }}>
            <div className="tc-point-face">
              {p.term && <h3>{md(p.term)}</h3>}
              {p.show && <div className="tc-point-pic">{p.show}</div>}
              <p>{md(p.text)}</p>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

export function Check({ id, title = 'Your turn: can you do these?', qs }: { id: string; title?: string; qs: CheckQ[] }) {
  const [k] = useSteps(qs.length * 2, { onMove: (n) => (n % 2 ? sfx.win() : sfx.flip()) })
  const extra = useRemarks(id)
  const qi = Math.floor(k / 2)
  const open = k % 2 === 1
  const q = qs[qi]
  const remark = open ? (extra[qi] ?? (q.how ? `pip: ${q.how}` : 'pip: Did you get it? Give yourself a tick!')) : 'kai: Think first. Write your answer down, then press next to check.'
  return (
    <Frame kind="check" title={title} guide={<Guide remark={remark} fallback="pip" mood={open ? 'yay' : undefined} />}>
      <div className="tc-check-count">
        {qs.map((_, i) => (
          <i key={i} className={i < qi || (i === qi && open) ? 'is-done' : i === qi ? 'is-now' : ''} />
        ))}
        <span>
          Question {qi + 1} of {qs.length}
        </span>
      </div>
      <div className={`tc-body ${q.show ? '' : 'is-text'}`} key={qi}>
        {q.show && <Board tag="look">{q.show}</Board>}
        <div className="tc-qa">
          <div className="tc-q">{md(q.q)}</div>
          <div className={`tc-a ${open ? 'is-open' : ''}`}>
            <div className="tc-a-back">?</div>
            <div className="tc-a-main">{md(q.a)}</div>
          </div>
        </div>
      </div>
    </Frame>
  )
}

// ---------------------------------------------------------------------------
// Picture helpers
// ---------------------------------------------------------------------------

/** One part of an Eq, with [[part|note]] and [[part^note]] turned into arrows and notes. */
function eqPart(text: string): ReactNode {
  return text.split(/(\[\[[^\]]+\]\])/).map((p, i) => {
    const m = /^\[\[([^|^]+)([|^])([^\]]+)\]\]$/.exec(p)
    if (!m) return <Fragment key={i}>{md(p)}</Fragment>
    return (
      <span key={i} className={`tc-ann ${m[2] === '^' ? 'is-up' : 'is-down'}`}>
        <span className="tc-ann-part">{md(m[1])}</span>
        <span className="tc-ann-note">
          <svg viewBox="0 0 20 24" aria-hidden>
            <path d="M10 22 C 4 16, 16 10, 10 2" />
            <path d="M6 6 L10 1 L14 6" />
          </svg>
          {md(m[3])}
        </span>
      </span>
    )
  })
}

/** A big line of maths, for a visual. Each "= ..." step appears in turn. */
export const Eq = ({ children, size = 1 }: { children: ReactNode; size?: number }) => {
  if (typeof children !== 'string') return <div className="tc-eq" style={{ fontSize: `${2.4 * size}em` }}>{md(children)}</div>
  const parts = children.split(/ (?==|→) /)
  const notes = children.includes('[[')
  return (
    <div className={`tc-eq ${notes ? 'has-notes' : ''}`} style={{ fontSize: `${2.4 * size}em` }}>
      {parts.map((p, i) => (
        <span key={i} className="tc-eq-step" style={{ animationDelay: `${i * 0.45}s` }}>
          {i > 0 && ' '}
          {eqPart(p)}
        </span>
      ))}
    </div>
  )
}

/** Pictures side by side. */
export const Row = ({ children, gap = 1.5 }: { children: ReactNode; gap?: number }) => (
  <div className="tc-row" style={{ gap: `${gap}em` }}>
    {children}
  </div>
)

/** Pictures one above another. */
export const Col = ({ children, gap = 1 }: { children: ReactNode; gap?: number }) => (
  <div className="tc-col" style={{ gap: `${gap}em` }}>
    {children}
  </div>
)

/** A caption under a picture. */
export const Cap = ({ children }: { children: ReactNode }) => <div className="tc-cap">{md(children)}</div>

export type Callout = { text: string; side?: 'left' | 'right' | 'top' | 'bottom'; tone?: 'yellow' | 'pink' | 'blue' | 'green' }

/** A picture with sticky-note callouts round it, each with an arrow pointing in. */
export function Note({ children, notes }: { children: ReactNode; notes: Callout[] }) {
  const by = (s: Callout['side']) => notes.filter((n) => (n.side ?? 'right') === s)
  const col = (s: 'left' | 'right' | 'top' | 'bottom') =>
    by(s).length > 0 && (
      <div className={`tc-notes is-${s}`}>
        {by(s).map((n, i) => (
          <span key={i} className={`tc-callout is-${n.tone ?? 'yellow'}`} style={{ animationDelay: `${0.4 + i * 0.35}s` }}>
            {md(n.text)}
            <svg className="tc-arrow" viewBox="0 0 40 20" aria-hidden>
              <path d="M2 10 C 14 2, 26 18, 36 10" />
              <path d="M30 5 L37 10 L30 15" />
            </svg>
          </span>
        ))}
      </div>
    )
  return (
    <div className="tc-noted">
      {col('top')}
      <div className="tc-noted-mid">
        {col('left')}
        <div className="tc-noted-pic">{children}</div>
        {col('right')}
      </div>
      {col('bottom')}
    </div>
  )
}

/** Shorthand: a picture with callouts. */
export const an = (pic: ReactNode, ...notes: (string | Callout)[]) => <Note notes={notes.map((n, i) => (typeof n === 'string' ? { text: n, side: i % 2 ? 'left' : 'right' } : n))}>{pic}</Note>

// ---------------------------------------------------------------------------
// Slide builders, so the content files stay short.
// ---------------------------------------------------------------------------

/**
 * The extras a slide may carry: notes for the teacher (shown in the notes
 * panel with N), questions to ask the class, and a setting of its own so a
 * run of teaching slides does not sit on one backdrop all lesson.
 */
export type Extra = { notes?: string[]; ask?: string[]; scene?: Scene }

/** A bare list of notes is the common case, so a builder takes either. */
const extraOf = (x?: string[] | Extra): Extra => (Array.isArray(x) ? { notes: x } : (x ?? {}))

const slide = (id: string, title: string, render: () => ReactNode, x?: string[] | Extra): SlideDef => {
  const e = extraOf(x)
  return { id: `t-${id}`, title, ref: 'Teach', render, notes: e.notes, ask: e.ask, scene: e.scene }
}

/**
 * The backdrop for the nth teaching slide of a deck. A deck's own scene comes
 * first, then the lesson moves through a few more so twenty minutes of
 * explaining does not happen in front of one picture. A slide that names its
 * own scene keeps it.
 */
const SCENE_RUN: Scene[] = ['class', 'paper', 'sky', 'park', 'garden', 'pond', 'field', 'market', 'rail', 'farm', 'kitchen', 'toyshop', 'beach']

export function teachScene(own: Scene, deck: string, i: number): Scene {
  if (i === 0) return own
  let h = 0
  for (const c of deck) h = (h * 31 + c.charCodeAt(0)) % 9973
  const rest = SCENE_RUN.filter((s) => s !== own)
  return rest[(h + i - 1) % rest.length]
}

/** Explain a concept beat by beat: [text, picture?, remark?]. */
const explainer =
  (kind: ExplainKind) =>
  (id: string, title: string, beats: (string | [string, ReactNode?, string?])[], x?: string[] | Extra) =>
    slide(id, title, () => <Explain id={id} title={title} kind={kind} beats={beats.map((b) => (typeof b === 'string' ? { say: b } : { say: b[0], show: b[1], remark: b[2] }))} />, x)

export const ex = explainer('explain')
/** The reasoning behind a rule: why the method is allowed to work. */
export const exWhy = explainer('why')
/** The idea out in the world: where a class would meet it outside the book. */
export const exReal = explainer('real')
/** A way to remember it or a quicker technique, where one comes naturally. */
export const exTrick = explainer('trick')

/** A worked example: [working, why?, picture?] lines, then the answer. */
export const wk = (id: string, title: string, problem: string, lines: (string | [ReactNode, string?, ReactNode?])[], answer: string, show?: ReactNode, x?: string[] | Extra) =>
  slide(
    id,
    title,
    () => (
      <Worked
        id={id}
        title={title}
        problem={problem}
        show={show}
        answer={answer}
        steps={lines.map((l) => (typeof l === 'string' ? { work: l } : typeof l[0] === 'string' ? { work: l[0], why: l[1] || undefined, show: l[2] } : { work: l[1] ?? '', show: l[0] }))}
      />
    ),
    x
  )

/** A common mistake: the wrong way, the right way, and why. */
export const wo = (id: string, title: string, wrong: ReactNode | [ReactNode, ReactNode], right: ReactNode | [ReactNode, ReactNode], why: string, x?: string[] | Extra) => {
  // A side is its working, or [working, picture]; a picture given as the working moves to the picture slot.
  const side = (x: ReactNode | [ReactNode, ReactNode]) => {
    const [a, b] = Array.isArray(x) && x.length === 2 ? x : [x, undefined]
    return typeof a === 'string' || a === undefined ? { work: a, show: b } : { work: b, show: a }
  }
  return slide(id, title, () => <WatchOut id={id} title={title} wrong={side(wrong)} right={side(right)} why={why} />, x)
}

/** The key ideas: [term, text, picture?]. */
export const rem = (id: string, title: string, points: [string, string, ReactNode?][], x?: string[] | Extra) =>
  slide(id, title, () => <Remember id={id} title={title} points={points.map(([term, text, show]) => ({ term: term || undefined, text, show }))} />, x)

/** Questions to check: [question, answer, how?, picture?]. */
export const chk = (id: string, qs: [string, string, string?, ReactNode?][], title?: string, x?: string[] | Extra) =>
  slide(id, title ?? 'Your turn', () => <Check id={id} title={title} qs={qs.map(([q, a, how, show]) => ({ q, a, how, show }))} />, x)

/** Two correct methods for one question, and when each is the easy one. */
export const tw = (
  id: string,
  title: string,
  problem: string,
  a: [string, ReactNode[], ReactNode?],
  b: [string, ReactNode[], ReactNode?],
  when: string,
  x?: string[] | Extra
) =>
  slide(
    id,
    title,
    () => <TwoWays id={id} title={title} problem={problem} a={{ name: a[0], lines: a[1], show: a[2] }} b={{ name: b[0], lines: b[1], show: b[2] }} when={when} />,
    x
  )
