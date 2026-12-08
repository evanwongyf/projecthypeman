import { useState, type ReactNode } from 'react'
import { EqRows, eqLayout, md } from '../teach'
import { useSlide, useSteps, type Scene } from '../kit'
import { Backdrop } from '../scenes'
import { sfx } from '../sfx'
import type { AvQ } from './types'
import './av1.css'

/**
 * One practice question, set like a paper: the question with its marks and
 * figure, then the answer. Multiple choice is tapped; the rest open their
 * working one line per press, the way it is written in an exercise book, and
 * end on the answer. In a student package the pupil marks their own answer.
 */

/** "work (reason)" → the working and its reason, shown in a lighter column. */
function split(line: string): [string, string | undefined] {
  const m = /^(.*\S)\s+\(([^()]*[a-z][^()]*)\)$/.exec(line)
  if (!m || /^[\d\s.,+−×÷=$%/]+$/.test(m[2])) return [line, undefined]
  return [m[1], m[2]]
}

type Step = { kind: 'line' | 'head' | 'answer'; text: string; sub?: string }

function stepsOf(q: AvQ): Step[] {
  if (q.subs?.length) {
    const out: Step[] = []
    for (const s of q.subs) {
      out.push({ kind: 'head', text: `(${s.l})`, sub: s.l })
      for (const w of s.w) out.push({ kind: 'line', text: w, sub: s.l })
      out.push({ kind: 'answer', text: withUnit(s.a, s.u), sub: s.l })
    }
    return out
  }
  return [...q.w.map((w): Step => ({ kind: 'line', text: w })), { kind: 'answer', text: withUnit(q.a, q.u) }]
}

/** Put the answer-line unit on the answer when it is missing: "$" before, "cm" after. */
function withUnit(a: string, u?: string) {
  if (!u || !a) return a
  if (a.includes(u)) return a
  if (/^[$]/.test(u)) return /^\d/.test(a) ? `${u}${a}` : a
  return /^[\d.\s/]+$/.test(a) ? `${a} ${u}` : a
}

export function Prac({ q, n, of, fig, choiceFigs, scene, label }: { q: AvQ; n: number; of: number; fig?: ReactNode; choiceFigs?: ReactNode[]; scene: Scene; label: string }) {
  const mcq = !!q.c?.length
  const steps = mcq ? [] : stepsOf(q)
  return (
    <div className="tc av">
      <Backdrop scene={scene} quiet />
      <header className="av-head">
        <span className="av-qno">{q.n}</span>
        <span className="av-meta">
          {label} · question {n} of {of}
        </span>
        <span className="av-marks">
          {q.m} mark{q.m === 1 ? '' : 's'}
        </span>
      </header>
      {mcq ? <Choose q={q} fig={fig} choiceFigs={choiceFigs} /> : <Open q={q} fig={fig} steps={steps} />}
    </div>
  )
}

function Question({ q, fig, compact }: { q: AvQ; fig?: ReactNode; compact?: boolean }) {
  return (
    <div className={`av-q ${fig ? 'has-fig' : ''} ${compact ? 'is-compact' : ''}`}>
      <div className="av-qtext">
        <p>{md(q.q)}</p>
        {q.subs?.map((s) => (
          <p key={s.l} className="av-sub">
            <b>({s.l})</b> {md(s.q)}
          </p>
        ))}
      </div>
      {fig && <div className="av-fig">{fig}</div>}
    </div>
  )
}

function Choose({ q, fig, choiceFigs }: { q: AvQ; fig?: ReactNode; choiceFigs?: ReactNode[] }) {
  const { report, student } = useSlide()
  const [tried, setTried] = useState<number[]>([])
  const got = tried.includes(q.r ?? -1)
  const open = got || tried.length >= 2
  const [k] = useSteps(open && q.w.length ? q.w.length + 1 : 1, { onMove: () => sfx.flip(), reach: open ? undefined : 0 })
  const pick = (i: number) => {
    if (got || tried.includes(i)) return
    const next = [...tried, i]
    setTried(next)
    if (i === q.r) {
      sfx.win()
      if (student) report(next.length === 1 ? 1 : 0.5)
    } else {
      sfx.no()
      if (student && next.length >= 2) report(0)
    }
  }
  return (
    <div className="av-body">
      <Question q={q} fig={fig} compact={!!choiceFigs} />
      <div className={`av-choices ${choiceFigs ? 'is-pics' : ''}`}>
        {q.c!.map((c, i) => {
          const state = tried.includes(i) ? (i === q.r ? 'is-right' : 'is-wrong') : open && i === q.r ? 'is-right' : ''
          return (
            <button type="button" key={i} className={`av-choice ${state}`} onClick={() => pick(i)} disabled={open && i !== q.r && !tried.includes(i)}>
              <span className="av-letter">{'ABCD'[i]}</span>
              <span className="av-ctext">{choiceFigs?.[i] ?? md(c)}</span>
            </button>
          )
        })}
      </div>
      {open && q.w.length > 0 && (
        <div className="av-work is-mcq">
          <span className="av-tag">Working</span>
          {q.w.map((w, i) => (
            <Line key={i} text={w} state={i < k ? 'is-in' : 'is-hidden'} rows={eqLayout(q.w.map((x) => split(x)[0]))[i]} />
          ))}
        </div>
      )}
      {open && !q.w.length && (
        <p className="av-said">
          {got ? (tried.length === 1 ? 'Correct!' : 'Correct on the second try.') : 'The answer is'} <b>{'ABCD'[q.r ?? 0]}</b>
        </p>
      )}
    </div>
  )
}

function Line({ text, state, rows }: { text: string; state: string; rows: { node: ReactNode; pad?: string }[] }) {
  const why = split(text)[1]
  return (
    <div className={`av-line ${state}`}>
      <span className="av-lmath">
        <EqRows rows={rows} />
      </span>
      {why && <span className="av-why">{md(why)}</span>}
    </div>
  )
}

function Open({ q, fig, steps }: { q: AvQ; fig?: ReactNode; steps: Step[] }) {
  const { report, student } = useSlide()
  const [k] = useSteps(steps.length + 1, { onMove: (n) => (steps[n - 1]?.kind === 'answer' ? sfx.yes() : sfx.flip()) })
  const [marked, setMarked] = useState<null | boolean>(null)
  const done = k >= steps.length
  // working lines only: a heading or an answer breaks the chain of "=" lines
  const lay = eqLayout(steps.map((s) => (s.kind === 'line' ? split(s.text)[0] : null)))
  const mark = (ok: boolean) => {
    setMarked(ok)
    report(ok ? 1 : 0)
    if (ok) sfx.win()
  }
  return (
    <div className="av-body">
      <Question q={q} fig={fig} />
      <div className="av-work">
        <span className="av-tag">{k === 0 ? 'Try it first, then press next' : 'Working'}</span>
        {steps.map((s, i) => {
          const state = i < k ? 'is-in' : 'is-hidden'
          if (s.kind === 'head') return <div key={i} className={`av-subhead ${state}`}>{s.text}</div>
          if (s.kind === 'answer')
            return (
              <div key={i} className={`av-ans ${state}`}>
                <span className="av-ans-tag">Answer</span>
                <span>{md(s.text)}</span>
              </div>
            )
          return <Line key={i} text={s.text} state={state} rows={lay[i]} />
        })}
      </div>
      {student && done && (
        <div className="av-self">
          {marked === null ? (
            <>
              <span>Did you get it?</span>
              <button type="button" className="av-yes" onClick={() => mark(true)}>
                ✓ Yes
              </button>
              <button type="button" className="av-no" onClick={() => mark(false)}>
                ✗ Not yet
              </button>
            </>
          ) : (
            <span>{marked ? 'Great work!' : 'Read the working again, line by line.'}</span>
          )}
        </div>
      )}
    </div>
  )
}
