import { createContext, Fragment, useContext, useEffect, useState, type ReactNode } from 'react'
import './teach.css'
import type { SlideDef } from './decks'
import { useSlide, useSteps, type Scene } from './kit'
import { withFracs } from './b1b'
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
 *   Worked    a worked example: the question, each line of working, and why
 *   WatchOut  a common mistake next to the right way, and why
 *   Remember  the key ideas and words to keep
 *   Check     questions for the class, each answer revealed after they try
 *
 * Text markup: *word* is highlighted, a/b becomes a fraction. In Eq,
 * [[part|note]] puts an arrow and a note under part, [[part^note]] above it.
 * A remark may start with a speaker: "bolt: ...", "jessie: ...", "kai: ...".
 */

export type Beat = { say: string; show?: ReactNode; remark?: string }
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
  worked: { label: 'Worked example', icon: '✎', who: 'bolt' },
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

export function Explain({ id, title, beats, show }: { id: string; title: string; beats: Beat[]; show?: ReactNode }) {
  const [k] = useSteps(beats.length, { onMove: () => sfx.flip() })
  const entries = useEntries(id)
  const remarks = beats.map((b, i) => b.remark ?? (Array.isArray(entries[i]) ? (entries[i] as (string | null)[])[0] : (entries[i] as string | null | undefined)) ?? undefined)
  const pic = latest(beats, k, show)
  const notes = calloutsOf(entries[k])
  const talks = remarks.some(Boolean)
  return (
    <Frame kind="explain" title={title} guide={talks ? <Guide remark={remarks[k]} fallback="pip" /> : undefined}>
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

export function Worked({ id, title, problem, show, steps, answer }: { id: string; title: string; problem: string; show?: ReactNode; steps: WorkLine[]; answer: string }) {
  const done = steps.length
  const [k] = useSteps(steps.length + 1, { onMove: (n) => (n === done ? sfx.yes() : sfx.flip()) })
  const extra = useRemarks(id)
  const pic = latest(steps, k, show)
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
          {steps.map((s, i) => (
            <div key={i} className={`tc-line ${state(i, k)}`}>
              <span className="tc-num">{i + 1}</span>
              <div className="tc-math">{md(s.work)}</div>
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

const slide = (id: string, title: string, render: () => ReactNode, notes?: string[]): SlideDef => ({ id: `t-${id}`, title, ref: 'Teach', render, notes })

/** Explain a concept beat by beat: [text, picture?, remark?]. */
export const ex = (id: string, title: string, beats: (string | [string, ReactNode?, string?])[], notes?: string[]) =>
  slide(id, title, () => <Explain id={id} title={title} beats={beats.map((b) => (typeof b === 'string' ? { say: b } : { say: b[0], show: b[1], remark: b[2] }))} />, notes)

/** A worked example: [working, why?, picture?] lines, then the answer. */
export const wk = (id: string, title: string, problem: string, lines: (string | [ReactNode, string?, ReactNode?])[], answer: string, show?: ReactNode, notes?: string[]) =>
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
    notes
  )

/** A common mistake: the wrong way, the right way, and why. */
export const wo = (id: string, title: string, wrong: ReactNode | [ReactNode, ReactNode], right: ReactNode | [ReactNode, ReactNode], why: string, notes?: string[]) => {
  // A side is its working, or [working, picture]; a picture given as the working moves to the picture slot.
  const side = (x: ReactNode | [ReactNode, ReactNode]) => {
    const [a, b] = Array.isArray(x) && x.length === 2 ? x : [x, undefined]
    return typeof a === 'string' || a === undefined ? { work: a, show: b } : { work: b, show: a }
  }
  return slide(id, title, () => <WatchOut id={id} title={title} wrong={side(wrong)} right={side(right)} why={why} />, notes)
}

/** The key ideas: [term, text, picture?]. */
export const rem = (id: string, title: string, points: [string, string, ReactNode?][], notes?: string[]) =>
  slide(id, title, () => <Remember id={id} title={title} points={points.map(([term, text, show]) => ({ term: term || undefined, text, show }))} />, notes)

/** Questions to check: [question, answer, how?, picture?]. */
export const chk = (id: string, qs: [string, string, string?, ReactNode?][], title?: string) =>
  slide(id, title ?? 'Your turn', () => <Check id={id} title={title} qs={qs.map(([q, a, how, show]) => ({ q, a, how, show }))} />)
