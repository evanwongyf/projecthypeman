import { useState, type ReactNode } from 'react'
import './ch789.css'
import { Sprite, type SpriteName } from './pixel'
import { Act, BondDiagram, Btn, Feedback, NumberPad, TenFrame, rand, useCheck, useSlide } from './kit'
import { sfx } from './sfx'
import { ActMore } from './act-more'
import { taskPages } from './teach-scaffold'
import { methodWork } from './act-work'

/**
 * Chapter 7: the four methods, one step at a time, with counters on two
 * ten-frames and the number bond that does the work.
 *   make10   8 + 5: 8 + 2 = 10, 10 + 3 = 13
 *   addOnes  12 + 3: 2 + 3 = 5, 10 + 5 = 15
 *   subOnes  13 − 2: 3 − 2 = 1, 10 + 1 = 11
 *   sub10    15 − 9: 10 − 9 = 1, 1 + 5 = 6
 */
export type Method = 'make10' | 'addOnes' | 'subOnes' | 'sub10'

const NAME: Record<Method, string> = {
  make10: 'Make 10 first',
  addOnes: 'Add the ones first',
  subOnes: 'Subtract from the ones first',
  sub10: 'Subtract from 10 first',
}

function fresh(m: Method): { a: number; b: number } {
  for (;;) {
    if (m === 'make10') {
      const a = rand(5, 9)
      const b = rand(11 - a, 9)
      return { a, b }
    }
    const o = rand(m === 'sub10' ? 1 : 1, 8)
    const a = 10 + o
    if (m === 'addOnes') {
      const b = rand(1, 9 - o)
      if (b >= 1) return { a, b }
    } else if (m === 'subOnes') {
      const b = rand(1, o)
      return { a, b }
    } else {
      const b = rand(o + 1, 9)
      if (b > o) return { a, b }
    }
  }
}

const RED = '#e8423f'
const BLUE = '#3d7be0'

export function MethodSteps({ a: a0, b: b0, method: m0, text, random = false, choose = false }: { a?: number; b?: number; method?: Method; text?: string; random?: boolean; choose?: boolean }) {
  const { student } = useSlide()
  const [method, setMethod] = useState<Method>(m0 ?? 'make10')
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined && !random ? { a: a0, b: b0 } : fresh(m0 ?? 'make10')))
  const [step, setStep] = useState(0)
  const [other, setOther] = useState(false)
  const [ans, setAns] = useState<number | null>(null)
  const [own, setOwn] = useState(true)
  const chk = useCheck()
  const { a, b } = q
  const add = method === 'make10' || method === 'addOnes'
  const answer = add ? a + b : a - b
  const o = a % 10

  // For make10 we can split the second number (8 + 5: 5 = 2 + 3) or, the other way, the first (7 + 9: 7 = 1 + 6).
  const [big, small] = other ? [b, a] : [a, b]
  const need = 10 - big
  const rest = small - need

  const bond: { whole: number; parts: [number, number] } =
    method === 'make10' ? { whole: small, parts: [need, rest] } : { whole: a, parts: [10, o] }

  const steps: string[] =
    method === 'make10'
      ? [`${big} + ${need} = 10`, `10 + ${rest} = ${answer}`]
      : method === 'addOnes'
        ? [`${o} + ${b} = ${o + b}`, `10 + ${o + b} = ${answer}`]
        : method === 'subOnes'
          ? [`${o} − ${b} = ${o - b}`, `10 + ${o - b} = ${answer}`]
          : [`10 − ${b} = ${10 - b}`, `${10 - b} + ${o} = ${answer}`]

  // The two ten-frames, as colours per cell (null = empty, 'x' = taken away).
  const cells: (string | null | 'x')[] = Array(20).fill(null)
  if (method === 'make10') {
    for (let i = 0; i < big; i++) cells[i] = RED
    if (step >= 1) {
      for (let i = big; i < 10; i++) cells[i] = BLUE
      for (let i = 0; i < rest; i++) cells[10 + i] = BLUE
    } else for (let i = 0; i < small; i++) cells[10 + i] = BLUE
  } else if (method === 'addOnes') {
    for (let i = 0; i < 10; i++) cells[i] = RED
    for (let i = 0; i < o; i++) cells[10 + i] = RED
    for (let i = 0; i < b; i++) cells[10 + o + i] = BLUE
  } else {
    for (let i = 0; i < 10; i++) cells[i] = RED
    for (let i = 0; i < o; i++) cells[10 + i] = RED
    if (step >= 1) {
      if (method === 'subOnes') for (let i = 0; i < b; i++) cells[10 + o - 1 - i] = 'x'
      else for (let i = 0; i < b; i++) cells[9 - i] = 'x'
    }
  }

  function newOne(mm = method) {
    setQ(fresh(mm))
    setStep(0)
    setOther(false)
    setAns(null)
    setOwn(false)
    chk.reset()
  }

  const story = own && text ? text : null

  return (
    <Act
      tag={NAME[method].toLowerCase()}
      more={<ActMore at={a * 31 + b} pages={() => taskPages({ task: text ?? <>{add ? 'Add' : 'Subtract'}: <b>{add ? `${a} + ${b}` : `${a} − ${b}`}</b>. {NAME[method]}!</>, ...methodWork(method, a, b, other) })} />}
      scene="kitchen"
      prompt={
        story ? (
          <>{story}</>
        ) : (
          <>
            {add ? 'Add' : 'Subtract'}: <b>{add ? `${a} + ${b}` : `${a} − ${b}`}</b>. {NAME[method]}!
          </>
        )
      }
      status={
        student ? (
          <Feedback state={chk.v} right={`Yes! ${add ? `${a} + ${b}` : `${a} − ${b}`} = ${answer}.`} wrong="Follow the steps again." />
        ) : step >= 2 ? (
          <span className="lx-say">
            {add ? `${a} + ${b}` : `${a} − ${b}`} = <b>{answer}</b>
          </span>
        ) : (
          <span className="lx-dim">press “next step”</span>
        )
      }
      tools={
        <>
          {choose &&
            (['make10', 'addOnes', 'subOnes', 'sub10'] as Method[]).map((mm) => (
              <Btn
                key={mm}
                tone={mm === method ? 'blue' : 'plain'}
                onClick={() => {
                  setMethod(mm)
                  newOne(mm)
                }}
              >
                {NAME[mm].replace(' first', '')}
              </Btn>
            ))}
          {method === 'make10' && (
            <Btn onClick={() => (setOther(!other), setStep(0), sfx.flip())}>{other ? 'make 10 from the first' : 'make 10 another way'}</Btn>
          )}
          <Btn tone="go" disabled={step >= 2} onClick={() => (setStep(step + 1), sfx.flip())}>
            next step
          </Btn>
          {(random || choose) && (
            <Btn tone="pink" onClick={() => newOne()}>
              new
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-method">
        <div className="lx-method-frames">
          {[0, 1].map((f) => (
            <TenFrame
              key={f}
              filled={0}
              size={2.6}
              render={(i) => {
                const c = cells[f * 10 + i]
                if (!c) return null
                if (c === 'x') return <span className="lx-counter lx-counter-gone" />
                return <span className="lx-counter" style={{ background: c }} />
              }}
            />
          ))}
        </div>
        <div className="lx-method-side">
          <div className="lx-method-eq">{add ? `${a} + ${b}` : `${a} − ${b}`}</div>
          <BondDiagram a={bond.parts[0]} b={bond.parts[1]} whole={bond.whole} size={0.9} />
          <ol className="lx-method-steps">
            {steps.map((s, k) => (
              <li key={k} className={k < step ? 'is-on' : ''}>
                {k < step ? s : '…'}
              </li>
            ))}
          </ol>
          {student && step >= 1 && (
            <div className="lx-answer-col">
              <NumberPad value={ans} onChange={(v) => (setAns(v), chk.reset())} min={0} max={20} />
              <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === answer)}>
                check
              </Btn>
            </div>
          )}
        </div>
      </div>
    </Act>
  )
}

/** A running count with steps: the tour bus picks up and drops off passengers (TB p. 106). */
export function StepCounter({ start, steps, sprite, title, place, vehicle = 'bus' }: { start: number; steps: { label: string; delta: number }[]; sprite: SpriteName; title: ReactNode; place: string; vehicle?: string }) {
  const { report } = useSlide()
  const [k, setK] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const now = steps.slice(0, k).reduce((n, s) => n + s.delta, start)
  const end = steps.reduce((n, s) => n + s.delta, start)
  return (
    <Act more={<ActMore at={k} pages={() => { let n = start; return taskPages({ task: title, lines: [`Start: ${start} || at the ${place}`, ...steps.map((s) => { const was = n; n += s.delta; return `${was} ${s.delta < 0 ? '−' : '+'} ${Math.abs(s.delta)} = ${n} || ${s.label}: ${s.delta < 0 ? 'some get off, so subtract' : 'some get on, so add'}` }), `So there are *${end}* || one stop at a time`], answer: String(end), check: [`${start}${steps.map((s) => (s.delta < 0 ? ` − ${-s.delta}` : ` + ${s.delta}`)).join('')} = ${end} || the whole trip in one line`] }) }} />}
      tag="mathematics around us"
      scene="park"
      prompt={title}
      status={<Feedback state={chk.v} right={`Yes! ${start}${steps.map((s) => (s.delta < 0 ? ` − ${-s.delta}` : ` + ${s.delta}`)).join('')} = ${end}.`} wrong="Do each stop one at a time." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= steps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k >= steps.length ? 'last stop' : steps[k].label}
          </Btn>
          <Btn tone="warn" onClick={() => (setK(0), chk.reset())}>
            start again
          </Btn>
        </>
      }
    >
      <div className="lx-bus">
        <div className="lx-bus-body">
          <span className="lx-pile-label">{k === 0 ? place : steps[k - 1].label}</span>
          <div className="lx-bus-seats">
            {[...Array(now)].map((_, i) => (
              <Sprite key={i} name={sprite} size={1.9} />
            ))}
          </div>
          <span className="lx-plate-count">{now} on the {vehicle}</span>
        </div>
        <div className="lx-answer-col">
          <span className="lx-say">How many at the end?</span>
          <NumberPad value={ans} onChange={(v) => (setAns(v), chk.reset())} min={10} max={25} />
          <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === end) && report(1)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}
