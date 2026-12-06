import { Fragment, type ReactNode } from 'react'
import './teach.css'
import type { SlideDef } from './decks'
import { useSteps } from './kit'
import { withFracs } from './b1b'
import { sfx } from './sfx'

/**
 * Teaching slides: the part of a lesson where the teacher explains, before the
 * class practises. Every slide builds up one step at a time on the arrow keys
 * (or the next button), so the teacher talks through each idea as it appears.
 *
 *   Explain   a concept, beat by beat, with a picture that changes as it goes
 *   Worked    a worked example: the question, each line of working and why
 *   WatchOut  a common mistake next to the right way, and why
 *   Remember  the key ideas and words to keep
 *   Check     questions for the class, each answer revealed after they try
 *
 * Text takes a light markup: *word* is highlighted, and a/b becomes a fraction.
 */

export type Beat = { say: string; show?: ReactNode }
export type WorkLine = { work: ReactNode; why?: string; show?: ReactNode }
export type Point = { term?: string; text: string; show?: ReactNode }
export type CheckQ = { q: string; show?: ReactNode; a: string; how?: string }

/** Turns *word* into a highlight and stacks fractions. */
export function md(text: ReactNode): ReactNode {
  if (typeof text !== 'string') return text
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <mark key={i}>{withFracs(part.slice(1, -1))}</mark> : <Fragment key={i}>{withFracs(part)}</Fragment>
  )
}

function Head({ kind, title, label }: { kind: string; title: string; label: string }) {
  return (
    <header className="tc-head">
      <span className={`tc-kind is-${kind}`}>{label}</span>
      <h2>{md(title)}</h2>
    </header>
  )
}

/** The picture for step k: the latest one given at or before it. */
function latest<T extends { show?: ReactNode }>(items: T[], k: number, first?: ReactNode) {
  for (let i = Math.min(k, items.length - 1); i >= 0; i--) if (items[i].show !== undefined) return { el: items[i].show, at: i }
  return { el: first, at: -1 }
}

export function Explain({ title, beats, show }: { title: string; beats: Beat[]; show?: ReactNode }) {
  const [k] = useSteps(beats.length, { onMove: () => sfx.flip() })
  const pic = latest(beats, k, show)
  return (
    <div className="tc is-explain">
      <Head kind="explain" label="Teach" title={title} />
      <div className={`tc-body ${pic.el ? '' : 'is-text'}`}>
        {pic.el && (
          <div className="tc-visual" key={pic.at}>
            {pic.el}
          </div>
        )}
        <ol className="tc-beats">
          {beats.map((b, i) => (
            <li key={i} className={i < k ? 'is-past' : i === k ? 'is-now' : 'is-next'}>
              {md(b.say)}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export function Worked({ title, problem, show, steps, answer }: { title: string; problem: string; show?: ReactNode; steps: WorkLine[]; answer: string }) {
  const [k] = useSteps(steps.length + 1, { onMove: () => sfx.flip() })
  const pic = latest(steps, k, show)
  return (
    <div className="tc is-worked">
      <Head kind="worked" label="Worked example" title={title} />
      <div className="tc-problem">{md(problem)}</div>
      <div className={`tc-body ${pic.el ? '' : 'is-text'}`}>
        {pic.el && (
          <div className="tc-visual" key={pic.at}>
            {pic.el}
          </div>
        )}
        <div className="tc-work">
          {steps.map((s, i) => (
            <div key={i} className={`tc-line ${i < k ? 'is-past' : i === k ? 'is-now' : 'is-next'}`}>
              <span className="tc-step">{i + 1}</span>
              <div>
                <div className="tc-math">{md(s.work)}</div>
                {s.why && <div className="tc-why">{md(s.why)}</div>}
              </div>
            </div>
          ))}
          <div className={`tc-answer ${k >= steps.length ? 'is-now' : 'is-next'}`}>{md(answer)}</div>
        </div>
      </div>
    </div>
  )
}

export function WatchOut({ title, wrong, right, why }: { title: string; wrong: { work: ReactNode; show?: ReactNode }; right: { work: ReactNode; show?: ReactNode }; why: string }) {
  const [k] = useSteps(3, { onMove: () => sfx.flip() })
  return (
    <div className="tc is-watch">
      <Head kind="watch" label="Watch out" title={title} />
      <div className="tc-pair">
        <div className="tc-side is-wrong">
          <div className="tc-side-head">✗ Not like this</div>
          {wrong.show && <div className="tc-side-pic">{wrong.show}</div>}
          <div className="tc-math">{md(wrong.work)}</div>
        </div>
        <div className={`tc-side is-right ${k >= 1 ? '' : 'is-hidden'}`}>
          <div className="tc-side-head">✓ Like this</div>
          {right.show && <div className="tc-side-pic">{right.show}</div>}
          <div className="tc-math">{md(right.work)}</div>
        </div>
      </div>
      <div className={`tc-whybar ${k >= 2 ? '' : 'is-hidden'}`}>
        <b>Why?</b> {md(why)}
      </div>
    </div>
  )
}

export function Remember({ title, points }: { title: string; points: Point[] }) {
  const [k] = useSteps(points.length, { onMove: () => sfx.flip() })
  const cols = points.length <= 2 ? 2 : points.length === 4 ? 2 : 3
  return (
    <div className="tc is-remember">
      <Head kind="remember" label="Remember" title={title} />
      <div className="tc-points" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {points.map((p, i) => (
          <div key={i} className={`tc-point ${i <= k ? '' : 'is-hidden'}`}>
            {p.show && <div className="tc-point-pic">{p.show}</div>}
            {p.term && <h3>{md(p.term)}</h3>}
            <p>{md(p.text)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Check({ title = 'Check: can you do these?', qs }: { title?: string; qs: CheckQ[] }) {
  const [k] = useSteps(qs.length * 2, { onMove: () => sfx.flip() })
  const qi = Math.floor(k / 2)
  const open = k % 2 === 1
  const q = qs[qi]
  return (
    <div className="tc is-check">
      <Head kind="check" label="Check" title={title} />
      <div className="tc-check-count">
        Question {qi + 1} of {qs.length}
      </div>
      <div className={`tc-body ${q.show ? '' : 'is-text'}`} key={qi}>
        {q.show && <div className="tc-visual">{q.show}</div>}
        <div className="tc-qa">
          <div className="tc-q">{md(q.q)}</div>
          <div className={`tc-a ${open ? '' : 'is-hidden'}`}>
            <div className="tc-a-main">{md(q.a)}</div>
            {q.how && <div className="tc-why">{md(q.how)}</div>}
          </div>
          {!open && <div className="tc-think">Think first. Then press → to see the answer.</div>}
        </div>
      </div>
    </div>
  )
}

/** A big line of maths, for a visual. */
export const Eq = ({ children, size = 1 }: { children: ReactNode; size?: number }) => (
  <div className="tc-eq" style={{ fontSize: `${2.4 * size}em` }}>
    {md(children)}
  </div>
)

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

// ---------------------------------------------------------------------------
// Slide builders, so the content files stay short.
// ---------------------------------------------------------------------------

const slide = (id: string, title: string, render: () => ReactNode, notes?: string[]): SlideDef => ({ id: `t-${id}`, title, ref: 'Teach', render, notes })

/** Explain a concept beat by beat: [text, picture?] pairs. */
export const ex = (id: string, title: string, beats: (string | [string, ReactNode])[], notes?: string[]) =>
  slide(id, title, () => <Explain title={title} beats={beats.map((b) => (typeof b === 'string' ? { say: b } : { say: b[0], show: b[1] }))} />, notes)

/** A worked example: [working, why?, picture?] lines, then the answer. */
export const wk = (id: string, title: string, problem: string, lines: (string | [ReactNode, string?, ReactNode?])[], answer: string, show?: ReactNode, notes?: string[]) =>
  slide(
    id,
    title,
    () => (
      <Worked
        title={title}
        problem={problem}
        show={show}
        answer={answer}
        steps={lines.map((l) => (typeof l === 'string' ? { work: l } : typeof l[0] === 'string' ? { work: l[0], why: l[1], show: l[2] } : { work: l[1] ?? '', show: l[0] }))}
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
  return slide(id, title, () => <WatchOut title={title} wrong={side(wrong)} right={side(right)} why={why} />, notes)
}

/** The key ideas: [term, text, picture?]. */
export const rem = (id: string, title: string, points: [string, string, ReactNode?][], notes?: string[]) =>
  slide(id, title, () => <Remember title={title} points={points.map(([term, text, show]) => ({ term: term || undefined, text, show }))} />, notes)

/** Questions to check: [question, answer, how?, picture?]. */
export const chk = (id: string, qs: [string, string, string?, ReactNode?][], title?: string) =>
  slide(id, title ?? 'Check', () => <Check title={title} qs={qs.map(([q, a, how, show]) => ({ q, a, how, show }))} />)
