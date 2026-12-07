import { useState, type ReactNode } from 'react'
import './b1b.css'
import { Sprite, thing, type SpriteName } from './pixel'
import { Act, Btn, BondDiagram, Confetti, Draggable, Feedback, NumberPad, Zone, rand, shuffle, useCheck, useSlide, useSteps, type Scene } from './kit'
import { TensOnesPad } from './hundred'
import { sfx } from './sfx'
import { taskPages } from './teach-scaffold'
import { columnWork, splitWork } from './act-work'
import { Frac, tfOption, withFracs } from './math-text'
import { ActMore } from './act-more'
import { actPages } from './teach-scaffold'

export { Frac, withFracs }

/**
 * Activities for Textbook 1B: column addition and subtraction, bar models,
 * length, multiplication, division, time and money. The book's maths and
 * numbers, with our own things and people.
 */

// ---------------------------------------------------------------------------
// Ask: a run of multiple-choice questions with progress dots.
// ---------------------------------------------------------------------------

export type AskQ = {
  ask: ReactNode
  options: (string | number)[]
  answer: string | number
  show?: ReactNode
  /** Working for Find out more, as "working || reason" lines; without it the walk-through works from the question. */
  how?: string[]
}

/** Questions as Find out more reads them. */
const forMore = (qs: AskQ[]) => qs.map((q) => ({ ask: q.ask, options: q.options, answer: q.options.indexOf(q.answer), how: q.how }))

function useAsk(qs: AskQ[], onDone?: () => void) {
  const { report, student } = useSlide()
  const [first, setFirst] = useState<boolean[]>([])
  const [pick, setPick] = useState<string | number | null>(null)
  const [qi, setQi] = useSteps(qs.length + 1, { fromEnd: false, reach: student ? first.length : undefined, onMove: () => setPick(null) })
  const done = qi >= qs.length
  const q = qs[Math.min(qi, qs.length - 1)]
  function choose(o: string | number) {
    if (done || pick === q.answer) return
    setPick(o)
    if (first.length === qi) setFirst([...first, o === q.answer])
    if (o === q.answer) {
      sfx.yes()
      setTimeout(() => {
        setPick(null)
        setQi(qi + 1)
        if (qi + 1 >= qs.length) {
          sfx.win()
          report([...first, true].slice(0, qs.length).filter(Boolean).length / qs.length)
          onDone?.()
        }
      }, 750)
    } else sfx.no()
  }
  const dots = (
    <div className="lx-quiz-dots">
      {qs.map((_, k) => (
        <span key={k} className={k < first.length ? (first[k] ? 'is-right' : 'is-wrong') : k === qi ? 'is-now' : ''} />
      ))}
    </div>
  )
  const options = done ? null : (
    <div className="lx-b-options">
      {q.options.map((o) => (
        <button type="button" key={String(o)} className={`lx-option ${pick === o ? (o === q.answer ? 'is-right' : 'is-wrong') : ''}`} onClick={(e) => (e.stopPropagation(), choose(o))}>
          {o === 'True' || o === 'False' ? tfOption(o) : withFracs(o)}
        </button>
      ))}
    </div>
  )
  return {
    q,
    qi,
    done,
    dots,
    options,
    reset: () => (setQi(0), setFirst([]), setPick(null)),
  }
}

/** A picture with questions under it. The workhorse for many book pages. */
export function AskAbout({ tag = 'think', scene = 'class', intro, visual, qs, tools }: { tag?: string; scene?: Scene; intro?: ReactNode; visual: ReactNode | ((qi: number, done: boolean) => ReactNode); qs: AskQ[]; tools?: ReactNode }) {
  const a = useAsk(qs)
  return (
    <Act
      tag={tag}
      scene={scene}
      prompt={
        a.done ? (
          <>All done! Well done.</>
        ) : (
          <>
            {typeof intro === 'string' && typeof a.q.ask === 'string' && intro.trim().endsWith(a.q.ask.trim()) ? withFracs(intro.trim().slice(0, -a.q.ask.trim().length)) : withFracs(intro)} <b>{withFracs(a.q.ask)}</b>
          </>
        )
      }
      status={a.dots}
      tools={tools}
      more={a.done ? undefined : <ActMore at={a.qi} pages={() => actPages({ intro, visual: typeof visual === 'function' ? visual(a.qi, false) : visual, qs: forMore(qs), i: a.qi })} />}
    >
      <div className="lx-b-ask">
        <div className="lx-b-visual">{withFracs(typeof visual === 'function' ? visual(a.qi, a.done) : visual)}</div>
        {a.done ? (
          <Confetti />
        ) : (
          <>
            {a.q.show}
            {a.options}
          </>
        )}
      </div>
    </Act>
  )
}

export const plural = (w: string) => (/(s|x|ch|sh)$/.test(w) ? `${w}es` : w === 'child' ? 'children' : `${w}s`)

const near = (n: number, step = 1, lo = 0) => shuffle([...new Set([n, n + step, Math.max(lo, n - step)])])

// ---------------------------------------------------------------------------
// Place value: tens and ones blocks, and the column method with renaming.
// ---------------------------------------------------------------------------

export function Blocks({ n, colour = '#3d7be0', gone = 0, goneTens = 0, small, renamed }: { n: number; colour?: string; gone?: number; goneTens?: number; small?: boolean; renamed?: boolean }) {
  // Renamed: 1 ten has been broken into 10 ones.
  const tens = Math.floor(n / 10) - (renamed ? 1 : 0)
  const ones = (n % 10) + (renamed ? 10 : 0)
  return (
    <div className={`lx-blocks ${small ? 'is-small' : ''}`}>
      <div className="lx-blocks-tens">
        {[...Array(tens)].map((_, i) => (
          <span key={i} className={`lx-rod10 ${i >= tens - goneTens ? 'is-gone' : ''}`} style={{ background: colour }} />
        ))}
      </div>
      <div className="lx-blocks-ones">
        {[...Array(ones)].map((_, i) => (
          <span key={i} className={`lx-unit ${i >= ones - gone ? 'is-gone' : ''}`} style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}

type Step = {
  say: ReactNode
  show: { carry?: boolean; ones?: boolean; tens?: boolean; rename?: boolean }
}

function columnSteps(a: number, b: number, op: '+' | '-'): Step[] {
  const [at, ao, bt, bo] = [Math.floor(a / 10), a % 10, Math.floor(b / 10), b % 10]
  if (op === '+') {
    const ones = ao + bo
    const carry = ones >= 10
    const steps: Step[] = [
      {
        say: (
          <>
            Add the ones: {ao} ones + {bo} ones = <b>{ones} ones</b>
          </>
        ),
        show: { ones: !carry },
      },
    ]
    if (carry)
      steps.push({
        say: (
          <>
            Rename {ones} ones as <b>1 ten {ones - 10} ones</b>
          </>
        ),
        show: { ones: true, carry: true },
      })
    steps.push({
      say: (
        <>
          Add the tens: {at} tens + {bt} tens{carry ? ' + 1 ten' : ''} = <b>{at + bt + (carry ? 1 : 0)} tens</b>
        </>
      ),
      show: { ones: true, carry, tens: true },
    })
    return steps
  }
  const rename = ao < bo
  const steps: Step[] = []
  if (rename)
    steps.push({
      say: (
        <>
          Not enough ones. Rename {at} tens {ao} ones as{' '}
          <b>
            {at - 1} tens {ao + 10} ones
          </b>
        </>
      ),
      show: { rename: true },
    })
  steps.push({
    say: (
      <>
        Subtract the ones: {rename ? ao + 10 : ao} ones − {bo} ones = <b>{(rename ? ao + 10 : ao) - bo} ones</b>
      </>
    ),
    show: { rename, ones: true },
  })
  steps.push({
    say: (
      <>
        Subtract the tens: {rename ? at - 1 : at} tens − {bt} tens = <b>{(rename ? at - 1 : at) - bt} tens</b>
      </>
    ),
    show: { rename, ones: true, tens: true },
  })
  return steps
}

function newColumn(op: '+' | '-', renaming: 'yes' | 'no' | 'any') {
  for (;;) {
    const a = rand(11, 89)
    const b = op === '+' ? rand(2, 99 - a) : rand(2, a - 1)
    if (op === '+' && a + b > 99) continue
    const r = op === '+' ? (a % 10) + (b % 10) >= 10 : a % 10 < b % 10
    if (renaming === 'any' || (renaming === 'yes') === r) return { a, b }
  }
}

/** The column method: answer first, then "show me how" walks the steps (TB 1B pp. 10–33). */
export function ColumnCalc({ a: a0, b: b0, op = '+', story, renaming = 'any', scene = 'paper' }: { a?: number; b?: number; op?: '+' | '-'; story?: ReactNode; renaming?: 'yes' | 'no' | 'any'; scene?: Scene }) {
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : newColumn(op, renaming)))
  const [k, setK] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const { a, b } = q
  const result = op === '+' ? a + b : a - b
  const steps = columnSteps(a, b, op)
  const show = k > 0 ? steps[k - 1].show : {}
  const [at, ao, bt, bo] = [Math.floor(a / 10), a % 10, Math.floor(b / 10), b % 10]
  const rt = Math.floor(result / 10)
  const ro = result % 10
  const own = a0 !== undefined
  const fresh = () => {
    setQ(newColumn(op, renaming))
    setK(0)
    setAns(null)
    chk.reset()
  }
  return (
    <Act
      tag={op === '+' ? 'add in columns' : 'subtract in columns'}
      scene={scene}
      more={<ActMore at={a * 7 + b} pages={() => taskPages({ task: story ?? <>Work out <b>{a} {op === '+' ? '+' : '−'} {b}</b>.</>, ...columnWork(a, b, op) })} />}
      prompt={
        story ?? (
          <>
            Work out{' '}
            <b>
              {a} {op === '+' ? '+' : '−'} {b}
            </b>
            . Use the place-value chart.
          </>
        )
      }
      status={<Feedback state={chk.v} right={`Yes! ${a} ${op === '+' ? '+' : '−'} ${b} = ${result}.`} wrong="Try “show me how”, one step at a time." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= steps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= steps.length ? 'all steps shown' : 'next step'}
          </Btn>
          {k > 0 && <Btn onClick={() => setK(0)}>hide steps</Btn>}
          {!own && (
            <Btn tone="pink" onClick={fresh}>
              new sum
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-pv">
          <div className="lx-pv-head">
            <span>Tens</span>
            <span>Ones</span>
          </div>
          {op === '+' ? (
            <>
              <div className="lx-pv-row">
                <Blocks n={a} />
              </div>
              <div className="lx-pv-row">
                <Blocks n={b} colour="#ff9a2e" />
              </div>
              {show.carry && <div className="lx-pv-note">10 ones → 1 ten</div>}
            </>
          ) : (
            <div className="lx-pv-row">
              <Blocks n={a} renamed={show.rename} gone={show.ones ? bo : 0} goneTens={show.tens ? bt : 0} />
              {show.rename && <div className="lx-pv-note">1 ten → 10 ones</div>}
            </div>
          )}
        </div>
        <div className="lx-col">
          <div className="lx-col-grid">
            <span />
            <span className="lx-col-h">T</span>
            <span className="lx-col-h">O</span>
            <span />
            <span className="lx-col-small">{op === '+' ? (show.carry ? '1' : '') : show.rename ? at - 1 : ''}</span>
            <span className="lx-col-small">{op === '-' && show.rename ? ao + 10 : ''}</span>
            <span />
            <span className={op === '-' && show.rename ? 'is-crossed' : ''}>{at}</span>
            <span className={op === '-' && show.rename ? 'is-crossed' : ''}>{ao}</span>
            <span>{op === '+' ? '+' : '−'}</span>
            <span>{bt || ''}</span>
            <span>{bo}</span>
            <span className="lx-col-line" />
            <span className="lx-col-line">{show.tens ? rt || '' : ''}</span>
            <span className="lx-col-line">{show.ones ? ro : ''}</span>
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {steps.slice(0, k).map((s, i) => (
                <li key={i}>{s.say}</li>
              ))}
            </ol>
          )}
        </div>
        <div className="lx-answer-col">
          <TensOnesPad value={ans} onChange={(v) => (setAns(v), chk.reset())} />
          <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === result)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

/** Split a number to add or subtract mentally: ones first, tens first, or count on/back (TB 1B pp. 4–9, 20–25). */
export function SplitCalc({ a, b, op = '+', how, story }: { a: number; b: number; op?: '+' | '-'; how: 'ones' | 'tens' | 'count' | 'count10' | 'make10' | 'from10'; story?: ReactNode }) {
  const [k, setK] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const result = op === '+' ? a + b : a - b
  const sgn = op === '+' ? '+' : '−'
  const at = Math.floor(a / 10) * 10
  const ao = a % 10
  let lines: ReactNode[] = []
  let visual: ReactNode = null
  if (how === 'ones') {
    visual = <BondDiagram a={at} b={ao} whole={a} size={0.9} />
    lines = [
      <>
        {a} = {at} + {ao}
      </>,
      <>
        {ao} {sgn} {b} = {op === '+' ? ao + b : ao - b}
      </>,
      <>
        {at} + {op === '+' ? ao + b : ao - b} = {result}
      </>,
    ]
  } else if (how === 'tens') {
    visual = <BondDiagram a={at} b={ao} whole={a} size={0.9} />
    lines = [
      <>
        {a} = {at} + {ao}
      </>,
      <>
        {at} {sgn} {b} = {op === '+' ? at + b : at - b}
      </>,
      <>
        {op === '+' ? at + b : at - b} + {ao} = {result}
      </>,
    ]
  } else if (how === 'make10') {
    const need = 10 - (a % 10)
    visual = <BondDiagram a={need} b={b - need} whole={b} size={0.9} />
    lines = [
      <>
        {b} = {need} + {b - need}
      </>,
      <>
        {a} + {need} = {a + need}
      </>,
      <>
        {a + need} + {b - need} = {result}
      </>,
    ]
  } else if (how === 'from10') {
    const tenPart = a - 10
    visual = <BondDiagram a={10} b={tenPart} whole={a} size={0.9} />
    lines = [
      <>
        {a} = 10 + {tenPart}
      </>,
      <>
        10 − {b} = {10 - b}
      </>,
      <>
        {10 - b} + {tenPart} = {result}
      </>,
    ]
  } else {
    const step = how === 'count10' ? 10 : 1
    const n = b / step
    const hops = [...Array(n + 1).keys()].map((i) => (op === '+' ? a + i * step : a - i * step))
    visual = (
      <div className="lx-hops">
        {hops.map((v, i) => (
          <span key={i} className={`lx-hop ${i === 0 ? 'is-start' : ''} ${i <= k * Math.ceil(n / 3) || k >= 3 ? 'is-on' : ''}`}>
            {v}
          </span>
        ))}
      </div>
    )
    lines = [
      <>Start at {a}.</>,
      <>
        Count {op === '+' ? 'on' : 'back'} {how === 'count10' ? 'in tens' : 'in ones'}: {hops.slice(1).join(', ')}.
      </>,
      <>
        {a} {sgn} {b} = {result}
      </>,
    ]
  }
  return (
    <Act
      more={<ActMore at={a * 101 + b} pages={() => taskPages({ task: story ?? <>Work out <b>{a} {sgn} {b}</b>.</>, visual, ...splitWork(a, b, op, how) })} />}
      tag={
        {
          ones: op === '+' ? 'add the ones first' : 'subtract from the ones',
          tens: op === '+' ? 'add the tens first' : 'subtract from the tens',
          count: op === '+' ? 'count on' : 'count back',
          count10: op === '+' ? 'count on in tens' : 'count back in tens',
          make10: 'make 10 first',
          from10: 'subtract from 10 first',
        }[how]
      }
      scene="paper"
      prompt={
        story ?? (
          <>
            Work out{' '}
            <b>
              {a} {sgn} {b}
            </b>
            .
          </>
        )
      }
      status={<Feedback state={chk.v} right={`Yes! ${a} ${sgn} ${b} = ${result}.`} wrong="Press “next step” and follow along." />}
      tools={
        <Btn tone="blue" disabled={k >= 3} onClick={() => (setK(k + 1), sfx.whoosh())}>
          {k >= 3 ? 'all steps shown' : 'next step'}
        </Btn>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-split-side">
          <div className="lx-eq">
            {a} {sgn} {b} = ?
          </div>
          {visual}
        </div>
        <ol className="lx-col-steps lx-split-steps">
          {lines.map((l, i) => (
            <li key={i} className={i < k ? 'is-on' : ''}>
              {i < k ? l : '…'}
            </li>
          ))}
        </ol>
        <div className="lx-answer-col">
          <TensOnesPad value={ans} onChange={(v) => (setAns(v), chk.reset())} />
          <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === result)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

/** Three groups: tap two to add first, then the third (TB 1B pp. 18–19). */
export function ThreeAdd({
  sets,
  unit,
  story,
}: {
  sets: {
    sprite: SpriteName
    n: number
    pal?: Record<string, string>
    name?: string
  }[]
  unit: string
  story?: ReactNode
}) {
  const [order, setOrder] = useState<number[]>([])
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const total = sets.reduce((s, x) => s + x.n, 0)
  const partial = order.reduce((s, i) => s + sets[i].n, 0)
  return (
    <Act
      tag="add three numbers"
      more={
        <ActMore
          at={total}
          pages={() => {
            const ns = sets.map((x) => x.n)
            // Add the two that make a ten (or the easiest pair) first.
            const pairs: [number, number][] = [[0, 1], [0, 2], [1, 2]]
            const [i, j] = pairs.find(([x, y]) => (ns[x] + ns[y]) % 10 === 0) ?? [0, 1]
            const k = [0, 1, 2].find((x) => x !== i && x !== j)!
            return taskPages({ task: story ?? <>How many <b>{unit}</b> are there in all?</>, lines: [`${ns.join(' + ')} || three groups`, `${ns[i]} + ${ns[j]} = ${ns[i] + ns[j]} || ${(ns[i] + ns[j]) % 10 === 0 ? 'these two make a ten: add them first' : 'add two groups first'}`, `${ns[i] + ns[j]} + ${ns[k]} = *${total}* || then add the third`], answer: `${total} ${unit}`, check: [`${ns[0]} + ${ns[1]} + ${ns[2]} in a different order = ${total} || the total does not change`] })
          }}
        />
      }
      scene="paper"
      prompt={
        story ?? (
          <>
            How many <b>{unit}</b> are there in all? Tap two groups to add first.
          </>
        )
      }
      status={<Feedback state={chk.v} right={`Yes! ${sets.map((x) => x.n).join(' + ')} = ${total}. There are ${total} ${unit} in all.`} wrong="Add two groups first, then the third." />}
      tools={
        <Btn onClick={() => (setOrder([]), chk.reset())} tone="warn">
          start again
        </Btn>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-three-col">
          <div className="lx-three">
            {sets.map((x, i) => (
              <button type="button" key={i} className={`lx-three-set ${order.includes(i) ? 'is-on' : ''}`} onClick={(e) => (e.stopPropagation(), !order.includes(i) && (setOrder([...order, i]), sfx.tap(order.length)))}>
                <div className="lx-three-things">
                  {[...Array(x.n)].map((_, k) => (
                    <Sprite key={k} name={x.sprite} size={2} pal={x.pal} />
                  ))}
                </div>
                <span className="lx-plate-count">{x.n}</span>
                {x.name && <small>{x.name}</small>}
              </button>
            ))}
          </div>
          <div className="lx-split-side">
            <div className="lx-eq">
              {order.length ? order.map((i) => sets[i].n).join(' + ') : '? + ? + ?'}
              {order.length >= 2 ? ` = ${partial}` : ''}
            </div>
            {order.length === 2 && (sets[order[0]].n + sets[order[1]].n) % 10 === 0 && <span className="lx-say">That makes 10 first!</span>}
          </div>
        </div>
        <div className="lx-answer-col">
          <TensOnesPad value={ans} onChange={(v) => (setAns(v), chk.reset())} maxTens={4} />
          <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === total)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Word problems with a bar model.
// ---------------------------------------------------------------------------

export type Bar =
  | { kind: 'whole'; parts: [number | '?', number | '?']; total: number | '?' }
  | {
      kind: 'compare'
      big: number | '?'
      small: number | '?'
      diff: number | '?'
      names: [string, string]
    }

/** Read the story, look at the bar model, choose + or −, then answer (TB 1B pp. 34–37). */
export function WordProblem({ text, bar, op, answer, unit, sentence, labels = ['', ''] }: { text: ReactNode; bar: Bar; op: '+' | '-'; answer: number; unit: string; sentence: (n: number) => string; labels?: [string, string] }) {
  const [pickOp, setPickOp] = useState<'+' | '-' | null>(null)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const w = (n: number | '?') => (n === '?' ? answer : n)
  const scale = 22 / Math.max(...(bar.kind === 'whole' ? [w(bar.total)] : [w(bar.big)]))
  return (
    <Act
      tag="word problem"
      scene="paper"
      prompt={text}
      more={
        <ActMore
          at={answer}
          pages={() => {
            const known = bar.kind === 'whole' ? [bar.parts[0], bar.parts[1], bar.total].filter((x): x is number => x !== '?') : [bar.big, bar.small, bar.diff].filter((x): x is number => x !== '?')
            const what = bar.kind === 'whole' ? (bar.total === '?' ? 'the whole' : 'a part') : bar.big === '?' ? 'the bigger amount' : bar.small === '?' ? 'the smaller amount' : 'the difference'
            const [x, y] = op === '+' ? known : [Math.max(...known), Math.min(...known)]
            return taskPages({
              task: text,
              lines: [`We know ${known.join(' and ')} || read them off the bar model`, `We must find ${what} || the ? on the model`, `${op === '+' ? '+' : '−'} || ${op === '+' ? 'put the parts together' : 'whole − part, or bigger − smaller'}`, `${x} ${op === '+' ? '+' : '−'} ${y} = *${answer}* || ${unit}`],
              answer: `${answer} ${unit}`.trim(),
              check: [op === '+' ? `${answer} − ${y} = ${x} || take one part away: the other part` : `${answer} + ${y} = ${x} || add back: the whole`],
            })
          }}
        />
      }
      status={<Feedback state={chk.v} right={sentence(answer)} wrong={pickOp && pickOp !== op ? 'Look at the model: do we put together or find a part?' : 'Check your working.'} />}>
      <div className="lx-col-wrap">
        <div className="lx-barmodel">
          {bar.kind === 'whole' ? (
            <>
              <div className="lx-bar-row">
                {[0, 1].map((i) => (
                  <div key={i} className={`lx-bar lx-bar-${i}`} style={{ width: `${w(bar.parts[i]) * scale}em` }}>
                    <b>{bar.parts[i]}</b>
                    {labels[i] && <small>{labels[i]}</small>}
                  </div>
                ))}
              </div>
              <div className="lx-bar-brace" style={{ width: `${w(bar.total) * scale}em` }}>
                <b>{bar.total}</b>
              </div>
            </>
          ) : (
            <>
              <div className="lx-bar-row">
                <span className="lx-bar-name">{bar.names[0]}</span>
                <div className="lx-bar lx-bar-0" style={{ width: `${w(bar.big) * scale}em` }}>
                  <b>{bar.big}</b>
                </div>
              </div>
              <div className="lx-bar-row">
                <span className="lx-bar-name">{bar.names[1]}</span>
                <div className="lx-bar lx-bar-1" style={{ width: `${w(bar.small) * scale}em` }}>
                  <b>{bar.small}</b>
                </div>
                <div className="lx-bar lx-bar-gap" style={{ width: `${w(bar.diff) * scale}em` }}>
                  <b>{bar.diff}</b>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="lx-answer-col">
          <div className="lx-b-options">
            {(['+', '-'] as const).map((o) => (
              <button type="button" key={o} className={`lx-option ${pickOp === o ? (o === op ? 'is-right' : 'is-wrong') : ''}`} onClick={(e) => (e.stopPropagation(), setPickOp(o), o === op ? sfx.yes() : sfx.no())}>
                {o === '+' ? 'add +' : 'subtract −'}
              </button>
            ))}
          </div>
          <TensOnesPad value={ans} onChange={(v) => (setAns(v), chk.reset())} />
          <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === answer && pickOp === op)}>
            check
          </Btn>
          <span className="lx-dim">{unit}</span>
        </div>
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Length: a ruler, things to measure, ordering and curves.
// ---------------------------------------------------------------------------

export type Thing = {
  name: string
  from: number
  len: number
  colour: string
  sprite?: SpriteName
  tall?: boolean
}

const CM = 3 // em per centimetre on screen

function Ruler({ start = 0, end = 15 }: { start?: number; end?: number }) {
  return (
    <div className="lx-ruler" style={{ width: `${(end - start) * CM + 1}em` }}>
      {[...Array((end - start) * 2 + 1).keys()].map((i) => {
        const v = start + i / 2
        return (
          <span key={i} className={`lx-tick ${i % 2 ? 'is-half' : ''}`} style={{ left: `${(v - start) * CM + 0.5}em` }}>
            {i % 2 ? null : <i>{v}</i>}
          </span>
        )
      })}
    </div>
  )
}

/** Things laid on a ruler; read their lengths (TB 1B pp. 44–52). */
export function RulerRead({ things, qs, start = 0, intro = 'Look at the ruler.' }: { things: Thing[]; qs: AskQ[]; start?: number; intro?: string }) {
  return (
    <AskAbout
      tag="measure"
      scene="paper"
      intro={intro}
      qs={qs}
      visual={
        <div className="lx-measure">
          {things.map((t, i) => (
            <div key={i} className="lx-measure-row" style={{ marginLeft: `${(t.from - start) * CM + 0.5}em` }}>
              <div className="lx-bthing" style={{ width: `${t.len * CM}em`, background: t.colour }}>
                {t.sprite && <Sprite name={t.sprite} size={1.6} />}
                <span>{t.name}</span>
              </div>
            </div>
          ))}
          <Ruler start={start} />
        </div>
      }
    />
  )
}

/** Things side by side (heights or lengths) with no ruler: which is longest, tallest, the same? (TB 1B pp. 49–50). */
export function LengthLine({ things, qs, tall, intro }: { things: Thing[]; qs: AskQ[]; tall?: boolean; intro?: string }) {
  return (
    <AskAbout
      tag={tall ? 'compare heights' : 'compare lengths'}
      scene={tall ? 'park' : 'paper'}
      intro={intro ?? (tall ? 'Line them up at the bottom.' : 'Line them up at one end.')}
      qs={qs}
      visual={
        <div className={`lx-lengths ${tall ? 'is-tall' : ''}`}>
          {things.map((t, i) => (
            <div key={i} className="lx-length-item">
              <div className="lx-bthing" style={tall ? { height: `${t.len * 1.4}em`, background: t.colour } : { width: `${t.len * 1.6}em`, background: t.colour }}>
                {t.sprite && <Sprite name={t.sprite} size={1.6} />}
              </div>
              <span className="lx-length-label">{t.name}</span>
            </div>
          ))}
        </div>
      }
    />
  )
}

/** A curvy string next to a straight one; pull the curve straight to compare (TB 1B pp. 53–54). */
export function CurveStraight({ strings, qs }: { strings: { name: string; len: number; colour: string; curve: boolean }[]; qs: AskQ[] }) {
  const [straight, setStraight] = useState(false)
  return (
    <AskAbout
      tools={
        <Btn tone="pink" onClick={() => (setStraight(!straight), sfx.whoosh())}>
          {straight ? 'curl them up' : 'pull them straight'}
        </Btn>
      }
      tag="curves and straight lines"
      scene="paper"
      intro={straight ? 'Pulled straight on a ruler.' : 'Some are curves. Pull them straight to compare.'}
      qs={qs}
      visual={
        <div className="lx-measure">
          {strings.map((s, i) => (
            <div key={i} className="lx-measure-row">
              <svg
                className="lx-string"
                style={{
                  width: `${(straight || !s.curve ? s.len : s.len * 0.55) * CM + 1}em`,
                  height: '2.4em',
                }}
                viewBox={`-0.15 -0.4 ${(straight || !s.curve ? s.len : s.len * 0.55) + 0.33} 0.8`}
                preserveAspectRatio="none"
              >
                {straight || !s.curve ? (
                  <line x1="0" y1="0" x2={s.len} y2="0" stroke={s.colour} strokeWidth="0.12" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: '0.25em' }} />
                ) : (
                  <path
                    d={`M0,0 ${[...Array(Math.round(s.len / 2)).keys()].map((k) => `q0.275,${k % 2 ? 0.7 : -0.7} 0.55,0`).join(' ')}`}
                    fill="none"
                    stroke={s.colour}
                    vectorEffect="non-scaling-stroke"
                    style={{ strokeWidth: '0.25em' }}
                    strokeLinecap="round"
                  />
                )}
              </svg>
              <span className="lx-length-label">{s.name}</span>
            </div>
          ))}
          {straight && <Ruler />}
        </div>
      }
    />
  )
}

/** Three paths on a grid of squares: which is longest, which is shortest? (TB 1B p. 54). */
export function Routes({ routes, place, qs }: { routes: { name: string; colour: string; pts: [number, number][] }[]; place: string; qs: AskQ[] }) {
  return (
    <AskAbout
      tag="the shortest way"
      scene="park"
      intro={`Three ways to the ${place}. Count the squares along each path.`}
      qs={qs}
      visual={
        <svg className="lx-routes" viewBox="-0.5 -0.5 11 7" width="30em" height="19em">
          {[...Array(12).keys()].map((x) => (
            <line key={`x${x}`} x1={x - 0.5} y1={-0.5} x2={x - 0.5} y2={6.5} stroke="#d7dbe5" strokeWidth="0.03" />
          ))}
          {[...Array(8).keys()].map((y) => (
            <line key={`y${y}`} x1={-0.5} y1={y - 0.5} x2={10.5} y2={y - 0.5} stroke="#d7dbe5" strokeWidth="0.03" />
          ))}
          {routes.map((r) => (
            <g key={r.name}>
              <polyline points={r.pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={r.colour} strokeWidth="0.22" strokeLinejoin="round" strokeLinecap="round" />
              <text x={(r.pts[r.pts.length > 2 ? 1 : 0][0] + r.pts[r.pts.length > 2 ? 2 : 1][0]) / 2 + 0.2} y={(r.pts[r.pts.length > 2 ? 1 : 0][1] + r.pts[r.pts.length > 2 ? 2 : 1][1]) / 2 - 0.2} fontSize="0.6" fontWeight="700" fill={r.colour}>
                {r.name}
              </text>
            </g>
          ))}
          <circle cx={routes[0].pts[0][0]} cy={routes[0].pts[0][1]} r="0.3" fill="#1d2238" />
          <rect x={routes[0].pts.at(-1)![0] - 0.45} y={routes[0].pts.at(-1)![1] - 0.45} width="0.9" height="0.9" fill="#e8423f" />
        </svg>
      }
    />
  )
}

// ---------------------------------------------------------------------------
// Multiplication: skip counting, equal groups, × stories.
// ---------------------------------------------------------------------------

const TIMES_WORD: Record<number, string> = {
  1: 'one',
  2: 'two',
  3: 'three',
  4: 'four',
  5: 'five',
  6: 'six',
  7: 'seven',
  8: 'eight',
  9: 'nine',
  10: 'ten',
}
export const groupWord = (each: number, groups: number) => `${groups} ${TIMES_WORD[each] ?? each}${groups === 1 ? '' : each === 6 ? 'es' : 's'}`

/** Count in twos, fives or tens: each press adds a group (TB 1B pp. 62–65). */
export function SkipCount({ step, upto, sprite, pal }: { step: number; upto: number; sprite: SpriteName; pal?: Record<string, string> }) {
  const [n, setN] = useState(1)
  const [hide, setHide] = useState(false)
  return (
    <Act
      tag={`count in ${TIMES_WORD[step]}s`}
      more={<ActMore at={step} pages={() => taskPages({ task: <>Count in {TIMES_WORD[step]}s up to {upto * step}.</>, lines: [`Start at ${step} || one group of ${step}`, `${[...Array(upto).keys()].map((i) => (i + 1) * step).join(', ')} || add ${step} each time`, `${upto} groups of ${step} = *${upto * step}* || ${upto} × ${step}`], answer: String(upto * step), check: [`${upto * step} ÷ ${step} = ${upto} || the number of jumps`] })} />}
      scene="sky"
      prompt={
        <>
          Count in {TIMES_WORD[step]}s.{' '}
          <b>
            {groupWord(step, n)} = {hide ? '?' : n * step}
          </b>
        </>
      }
      tools={
        <>
          <Btn onClick={() => setN(Math.max(1, n - 1))}>−1 group</Btn>
          <Btn tone="blue" disabled={n >= upto} onClick={() => (setN(n + 1), sfx.tap(n))}>
            +1 group
          </Btn>
          <Btn tone="pink" onClick={() => setHide(!hide)}>
            {hide ? 'show totals' : 'hide totals'}
          </Btn>
        </>
      }
    >
      <div className="lx-skip">
        {[...Array(n)].map((_, g) => (
          <div key={g} className="lx-skip-group">
            <div className="lx-skip-things">
              {[...Array(step)].map((_, k) => (
                <Sprite key={k} name={sprite} size={step > 5 ? 1.3 : 1.8} pal={pal} />
              ))}
            </div>
            <span className="lx-plate-count">{hide && g === n - 1 ? '?' : (g + 1) * step}</span>
          </div>
        ))}
      </div>
    </Act>
  )
}

export function GroupsView({ groups, each, sprite, holder = 'group', pal, size = 2 }: { groups: number; each: number; sprite: SpriteName; holder?: string; pal?: Record<string, string>; size?: number }) {
  return (
    <div className="lx-groups">
      {[...Array(groups)].map((_, g) => (
        <div key={g} className={`lx-group lx-group-${holder}`}>
          {[...Array(each)].map((_, k) => (
            <Sprite key={k} name={sprite} size={size} pal={pal} />
          ))}
        </div>
      ))}
    </div>
  )
}

/** Equal groups: how many groups, how many in each, how many altogether, then the × equation (TB 1B pp. 66–72). */
export function EqualGroups({ groups, each, sprite, holder, things, groupName = 'groups', intro, times = true }: { groups: number; each: number; sprite: SpriteName; holder?: string; things?: string; groupName?: string; intro?: ReactNode; times?: boolean }) {
  const name = things ?? thing(sprite).many
  const total = groups * each
  const qs: AskQ[] = [
    {
      ask: `How many ${groupName} are there?`,
      options: near(groups),
      answer: groups,
    },
    { ask: `How many ${name} are in each?`, options: near(each), answer: each },
    {
      ask: `${[...Array(groups)].map(() => each).join(' + ')} = ?`,
      options: near(total, each),
      answer: total,
    },
  ]
  if (times)
    qs.push({
      ask: `Which is the multiplication equation?`,
      options: shuffle([`${groups} × ${each} = ${total}`, `${groups} + ${each} = ${groups + each}`, `${each} × ${each} = ${each * each}`].filter((v, i, a) => a.indexOf(v) === i)),
      answer: `${groups} × ${each} = ${total}`,
    })
  return (
    <AskAbout
      tag="equal groups"
      scene="class"
      intro={intro}
      qs={qs}
      visual={(qi, done) => (
        <div className="lx-groups-wrap">
          <GroupsView groups={groups} each={each} sprite={sprite} holder={holder} size={each > 6 ? 1.5 : 2} />
          {(qi >= 2 || done) && (
            <span className="lx-say">
              {groupWord(each, groups)} = {groups} groups of {each}
              {done ? ` = ${total}` : ''}
            </span>
          )}
          {done && times && (
            <div className="lx-eq">
              {groups} × {each} = {total}
            </div>
          )}
        </div>
      )}
    />
  )
}

/** Build any equal groups with steppers; the sentences follow (toolkit). */
export function GroupBuilder({ sprite: s0 = 'gem' }: { sprite?: SpriteName }) {
  const [g, setG] = useState(3)
  const [e, setE] = useState(4)
  const [sprite, setSprite] = useState<SpriteName>(s0)
  const POOL: SpriteName[] = ['gem', 'dumpling', 'acorn', 'marble', 'starfruit', 'kite', 'owl', 'lemon']
  return (
    <Act more={<ActMore at={g * 10 + e} pages={() => taskPages({ task: <>{g} groups of {e} {thing(sprite).many}. How many in all?</>, lines: [`${g} groups, ${e} in each group || equal groups`, `Count in ${e}s: ${[...Array(g).keys()].map((i) => e * (i + 1)).join(', ')} || one count for each group`, `${g} × ${e} = *${g * e}* || groups × number in each group`], answer: String(g * e), check: [`${[...Array(g)].map(() => e).join(' + ')} = ${g * e} || add the groups`] })} />}
      tag="make equal groups"
      scene="class"
      prompt={
        <>
          <b>{g}</b> groups of <b>{e}</b> {thing(sprite).many}
        </>
      }
      tools={
        <>
          <Btn onClick={() => setG(Math.max(1, g - 1))}>− group</Btn>
          <Btn tone="blue" onClick={() => setG(Math.min(6, g + 1))}>
            + group
          </Btn>
          <Btn onClick={() => setE(Math.max(1, e - 1))}>− in each</Btn>
          <Btn tone="blue" onClick={() => setE(Math.min(10, e + 1))}>
            + in each
          </Btn>
          <Btn tone="pink" onClick={() => setSprite(POOL[rand(0, POOL.length - 1)])}>
            new things
          </Btn>
        </>
      }
    >
      <div className="lx-groups-wrap">
        <GroupsView groups={g} each={e} sprite={sprite} size={e > 6 ? 1.4 : 1.9} />
        <span className="lx-say">
          {[...Array(g)].map(() => e).join(' + ')} = {g * e}
        </span>
        <span className="lx-say">
          {groupWord(e, g)} = {g * e}
        </span>
        <div className="lx-eq">
          {g} × {e} = {g * e}
        </div>
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Division: share equally, or group equally.
// ---------------------------------------------------------------------------

/** Tap the pile to give one at a time, round and round, then say how many each gets (TB 1B pp. 78–81). */
export function ShareOut({ total, groups, sprite, who = 'friend', story }: { total: number; groups: number; sprite: SpriteName; who?: string; story?: ReactNode }) {
  const { report } = useSlide()
  const [given, setGiven] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const each = Math.floor(total / groups)
  const FACES: SpriteName[] = ['jessie', 'ravi', 'pip', 'bolt', 'jessie', 'ravi']
  const plate = who !== 'friend' && who !== 'child'
  const give = (n: number) => {
    const next = Math.min(total, given + n)
    setGiven(next)
    sfx.tap(next % 8)
    if (next === total) sfx.yes()
  }
  return (
    <Act
      tag="share equally"
      more={<ActMore at={total * 31 + groups} pages={() => taskPages({ task: story ?? <>Share <b>{total}</b> {thing(sprite).many} equally among <b>{groups}</b> {plural(who)}.</>, lines: [`${total} ÷ ${groups} || share ${total} into ${groups} equal groups`, `Give 1 to each, round and round || ${groups} at a time`, `${[...Array(each).keys()].map((i) => (i + 1) * groups).join(', ')} || after each round: how many given out`, `${total} ÷ ${groups} = *${each}*${total % groups ? ` r ${total % groups}` : ''} || each ${who} gets ${each}`], answer: String(each), check: [`${groups} × ${each}${total % groups ? ` + ${total % groups}` : ''} = ${total} || all of them shared out`] })} />}
      scene="class"
      prompt={
        story ?? (
          <>
            Share <b>{total}</b> {thing(sprite).many} equally among <b>{groups}</b> {plural(who)}. Tap the pile to give them out one by one.
          </>
        )
      }
      status={
        given < total ? (
          <span className="lx-say">
            given out: <b>{given}</b> of {total}
          </span>
        ) : (
          <Feedback state={chk.v} right={`Yes! ${groups} groups of ${each} = ${total}. Each ${who} gets ${each}.`} wrong="Count what one gets." />
        )
      }
      tools={
        <>
          <Btn disabled={given >= total} onClick={() => give(groups)}>
            one each
          </Btn>
          <Btn tone="warn" onClick={() => (setGiven(0), setAns(null), chk.reset())}>
            start again
          </Btn>
        </>
      }
    >
      <div className="lx-share">
        <button type="button" className="lx-share-pile" onClick={(e) => (e.stopPropagation(), given < total && give(1))}>
          {[...Array(total - given)].map((_, k) => (
            <Sprite key={k} name={sprite} size={1.7} />
          ))}
          {given >= total && <span className="lx-dim">all given out</span>}
        </button>
        <div className="lx-share-groups">
          {[...Array(groups)].map((_, g) => {
            const got = Math.floor(given / groups) + (g < given % groups ? 1 : 0)
            return (
              <div key={g} className={`lx-share-to ${plate ? 'is-plate' : ''}`}>
                {plate ? (
                  <span className="lx-share-tag">
                    {who} {g + 1}
                  </span>
                ) : (
                  <Sprite name={FACES[g % FACES.length]} size={3} />
                )}
                <div className="lx-share-got">
                  {[...Array(got)].map((_, k) => (
                    <Sprite key={k} name={sprite} size={1.5} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        {given >= total && (
          <div className="lx-answer-col">
            <span className="lx-say">How many does each {who} get?</span>
            <NumberPad value={ans} onChange={(v) => (setAns(v), chk.reset())} min={1} max={10} />
            <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === each) && report(1)}>
              check
            </Btn>
          </div>
        )}
      </div>
    </Act>
  )
}

/** Put things into groups of a size: how many groups? (TB 1B pp. 82–85). */
export function GroupInto({ total, size, sprite, holder = 'group', story }: { total: number; size: number; sprite: SpriteName; holder?: string; story?: ReactNode }) {
  const [made, setMade] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const groups = Math.floor(total / size)
  const left = total - made * size
  return (
    <Act
      tag="group equally"
      more={<ActMore at={total * 31 + size} pages={() => taskPages({ task: story ?? <>Put <b>{total}</b> {thing(sprite).many} into {plural(holder)} of <b>{size}</b>. How many {plural(holder)}?</>, lines: [`${total} ÷ ${size} || how many groups of ${size}?`, `${[...Array(groups).keys()].map((i) => total - (i + 1) * size).join(', ')} || left after each group of ${size}`, `${total} ÷ ${size} = *${groups}* || ${groups} ${plural(holder)}${total % size ? `, ${total % size} left over` : ''}`], answer: String(groups), check: [`${groups} × ${size}${total % size ? ` + ${total % size}` : ''} = ${total} || every one is in a group`] })} />}
      scene="kitchen"
      prompt={
        story ?? (
          <>
            Put <b>{total}</b> {thing(sprite).many} into {plural(holder)} of <b>{size}</b>. How many {plural(holder)}?
          </>
        )
      }
      status={<Feedback state={chk.v} right={`Yes! ${groups} groups of ${size} = ${total}. There are ${groups} ${plural(holder)}.`} wrong={`Make ${plural(holder)} of ${size} until none are left.`} />}
      tools={
        <>
          <Btn tone="blue" disabled={left < size} onClick={() => (setMade(made + 1), sfx.tap(made))}>
            fill a {holder} with {size}
          </Btn>
          <Btn tone="warn" onClick={() => (setMade(0), setAns(null), chk.reset())}>
            start again
          </Btn>
        </>
      }
    >
      <div className="lx-share">
        <div className="lx-share-pile">
          {[...Array(left)].map((_, k) => (
            <Sprite key={k} name={sprite} size={1.7} />
          ))}
          {left === 0 && <span className="lx-dim">none left</span>}
        </div>
        <div className="lx-share-groups">
          {[...Array(made)].map((_, g) => (
            <div key={g} className="lx-share-to is-plate">
              <span className="lx-share-tag">
                {holder} {g + 1}
              </span>
              <div className="lx-share-got">
                {[...Array(size)].map((_, k) => (
                  <Sprite key={k} name={sprite} size={1.5} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="lx-answer-col">
          <span className="lx-say">How many {plural(holder)}?</span>
          <NumberPad value={ans} onChange={(v) => (setAns(v), chk.reset())} min={1} max={10} />
          <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === groups)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Time: a clock face, reading and setting, am and pm, an hour and half an hour.
// ---------------------------------------------------------------------------

export const hm = (h: number, m: number) => `${h}:${String(m).padStart(2, '0')}`

export function ClockFace({ h, m, size = 12, fives }: { h: number; m: number; size?: number; fives?: boolean }) {
  const ma = (m / 60) * 360
  const ha = (((h % 12) + m / 60) / 12) * 360
  return (
    <svg className="lx-clock" viewBox="-50 -50 100 100" style={{ width: `${size}em`, height: `${size}em` }}>
      <circle r="47" fill="#fff" stroke="#1d2238" strokeWidth="3" />
      {[...Array(60).keys()].map((i) => (
        <line key={i} x1="0" y1={i % 5 ? -42 : -39} x2="0" y2="-44" stroke="#1d2238" strokeWidth={i % 5 ? 0.6 : 1.4} transform={`rotate(${i * 6})`} />
      ))}
      {[...Array(12).keys()].map((i) => {
        const a = ((i + 1) / 12) * Math.PI * 2
        return (
          <text key={i} x={Math.sin(a) * 31} y={-Math.cos(a) * 31 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d2238">
            {i + 1}
          </text>
        )
      })}
      {fives &&
        [...Array(12).keys()].map((i) => {
          const a = ((i + 1) / 12) * Math.PI * 2
          return (
            <text key={`f${i}`} x={Math.sin(a) * 54} y={-Math.cos(a) * 54 + 3} textAnchor="middle" fontSize="7" fill="#2a7bd5">
              {((i + 1) * 5) % 60}
            </text>
          )
        })}
      <line x1="0" y1="4" x2="0" y2="-22" stroke="#e8423f" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1="0" y1="6" x2="0" y2="-37" stroke="#2a7bd5" strokeWidth="3" strokeLinecap="round" transform={`rotate(${ma})`} />
      <circle r="3.5" fill="#1d2238" />
    </svg>
  )
}

const timeOpts = (h: number, m: number) => shuffle([...new Set([hm(h, m), hm(h, (m + 30) % 60), hm((h % 12) + 1, m)])])

/** Read the clock: what is the time? (TB 1B pp. 94–97). Options always include the right time. */
export function ReadClock({ items, intro = 'Read the clock.' }: { items: { h: number; m: number; ask?: string; sprite?: SpriteName }[]; intro?: string }) {
  const qs: AskQ[] = items.map((t) => {
    const right = hm(t.h, t.m)
    return {
      ask: t.ask ?? 'What is the time?',
      options: timeOpts(t.h, t.m),
      answer: right,
    }
  })
  return (
    <AskAbout
      tag="telling time"
      scene="class"
      intro={intro}
      qs={qs}
      visual={(qi) => {
        const t = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-clock-wrap">
            {t.sprite && <Sprite name={t.sprite} size={5} />}
            <ClockFace h={t.h} m={t.m} fives />
          </div>
        )
      }}
    />
  )
}

/** Set the clock: move the hands to show a time (TB 1B pp. 94–97; toolkit). */
export function SetClock({ targets }: { targets?: [number, number][] }) {
  const pick = () => [rand(1, 12), rand(0, 11) * 5] as [number, number]
  const [goal, setGoal] = useState<[number, number]>(() => targets?.[0] ?? pick())
  const [ti, setTi] = useState(0)
  const [t, setT] = useState(12 * 60)
  const chk = useCheck()
  const h = Math.floor(t / 60) % 12 || 12
  const m = t % 60
  const move = (d: number) => (setT((t + d + 720) % 720), chk.reset(), sfx.tap(d > 0 ? 3 : 1))
  return (
    <Act more={<ActMore at={goal[0] * 60 + goal[1]} pages={() => taskPages({ task: <>Show <b>{hm(goal[0], goal[1])}</b> on the clock.</>, lines: [`${hm(goal[0], goal[1])}: ${goal[0]} hours and ${goal[1]} minutes || the number before the colon is the hour`, goal[1] === 0 ? `Minute hand (long) to 12 || 0 minutes: o'clock` : `Minute hand (long) to ${goal[1] / 5} || count in fives: ${[...Array(goal[1] / 5).keys()].map((i) => (i + 1) * 5).join(', ')}`, goal[1] === 0 ? `Hour hand (short) on ${goal[0]} || exactly the hour` : `Hour hand (short) just past ${goal[0]} || it moves a little toward ${(goal[0] % 12) + 1} as the minutes go by`], answer: hm(goal[0], goal[1]), check: [`Read it back: the short hand says ${goal[0]}, the long hand says ${goal[1]} minutes || ${hm(goal[0], goal[1])}`] })} />}
      tag="set the clock"
      scene="class"
      prompt={
        <>
          Show <b>{hm(goal[0], goal[1])}</b> on the clock.
        </>
      }
      status={<Feedback state={chk.v} right={`Yes! The minute hand points to ${goal[1] / 5 || 12} and the hour hand is at ${goal[0]}${goal[1] ? ' and a bit' : ''}.`} wrong="The long hand shows the minutes. Count in fives." />}
      tools={
        <>
          <Btn onClick={() => move(-60)}>− 1 hour</Btn>
          <Btn onClick={() => move(60)}>+ 1 hour</Btn>
          <Btn onClick={() => move(-5)}>− 5 min</Btn>
          <Btn tone="blue" onClick={() => move(5)}>
            + 5 min
          </Btn>
          <Btn tone="go" onClick={() => chk.check(h === goal[0] && m === goal[1])}>
            check
          </Btn>
          <Btn
            tone="pink"
            onClick={() => {
              const n = ti + 1
              setTi(n)
              setGoal(targets ? targets[n % targets.length] : pick())
              chk.reset()
            }}
          >
            new time
          </Btn>
        </>
      }
    >
      <div className="lx-clock-wrap">
        <ClockFace h={h} m={m} fives size={15} />
        <span className="lx-digital">{hm(h, m)}</span>
      </div>
    </Act>
  )
}

/** am or pm? (TB 1B pp. 98–101). */
export function AmPm({ items }: { items: { text: string; sprite?: SpriteName; ans: 'am' | 'pm' }[] }) {
  return (
    <AskAbout
      tag="am or pm"
      scene="sky"
      intro="am is from 12 midnight to 12 noon. pm is from 12 noon to 12 midnight."
      qs={items.map((it) => ({
        ask: it.text,
        options: ['am', 'pm'],
        answer: it.ans,
      }))}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <div className="lx-clock-wrap">{it.sprite && <Sprite name={it.sprite} size={6} />}</div>
      }}
    />
  )
}

/** Two clocks: how long did it take? (TB 1B pp. 102–105). */
export function Duration({
  items,
}: {
  items: {
    text: string
    start: [number, number]
    end: [number, number]
    ampm?: string
  }[]
}) {
  const qs: AskQ[] = items.map((it) => {
    const mins = (it.end[0] * 60 + it.end[1] - (it.start[0] * 60 + it.start[1]) + 720) % 720
    return {
      ask: it.text,
      options: ['30 min', '1 h', '2 h'],
      answer: mins === 30 ? '30 min' : mins === 60 ? '1 h' : '2 h',
    }
  })
  return (
    <AskAbout
      tag="how long?"
      scene="class"
      intro="60 minutes is 1 hour (1 h). 30 minutes is half an hour (30 min)."
      qs={qs}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-clock-pair">
            <div>
              <ClockFace h={it.start[0]} m={it.start[1]} size={9} />
              <span className="lx-say">
                starts {hm(...it.start)} {it.ampm ?? ''}
              </span>
            </div>
            <span className="lx-bignum-inline">→</span>
            <div>
              <ClockFace h={it.end[0]} m={it.end[1]} size={9} />
              <span className="lx-say">
                ends {hm(...it.end)} {it.ampm ?? ''}
              </span>
            </div>
          </div>
        )
      }}
    />
  )
}

// ---------------------------------------------------------------------------
// Money: coins and notes (in cents), counting, paying, comparing, shopping.
// ---------------------------------------------------------------------------

export const money = (c: number) => (c >= 100 ? (c % 100 ? `$${(c / 100).toFixed(2)}` : `$${c / 100}`) : `${c}¢`)

const NOTE_COLOUR: Record<number, string> = {
  200: '#b07ad6',
  500: '#5fbf6a',
  1000: '#e85a5a',
  5000: '#4a90d9',
  10000: '#e8a33f',
}

export function Cash({ c, size = 1 }: { c: number; size?: number }) {
  if (c >= 200)
    return (
      <span
        className="lx-bnote"
        style={{
          background: NOTE_COLOUR[c] ?? '#9aa3b5',
          fontSize: `${size}em`,
        }}
      >
        <b>{money(c)}</b>
      </span>
    )
  return (
    <span className={`lx-coin ${c === 100 ? 'is-gold' : ''} lx-coin-${c}`} style={{ fontSize: `${size}em` }}>
      <i>{money(c)}</i>
    </span>
  )
}

export function CashRow({ cs, size = 1 }: { cs: number[]; size?: number }) {
  return (
    <div className="lx-cash-row">
      {cs.map((c, i) => (
        <Cash key={i} c={c} size={size} />
      ))}
    </div>
  )
}

const sum = (cs: number[]) => cs.reduce((a, b) => a + b, 0)

/** How much money? Tap each coin or note to count on (TB 1B pp. 112–114). */
export function CountMoney({ items, intro = 'Count on, from the biggest.' }: { items: { cs: number[]; what: string; sprite?: SpriteName }[]; intro?: string }) {
  const qs: AskQ[] = items.map((it) => {
    const t = sum(it.cs)
    const step = t >= 200 ? 100 : 10
    return {
      ask: `How much does the ${it.what} cost?`,
      options: near(t, step, step).map(money),
      answer: money(t),
    }
  })
  return (
    <AskAbout
      tag="counting money"
      scene="market"
      intro={intro}
      qs={qs}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        const sorted = [...it.cs].sort((a, b) => b - a)
        return (
          <div className="lx-clock-wrap">
            {it.sprite && <Sprite name={it.sprite} size={5} />}
            <div className="lx-count-money">
              <CashRow cs={sorted} size={1.3} />
              <div className="lx-cash-row lx-running">
                {sorted.map((_, i) => (
                  <span key={i}>{money(sum(sorted.slice(0, i + 1)))}</span>
                ))}
              </div>
            </div>
          </div>
        )
      }}
    />
  )
}

/** Pay exactly: drag coins and notes onto the counter (toolkit and practice). */
export function PayExact({ price: p0, purse = [5, 10, 20, 50, 100, 200, 500, 1000], what = 'kite', sprite = 'kite' as SpriteName, prices }: { price?: number; purse?: number[]; what?: string; sprite?: SpriteName; prices?: number[] }) {
  const pickPrice = () => (prices ? prices[rand(0, prices.length - 1)] : rand(2, 19) * 5)
  const [price, setPrice] = useState(() => p0 ?? pickPrice())
  const [paid, setPaid] = useState<number[]>([])
  const chk = useCheck()
  const total = sum(paid)
  function onDrop(id: string, zone: string | null) {
    if (id.startsWith('p') && zone === 'counter') {
      setPaid([...paid, Number(id.slice(1).split('-')[0])])
      sfx.tap(paid.length)
      chk.reset()
    }
    if (id.startsWith('back') && zone !== 'counter') {
      const k = Number(id.slice(4))
      setPaid(paid.filter((_, i) => i !== k))
      chk.reset()
    }
  }
  return (
    <Act more={<ActMore at={price} pages={() => { let r = price; const plan = [...purse].sort((a, b) => b - a).flatMap((c) => { const n = Math.floor(r / c); r -= n * c; return Array<number>(n).fill(c) }); let got = 0; return taskPages({ task: <>The {what} costs <b>{money(price)}</b>. Pay exactly.</>, lines: [`We must pay ${money(price)} || not more, not less`, ...plan.map((c) => { const left = price - got; got += c; return `+ ${money(c)} → ${money(got)} || the biggest coin or note that fits into the ${money(left)} still to pay` }), `${plan.map(money).join(' + ')} = *${money(price)}* || exactly the price`], answer: plan.map(money).join(' + '), check: [`${money(price)} − ${money(got)} = 0 || nothing left to pay and no change`] }) }} />}
      tag="pay exactly"
      scene="market"
      prompt={
        <>
          The {what} costs <b>{money(price)}</b>. Drag coins and notes onto the counter to pay exactly.
        </>
      }
      status={
        <Feedback
          state={chk.v}
          right={`Yes! ${[...paid]
            .sort((a, b) => b - a)
            .map(money)
            .join(' + ')} = ${money(price)}.`}
          wrong={total > price ? 'That is too much. Drag some back.' : 'Not enough yet.'}
        />
      }
      tools={
        <>
          <Btn tone="go" disabled={!paid.length} onClick={() => chk.check(total === price)}>
            check
          </Btn>
          <Btn tone="warn" onClick={() => (setPaid([]), chk.reset())}>
            clear
          </Btn>
          {!p0 && (
            <Btn tone="pink" onClick={() => (setPrice(pickPrice()), setPaid([]), chk.reset())}>
              new price
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-pay">
        <div className="lx-pay-item">
          <Sprite name={sprite} size={6} />
          <span className="lx-price-tag">{money(price)}</span>
        </div>
        <Zone id="counter" className="lx-pay-counter">
          <span className="lx-pile-label">counter: {money(total)}</span>
          <div className="lx-cash-row">
            {paid.map((c, i) => (
              <Draggable key={`${i}-${paid.length}`} id={`back${i}`} onDrop={onDrop}>
                <Cash c={c} />
              </Draggable>
            ))}
          </div>
        </Zone>
        <div className="lx-pay-purse">
          {purse.map((c) => (
            <Draggable key={`${c}-${paid.length}`} id={`p${c}-${paid.length}`} onDrop={onDrop}>
              <Cash c={c} />
            </Draggable>
          ))}
        </div>
      </div>
    </Act>
  )
}

/** Which set has more or less money? (TB 1B pp. 117–119). */
export function CompareMoney({ sets, qs, intro = 'Count each set first.' }: { sets: { name: string; cs: number[]; face?: SpriteName }[]; qs: AskQ[]; intro?: string }) {
  return (
    <AskAbout
      tag="comparing money"
      scene="market"
      intro={intro}
      qs={qs}
      visual={(_, done) => (
        <div className="lx-money-sets">
          {sets.map((s) => (
            <div key={s.name} className="lx-money-set">
              <span className="lx-share-tag">{s.name}</span>
              {s.face && <Sprite name={s.face} size={3.4} />}
              <CashRow cs={[...s.cs].sort((a, b) => b - a)} size={0.9} />
              {done && <b className="lx-plate-count">{money(sum(s.cs))}</b>}
            </div>
          ))}
        </div>
      )}
    />
  )
}

/** A shop shelf with price tags and questions (TB 1B pp. 118, 120–122). */
export function Shop({ items, qs, intro = 'Look at the prices.' }: { items: { name: string; sprite: SpriteName; price: number }[]; qs: AskQ[]; intro?: string }) {
  return (
    <AskAbout
      tag="at the shop"
      scene="market"
      intro={intro}
      qs={qs}
      visual={
        <div className="lx-shop-shelf">
          {items.map((it) => (
            <div key={it.name} className="lx-shop-item">
              <Sprite name={it.sprite} size={3.6} />
              <span className="lx-price-tag">{money(it.price)}</span>
              <small>{it.name}</small>
            </div>
          ))}
        </div>
      }
    />
  )
}
