import { useState, type ReactNode } from 'react'
import './p5.css'
import { Act, Btn, Feedback, useCheck, useSlide } from './kit'
import { Frac } from './b1b'
import { sp } from './p4'
import { sfx } from './sfx'
import { withFracs } from './math-text'
import { ActMore } from './act-more'
import { taskPages } from './teach-scaffold'
import { MODEL_TONES, ModelSvg, type MSpec } from './bar-model'

/**
 * Activities for Primary 5, Textbook 5A and 5B (number side): numbers to
 * 10 million, a broken calculator, the order of operations tapped one step
 * at a time, the decimal point sliding through a place-value chart, sharing
 * wholes as fractions, the area model for a fraction of a fraction, rate as
 * arrows, car-park charges on a timeline, and percentage bars and scales.
 * The geometry (triangles, angles, four-sided figures, volume) is in p5g.tsx;
 * the real-world artefacts are in around5.tsx.
 */

export const INK5 = '#1d2238'

// ===========================================================================
// Numbers to 10 million
// ===========================================================================

const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
const u100 = (r: number) => (r < 10 ? ONES[r] : r < 20 ? TEENS[r - 10] : TENS[Math.floor(r / 10)] + (r % 10 ? `-${ONES[r % 10]}` : ''))
const u1000 = (r: number) => {
  const h = Math.floor(r / 100)
  const t = r % 100
  if (!h) return u100(t)
  return `${ONES[h]} hundred${t ? ` and ${u100(t)}` : ''}`
}

/** 4 673 258 → "four million, six hundred and seventy-three thousand, two hundred and fifty-eight", the book's way. */
export function words7(n: number): string {
  if (n === 0) return 'zero'
  if (n === 10_000_000) return 'ten million'
  const m = Math.floor(n / 1e6)
  const th = Math.floor((n % 1e6) / 1000)
  const o = n % 1000
  let out = ''
  if (m) out = `${u1000(m)} million`
  if (th) out += `${out ? ', ' : ''}${u1000(th)} thousand`
  if (o) out += out ? `${o < 100 || o % 100 === 0 ? ' and ' : ', '}${u1000(o)}` : u1000(o)
  return out
}

// ===========================================================================
// Expressions: evaluate with the order of operations
// ===========================================================================

type Tok = string

export function tokens(expr: string): Tok[] {
  return expr
    .replace(/\s+/g, '')
    .replace(/-/g, '−')
    .replace(/\*/g, '×')
    .replace(/\//g, '÷')
    .split(/([+−×÷()])/)
    .filter((t) => t !== '')
}

const isOp = (t: Tok) => ['+', '−', '×', '÷'].includes(t)
const apply = (a: number, op: Tok, b: number) => (op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b)
const tidy = (x: number) => String(Math.round(x * 1e6) / 1e6)

/** The index of the operation to do next: inside the first innermost brackets, × and ÷ before + and −, left to right. */
export function nextOp(ts: Tok[]): number {
  let lo = 0
  let hi = ts.length
  const close = ts.indexOf(')')
  if (close >= 0) {
    hi = close
    lo = ts.lastIndexOf('(', close) + 1
  }
  for (let i = lo; i < hi; i++) if (ts[i] === '×' || ts[i] === '÷') return i
  for (let i = lo; i < hi; i++) if (ts[i] === '+' || ts[i] === '−') return i
  return -1
}

function reduce(ts: Tok[], i: number): Tok[] {
  const v = apply(Number(ts[i - 1]), ts[i], Number(ts[i + 1]))
  let out = [...ts.slice(0, i - 1), tidy(v), ...ts.slice(i + 2)]
  // Brackets round a single number go.
  for (let k = 1; k < out.length - 1; k++) {
    if (out[k - 1] === '(' && out[k + 1] === ')') {
      out = [...out.slice(0, k - 1), out[k], ...out.slice(k + 2)]
      k = 0
    }
  }
  return out
}

/** The value of an expression, worked the way the book's rules say. Null if it does not make sense. */
export function evaluate(expr: string): number | null {
  let ts = tokens(expr)
  if (!ts.length || ts.some((t) => !isOp(t) && t !== '(' && t !== ')' && Number.isNaN(Number(t)))) return null
  for (let guard = 0; guard < 60 && ts.length > 1; guard++) {
    const i = nextOp(ts)
    if (i < 1 || i >= ts.length - 1 || Number.isNaN(Number(ts[i - 1])) || Number.isNaN(Number(ts[i + 1]))) return null
    ts = reduce(ts, i)
  }
  return ts.length === 1 && !Number.isNaN(Number(ts[0])) ? Number(ts[0]) : null
}

const show = (ts: Tok[]) => ts.map((t) => (isOp(t) ? ` ${t} ` : !Number.isNaN(Number(t)) ? sp(Number(t)) : t)).join('')

/** The working for an expression, one operation per line, each with the rule that says it goes next. */
export function opSteps(expr: string): { lines: string[]; value: string } {
  let ts = tokens(expr)
  const lines = [`${show(ts)} || the expression`]
  for (let guard = 0; guard < 40 && ts.length > 1; guard++) {
    const i = nextOp(ts)
    if (i < 1) break
    const inside = ts.slice(0, i).lastIndexOf('(') > ts.slice(0, i).lastIndexOf(')')
    const md = ts[i] === '×' || ts[i] === '÷'
    const rule = inside ? 'brackets first' : md ? (ts.some((t) => t === '+' || t === '−') ? '× and ÷ before + and −' : '× and ÷ from left to right') : '+ and − from left to right'
    const [a, op, b] = [ts[i - 1], ts[i], ts[i + 1]]
    const next = reduce(ts, i)
    lines.push(`= ${show(next)} || ${rule}: ${sp(Number(a))} ${op} ${sp(Number(b))} = ${sp(Number(tidy(apply(Number(a), op, Number(b)))))}`)
    ts = next
  }
  return { lines, value: ts.length === 1 ? sp(Number(ts[0])) : '' }
}

/**
 * Tap the operation that comes first. The two numbers and the sign collapse
 * into their answer, the line is written underneath, and on to the next one —
 * exactly the book's "underline the operation to work on first".
 */
export function OpOrder({ items, intro, tag = 'order of operations' }: { items: string[]; intro?: ReactNode; tag?: string }) {
  const { report } = useSlide()
  const [qi, setQi] = useState(0)
  const [ts, setTs] = useState<Tok[]>(() => tokens(items[0]))
  const [lines, setLines] = useState<string[]>([])
  const [slip, setSlip] = useState<string | null>(null)
  const [miss, setMiss] = useState(0)
  const [flash, setFlash] = useState<number | null>(null)
  const done = ts.length === 1
  const go = (k: number) => {
    setQi(k)
    setTs(tokens(items[k]))
    setLines([])
    setSlip(null)
    setMiss(0)
  }
  const tap = (i: number) => {
    if (done) return
    const want = nextOp(ts)
    if (i !== want) {
      setMiss(miss + 1)
      setFlash(i)
      setTimeout(() => setFlash(null), 450)
      const inside = ts.includes(')')
      setSlip(inside ? 'Brackets first! Work inside the brackets.' : ts.slice(0, ts.length).some((t) => t === '×' || t === '÷') ? 'Multiply or divide first, from the left.' : 'Add or subtract from left to right.')
      sfx.no()
      return
    }
    sfx.tap()
    const next = reduce(ts, i)
    setTs(next)
    setLines([...lines, show(next)])
    setSlip(null)
    if (next.length === 1) report(miss === 0 ? 1 : miss === 1 ? 0.6 : 0.3)
  }
  return (
    <Act
      tag={tag}
      scene="paper"
      more={
        <ActMore
          at={qi}
          pages={() => {
            const w = opSteps(items[qi])
            return taskPages({ task: <>Find the value of <b>{show(tokens(items[qi]))}</b>. Work in the right order.</>, lines: w.lines, answer: w.value, check: ['Brackets, then × and ÷, then + and − || the order we used', 'Each line has one operation fewer || so no step was skipped'] })
          }}
        />
      }
      prompt={done ? <>Done! The value is <b>{sp(Number(ts[0]))}</b>.</> : <>{intro ?? 'Tap the operation you do first.'}</>}
      status={<Feedback state={done ? 'right' : slip ? 'wrong' : 'idle'} right={miss ? `Got there! Watch the rules next time.` : 'Every step in the right order!'} wrong={slip ?? ''} />}
      tools={
        <>
          {items.length > 1 && (
            <Btn tone="blue" disabled={qi >= items.length - 1} onClick={() => go(qi + 1)}>
              next one
            </Btn>
          )}
          <Btn onClick={() => go(qi)}>start again</Btn>
        </>
      }
    >
      <div className="p5-oporder">
        <div className="p5-op-expr">
          {ts.map((t, i) =>
            isOp(t) ? (
              <button key={`${lines.length}-${i}`} className={`p5-op-btn ${flash === i ? 'is-bad' : ''}`} onClick={() => tap(i)}>
                {t}
              </button>
            ) : (
              <span key={`${lines.length}-${i}`} className={t === '(' || t === ')' ? 'p5-op-br' : 'p5-op-num'}>
                {Number.isNaN(Number(t)) ? t : sp(Number(t))}
              </span>
            )
          )}
        </div>
        <ol className="p5-op-lines">
          <li className="is-first">{show(tokens(items[qi]))}</li>
          {lines.map((l, i) => (
            <li key={i}>= {l}</li>
          ))}
        </ol>
        <div className="p5-op-rules">
          <span className={ts.includes('(') ? 'is-on' : ''}>1. brackets</span>
          <span className={!ts.includes('(') && ts.some((t) => t === '×' || t === '÷') ? 'is-on' : ''}>2. × and ÷, left to right</span>
          <span className={!ts.includes('(') && !ts.some((t) => t === '×' || t === '÷') && !done ? 'is-on' : ''}>3. + and −, left to right</span>
        </div>
      </div>
    </Act>
  )
}

/** Fill the boxes with +, −, × or ÷ so the sentence is true (TB 5A p. 26 Math Talk). */
export function SignFill({ items }: { items: { nums: number[]; target: number; brackets?: boolean }[] }) {
  const { report } = useSlide()
  const [qi, setQi] = useState(0)
  const q = items[qi]
  const [signs, setSigns] = useState<string[]>(() => Array(q.nums.length - 1).fill('?'))
  const chk = useCheck()
  const SIGNS = ['+', '−', '×', '÷']
  const expr = q.nums.map((n, i) => (i ? `${signs[i - 1]}${n}` : `${n}`)).join('')
  const ready = signs.every((x) => x !== '?')
  const val = ready ? evaluate(expr) : null
  const cycle = (i: number) => {
    const k = SIGNS.indexOf(signs[i])
    const nx = [...signs]
    nx[i] = SIGNS[(k + 1) % 4]
    setSigns(nx)
    chk.reset()
    sfx.tap()
  }
  return (
    <Act more={<ActMore at={qi} pages={() => { const k = q.nums.length - 1; let found = ''; for (let c = 0; c < 4 ** k && !found; c++) { const ss = [...Array(k).keys()].map((j) => SIGNS[Math.floor(c / 4 ** j) % 4]); const ex = q.nums.map((n, j) => (j ? `${ss[j - 1]}${n}` : `${n}`)).join(''); const v = evaluate(ex); if (v !== null && Math.abs(v - q.target) < 1e-9) found = ex } const w = found ? opSteps(found) : null; return taskPages({ task: <>Put signs between {q.nums.join(', ')} to make {q.target}.</>, lines: [`Try a sign, then work it out || × and ÷ come before + and −`, ...(w ? w.lines : [`Try each sign in turn || keep the one that hits ${q.target}`])], answer: found ? `${found.replace(/([+−×÷])/g, ' $1 ')} = ${q.target}` : undefined, check: found ? [`Left to right, × and ÷ first || ${w?.value}`] : undefined }) }} />}
      tag="which signs?"
      scene="paper"
      prompt={<>Tap each box to change the sign. Make the number sentence true.</>}
      status={<Feedback state={chk.v} right={`Yes! ${expr.replace(/([+−×÷])/g, ' $1 ')} = ${q.target}.`} wrong={val === null ? 'Fill every box first.' : `That makes ${tidy(val)}, not ${q.target}. Remember: × and ÷ come first.`} />}
      tools={
        <>
          <Btn tone="go" disabled={!ready} onClick={() => (chk.check(val === q.target), val === q.target && qi === items.length - 1 && report(1))}>
            check
          </Btn>
          {qi < items.length - 1 && (
            <Btn tone="blue" onClick={() => (setQi(qi + 1), setSigns(Array(items[qi + 1].nums.length - 1).fill('?')), chk.reset())}>
              next one
            </Btn>
          )}
        </>
      }
    >
      <div className="p5-signfill">
        {q.nums.map((n, i) => (
          <span key={i} className="p5-sf-part">
            {i > 0 && (
              <button className={`p5-sf-box ${signs[i - 1] === '?' ? 'is-empty' : ''}`} onClick={() => cycle(i - 1)}>
                {signs[i - 1]}
              </button>
            )}
            <b>{n}</b>
          </span>
        ))}
        <span className="p5-sf-eq">=</span>
        <b>{q.target}</b>
        {ready && val !== null && <small className="p5-sf-now">now it makes {tidy(val)}</small>}
      </div>
    </Act>
  )
}

/**
 * A calculator with some keys covered by stickers (TB 5A p. 8). Make the
 * target number using only the keys that work.
 */
/** One way to make `target` with only the working keys: a ± b, a × d or a ÷ d. */
export function brokenWay(target: number, broken: string[]): { a: number; op: string; b: number } | null {
  const ok = (n: number) => n > 0 && Number.isInteger(n) && ![...String(n)].some((c) => broken.includes(c))
  const ops = ['+', '−', '×', '÷'].filter((o) => !broken.includes(o))
  const digits = [...'123456789'].map(Number).filter((d) => ok(d))
  const round: number[] = []
  for (let k = 0; 10 ** k <= target * 10; k++) for (const d of digits) round.push(d * 10 ** k)
  const pairs = [...round, ...round.flatMap((x) => round.filter((y) => y < x && String(y).length < String(x).length).map((y) => x + y))].filter(ok).sort((x, y) => x - y)
  if (ops.includes('×')) for (const d of digits) if (d > 1 && ok(target / d)) return { a: target / d, op: '×', b: d }
  const tries = [...round.filter(ok).sort((x, y) => y - x), ...pairs.slice().reverse()]
  if (ops.includes('+')) for (const b of tries) if (b < target && ok(target - b)) return { a: target - b, op: '+', b }
  if (ops.includes('−')) for (const b of tries.slice().reverse()) if (ok(target + b)) return { a: target + b, op: '−', b }
  return null
}

export function BrokenCalc({ targets, broken }: { targets: number[]; broken: string[] }) {
  const { report } = useSlide()
  const [ti, setTi] = useState(0)
  const [expr, setExpr] = useState('')
  const [out, setOut] = useState<string | null>(null)
  const chk = useCheck()
  const target = targets[ti]
  const KEYS = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', 'AC', '0', '=', '+']
  const press = (k: string) => {
    if (broken.includes(k)) return sfx.no()
    sfx.tap()
    if (k === 'AC') return setExpr(''), setOut(null), chk.reset()
    if (k === '=') {
      const v = evaluate(expr)
      setOut(v === null ? 'Error' : sp(Math.round(v * 1000) / 1000))
      const ok = v === target
      chk.check(ok)
      if (ok && ti === targets.length - 1) report(1)
      return
    }
    if (out !== null) setOut(null)
    setExpr((e) => (e.length > 24 ? e : e + k))
  }
  return (
    <Act more={<ActMore at={ti} pages={() => { const w = brokenWay(target, broken); return taskPages({ task: <>Show {sp(target)} without the keys {broken.join(', ')}.</>, lines: [`${sp(target)} needs the broken ${[...new Set(String(target))].filter((c) => broken.includes(c)).join(', ') || 'no'} key${[...new Set(String(target))].filter((c) => broken.includes(c)).length === 1 ? '' : 's'} || so we cannot type it straight in`, `Look for two numbers we CAN type || only the keys without stickers`, ...(w ? [`${sp(w.a)} ${w.op} ${sp(w.b)} || ${w.op === '+' ? `${sp(target)} − ${sp(w.b)} = ${sp(w.a)}, and both work` : w.op === '−' ? `${sp(target)} + ${sp(w.b)} = ${sp(w.a)}, and both work` : `${sp(target)} ÷ ${w.b} = ${sp(w.a)}`}`, `= *${sp(target)}* || type it in and press =`] : [`Try add, take away or multiply || round numbers like 5000 help`])], answer: w ? `${sp(w.a)} ${w.op} ${sp(w.b)}` : undefined, check: w ? [`Check every key: ${[...new Set(`${w.a}${w.b}`)].join(' ')} || none has a sticker`] : undefined }) }} />}
      tag="broken calculator"
      scene="paper"
      prompt={
        <>
          Only the keys <b>without stickers</b> work. Show <b>{sp(target)}</b> on the calculator.
        </>
      }
      status={<Feedback state={chk.v} right={`Yes! ${expr.replace(/([+−×÷])/g, ' $1 ')} = ${sp(target)}.`} wrong="Not that number. Try another way: add, take away, or multiply." />}
      tools={
        targets.length > 1 && (
          <Btn tone="blue" disabled={ti >= targets.length - 1} onClick={() => (setTi(ti + 1), setExpr(''), setOut(null), chk.reset())}>
            next number
          </Btn>
        )
      }
    >
      <div className="p5-calc">
        <div className="p5-calc-brand">
          <b>MX-82</b>
          <span>SOLAR</span>
          <i className="p5-calc-solar" />
        </div>
        <div className="p5-calc-screen">
          <small>{expr.replace(/([+−×÷])/g, ' $1 ') || ' '}</small>
          <b>{out ?? (expr.match(/[\d.]+$/)?.[0] ?? '0')}</b>
        </div>
        <div className="p5-calc-keys">
          {KEYS.map((k) => (
            <button key={k} className={`p5-key ${'÷×−+='.includes(k) ? 'is-op' : ''} ${k === 'AC' ? 'is-ac' : ''} ${broken.includes(k) ? 'is-broken' : ''}`} onClick={() => press(k)}>
              {k}
              {broken.includes(k) && <i className="p5-sticker" />}
            </button>
          ))}
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Multiplying and dividing by 10, 100, 1000: digits slide through the chart
// ===========================================================================

type Num = { digits: string; top: number }

/** "0.30" → digits "3", top place −1. "32 000" → "32", top 4. Zeros at the ends are drawn as fillers. */
function toNum(s: string): Num {
  const clean = s.replace(/\s/g, '')
  const [i, f = ''] = clean.split('.')
  const all = (i + f).replace(/^0+/, '')
  const lead = (i + f).length - all.length
  const top = i.length - 1 - lead
  const digits = all.replace(/0+$/, '') || '0'
  return { digits, top: digits === '0' ? 0 : top }
}

function numText({ digits, top }: Num): string {
  if (digits === '0') return '0'
  const low = top - digits.length + 1
  const hiE = Math.max(top, 0)
  const loE = Math.min(low, 0)
  let int = ''
  let frac = ''
  for (let e = hiE; e >= loE; e--) {
    const k = top - e
    const d = k >= 0 && k < digits.length ? digits[k] : '0'
    if (e >= 0) int += d
    else frac += d
  }
  const intN = Number(int)
  return `${intN >= 10000 ? sp(intN) : int}${frac ? `.${frac}` : ''}`
}

const SHIFT_PLACES = [5, 4, 3, 2, 1, 0, -1, -2, -3]
const SHIFT_NAME: Record<number, string> = { 5: 'Hundred thousands', 4: 'Ten thousands', 3: 'Thousands', 2: 'Hundreds', 1: 'Tens', 0: 'Ones', [-1]: 'Tenths', [-2]: 'Hundredths', [-3]: 'Thousandths' }

/**
 * A place-value chart where the digits really move: × 10 slides every digit
 * one place to the left, ÷ 100 slides it two places to the right. The decimal
 * point stays still — it is the digits that change their value.
 */
export function ShiftChart({ start = '1.25', presets = ['1.25', '0.3', '2.002', '12.4', '245', '32 000'], intro }: { start?: string; presets?: string[]; intro?: ReactNode }) {
  const [n, setN] = useState<Num>(() => toNum(start))
  const [log, setLog] = useState<string[]>([])
  const [ids, setIds] = useState(0)
  const low = n.top - n.digits.length + 1
  const can = (k: number) => n.top + k <= 5 && low + k >= -3
  const move = (k: number, label: string) => {
    if (!can(k)) return
    const before = numText(n)
    const after = numText({ ...n, top: n.top + k })
    setN({ ...n, top: n.top + k })
    setLog([`${before} ${label} = ${after}`, ...log].slice(0, 4))
    sfx.whoosh()
  }
  const reset = (s: string) => (setN(toNum(s)), setLog([]), setIds(ids + 1))
  const col = (e: number) => SHIFT_PLACES.indexOf(e)
  const fillers: number[] = []
  if (n.digits !== '0') {
    for (let e = Math.max(n.top, 0); e >= Math.min(low, 0); e--) if (e > n.top || e < low) fillers.push(e)
  }
  return (
    <Act
      tag="× and ÷ by 10, 100, 1000"
      more={
        <ActMore
          at={0}
          pages={() => {
            const x = numText(n).replace(/\s/g, '')
            const v = (k: number) => String(Number((Number(x) * 10 ** k).toPrecision(12))).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
            return taskPages({
              task: <>Multiply and divide <b>{numText(n)}</b> by 10, 100 and 1000.</>,
              lines: [`${numText(n)} × 10 = ${v(1)} || every digit moves 1 place to the left`, `${numText(n)} × 100 = ${v(2)} || 2 places to the left`, `${numText(n)} × 1000 = ${v(3)} || 3 places to the left`, `${numText(n)} ÷ 10 = ${v(-1)} || 1 place to the right`, `${numText(n)} ÷ 100 = ${v(-2)} || 2 places to the right`, `${numText(n)} ÷ 1000 = ${v(-3)} || 3 places to the right`],
              check: ['× makes it bigger, ÷ makes it smaller || the number of zeros = the number of places'],
            })
          }}
        />
      }
      scene="paper"
      prompt={intro ?? <>Press a button and watch the digits move. Which way? How many places?</>}
      tools={
        <>
          {presets.map((p) => (
            <Btn key={p} onClick={() => reset(p)}>
              {p}
            </Btn>
          ))}
        </>
      }
    >
      <div className="p5-shift">
        <div className="p5-shift-chart" style={{ gridTemplateColumns: `repeat(${SHIFT_PLACES.length}, 1fr)` }}>
          {SHIFT_PLACES.map((e) => (
            <div key={e} className={`p5-shift-head ${e < 0 ? 'is-dec' : ''}`}>
              {SHIFT_NAME[e]}
            </div>
          ))}
          <div className="p5-shift-row" style={{ gridColumn: `1 / -1` }}>
            {[...n.digits].map((d, k) => (
              <span key={`${ids}-${k}`} className="p5-shift-digit" style={{ left: `${(col(n.top - k) + 0.5) * (100 / SHIFT_PLACES.length)}%` }}>
                {d}
              </span>
            ))}
            {fillers.map((e) => (
              <span key={`z${e}`} className="p5-shift-digit is-zero" style={{ left: `${(col(e) + 0.5) * (100 / SHIFT_PLACES.length)}%` }}>
                0
              </span>
            ))}
            <i className="p5-shift-point" style={{ left: `${(col(0) + 1) * (100 / SHIFT_PLACES.length)}%` }} />
          </div>
        </div>
        <div className="p5-shift-now">{numText(n)}</div>
        <div className="p5-shift-btns">
          {(
            [
              [1, '× 10'],
              [2, '× 100'],
              [3, '× 1000'],
              [-1, '÷ 10'],
              [-2, '÷ 100'],
              [-3, '÷ 1000'],
            ] as [number, string][]
          ).map(([k, l]) => (
            <button key={l} className={`p5-shift-btn ${k > 0 ? 'is-up' : 'is-down'}`} disabled={!can(k)} onClick={() => move(k, l)}>
              {l}
            </button>
          ))}
        </div>
        <ul className="p5-shift-log">
          {log.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
      </div>
    </Act>
  )
}

/** 43 —× 2→ 86 —× 10→ 860: the book's arrows for splitting × 20 into × 2 then × 10. */
export function Chain({ start, steps }: { start: ReactNode; steps: [string, ReactNode][] }) {
  return (
    <div className="p5-chain">
      <b>{start}</b>
      {steps.map(([op, v], i) => (
        <span key={i} className="p5-chain-step">
          <i>
            <small>{op}</small>
          </i>
          <b>{v}</b>
        </span>
      ))}
    </div>
  )
}

// ===========================================================================
// Fractions
// ===========================================================================

type F = [number, number]

/** a wholes shared among b people: every whole is cut into b equal parts, and one person's parts are coloured. */
export function ShareWholes({ a, b, size = 4.4, colour = '#ff9a2e', label = true }: { a: number; b: number; size?: number; colour?: string; label?: boolean }) {
  const r = 20
  const pie = (k: number) => (
    <svg key={k} viewBox="-22 -22 44 44" style={{ width: `${size}em`, height: `${size}em` }} aria-hidden>
      <circle r={r} fill="#fff6e6" stroke={INK5} strokeWidth={1.6} />
      {[...Array(b)].map((_, j) => {
        const a0 = -Math.PI / 2 + (j * 2 * Math.PI) / b
        const a1 = -Math.PI / 2 + ((j + 1) * 2 * Math.PI) / b
        const big = a1 - a0 > Math.PI ? 1 : 0
        const on = b === 1 || j === 0
        return (
          <path
            key={j}
            d={b === 1 ? `M ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0` : `M 0 0 L ${r * Math.cos(a0)} ${r * Math.sin(a0)} A ${r} ${r} 0 ${big} 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} Z`}
            fill={on ? colour : 'transparent'}
            stroke={INK5}
            strokeWidth={1.2}
          />
        )
      })}
    </svg>
  )
  const whole = Math.floor(a / b)
  const rem = a % b
  return (
    <figure className="p5-share">
      <div className="p5-share-pies">{[...Array(a)].map((_, k) => pie(k))}</div>
      {label && (
        <figcaption>
          {a} ÷ {b} = <Frac n={a} d={b} />
          {a > b && rem > 0 && (
            <>
              {' '}
              = {whole} <Frac n={rem} d={b} />
            </>
          )}
          {a >= b && rem === 0 && <> = {whole}</>}
          <small>one person's share is coloured</small>
        </figcaption>
      )}
    </figure>
  )
}

/**
 * The area model for a fraction of a fraction: the square is cut into
 * columns for one fraction and rows for the other. Where they overlap is the
 * product, and you can count it: 1/3 of 1/2 is 1 part out of 6.
 */
export function FracArea({ a, b, size = 11, show = 'both' }: { a: F; b: F; size?: number; show?: 'cols' | 'both' }) {
  const S = 120
  const [an, ad] = a
  const [bn, bd] = b
  const cw = S / bd
  const rh = S / ad
  return (
    <figure className="p5-farea">
      <svg viewBox={`-4 -4 ${S + 8} ${S + 8}`} style={{ width: `${size}em`, height: `${size}em` }} aria-hidden>
        <rect width={S} height={S} fill="#fff" />
        <rect width={cw * bn} height={S} fill="#cfe2ff" />
        {show === 'both' && <rect width={cw * bn} height={rh * an} fill="#ff9a2e" />}
        {show === 'both' && <rect x={cw * bn} width={S - cw * bn} height={rh * an} fill="url(#p5hatch)" />}
        <defs>
          <pattern id="p5hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="#fff7d4" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="#f0c44c" strokeWidth="2" />
          </pattern>
        </defs>
        {[...Array(bd + 1)].map((_, i) => (
          <line key={`c${i}`} x1={i * cw} x2={i * cw} y1={0} y2={S} stroke={INK5} strokeWidth={i === 0 || i === bd ? 2 : 1} />
        ))}
        {show === 'both' &&
          [...Array(ad + 1)].map((_, i) => <line key={`r${i}`} x1={0} x2={S} y1={i * rh} y2={i * rh} stroke={INK5} strokeWidth={i === 0 || i === ad ? 2 : 1} strokeDasharray={i === 0 || i === ad ? undefined : '4 2'} />)}
        <rect width={S} height={S} fill="none" stroke={INK5} strokeWidth={2.4} />
      </svg>
      <figcaption>
        {show === 'both' ? (
          <>
            <Frac n={an} d={ad} /> of <Frac n={bn} d={bd} /> = <Frac n={an * bn} d={ad * bd} />
            <small>
              {an * bn} dark {an * bn === 1 ? 'part' : 'parts'} out of {ad * bd} equal parts
            </small>
          </>
        ) : (
          <>
            <Frac n={bn} d={bd} /> of the square
          </>
        )}
      </figcaption>
    </figure>
  )
}

const gcd5 = (a: number, b: number): number => (b ? gcd5(b, a % b) : Math.abs(a))

/** Choose two fractions and watch the overlap: the product of the numerators over the product of the denominators. */
export function FracAreaTool() {
  const [a, setA] = useState<F>([1, 3])
  const [b, setB] = useState<F>([1, 2])
  const step = (f: F, set: (x: F) => void, part: 0 | 1, d: number) => {
    const nx: F = [...f] as F
    nx[part] = Math.max(1, Math.min(9, nx[part] + d))
    if (nx[0] > nx[1]) return
    set(nx)
    sfx.tap()
  }
  const pn = a[0] * b[0]
  const pd = a[1] * b[1]
  const g = gcd5(pn, pd)
  const stepper = (f: F, set: (x: F) => void, name: string) => (
    <div className="p5-fstep">
      <span>{name}</span>
      <div>
        <Btn onClick={() => step(f, set, 0, -1)}>−</Btn>
        <b>{f[0]}</b>
        <Btn onClick={() => step(f, set, 0, 1)}>+</Btn>
      </div>
      <hr />
      <div>
        <Btn onClick={() => step(f, set, 1, -1)}>−</Btn>
        <b>{f[1]}</b>
        <Btn onClick={() => step(f, set, 1, 1)}>+</Btn>
      </div>
    </div>
  )
  return (
    <Act more={<ActMore at={a[0] * 1000 + a[1] * 100 + b[0] * 10 + b[1]} pages={() => taskPages({ task: <>Find <Frac n={a[0]} d={a[1]} /> of <Frac n={b[0]} d={b[1]} />.</>, lines: [`Shade ${b[0]}/${b[1]}: cut the square into ${b[1]} strips, shade ${b[0]} || "this much"`, `Cut the other way into ${a[1]} || now there are ${a[1]} × ${b[1]} = ${pd} small parts`, `Take ${a[0]} of the ${a[1]} rows of the shaded part || ${a[0]} × ${b[0]} = ${pn} dark part${pn === 1 ? "" : "s"}`, `${a[0]}/${a[1]} × ${b[0]}/${b[1]} = ${pn}/${pd} || dark parts over all the parts`, ...(g > 1 ? [`${pn}/${pd} = *${pn / g}/${pd / g}* || divide top and bottom by ${g}`] : [`*${pn}/${pd}* is already in simplest form || no common factor`])], answer: `${pn / g}/${pd / g}`, check: [`Count the dark parts: ${pn} out of ${pd} || matches the picture`] })} />} tag="fraction of a fraction" scene="paper" prompt={<>Change the fractions. Count the dark parts and all the parts.</>}>
      <div className="p5-fatool">
        {stepper(a, setA, 'take')}
        <span className="p5-of">of</span>
        {stepper(b, setB, 'this much')}
        <FracArea a={a} b={b} size={12} />
        <div className="p5-fa-sum">
          <Frac n={a[0]} d={a[1]} /> × <Frac n={b[0]} d={b[1]} /> = <Frac n={`${a[0]} × ${b[0]}`} d={`${a[1]} × ${b[1]}`} /> = <Frac n={pn} d={pd} />
          {g > 1 && (
            <>
              {' '}
              = <Frac n={pn / g} d={pd / g} />
            </>
          )}
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Rate
// ===========================================================================

/** Two columns that change together: 5 min ÷ 5 → 1 min, so 300 pages ÷ 5 → 60 pages. */
export function RateArrows({ rows, ops, heads, ask }: { rows: [ReactNode, ReactNode][]; ops: string[]; heads?: [string, string]; ask?: number }) {
  return (
    <div className="p5-rate">
      {heads && (
        <>
          <span className="p5-rate-head">{heads[0]}</span>
          <span />
          <span className="p5-rate-head">{heads[1]}</span>
        </>
      )}
      {rows.map(([l, r], i) => (
        <div key={i} className="p5-rate-group">
          {i > 0 && (
            <div className="p5-rate-ops">
              <i>{ops[i - 1]}</i>
              <span />
              <i>{ops[i - 1]}</i>
            </div>
          )}
          <div className={`p5-rate-row ${ask === i ? 'is-ask' : ''}`}>
            <b>{l}</b>
            <span>→</span>
            <b>{r}</b>
          </div>
        </div>
      ))}
    </div>
  )
}

// ===========================================================================
// Car-park charges: first hour, then every half hour or part of it
// ===========================================================================

const hm = (m: number) => {
  const h = Math.floor(m / 60) % 24
  const mm = m % 60
  const h12 = h % 12 === 0 ? 12 : h % 12
  return mm === 0 && h === 12 ? '12 noon' : `${h12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
}
export const money = (c: number) => `$${(Math.round(c * 100) / 100).toFixed(2)}`

export type Tariff = { first: number; firstMins?: number; next: number; block: number }

export function charge(mins: number, t: Tariff) {
  const fm = t.firstMins ?? 60
  if (mins <= 0) return { total: 0, blocks: 0 }
  const rest = Math.max(0, mins - fm)
  const blocks = Math.ceil(rest / t.block - 1e-9)
  return { total: t.first + blocks * t.next, blocks }
}

/** The stay drawn as a strip of time: the first hour, then half-hour blocks; a part block is charged as a whole one. */
export function ParkStrip({ start, end, t }: { start: number; end: number; t: Tariff }) {
  const fm = t.firstMins ?? 60
  const mins = end - start
  const { total, blocks } = charge(mins, t)
  const span = Math.max(fm + blocks * t.block, mins)
  const W = 100
  const x = (m: number) => (m / span) * W
  const segs: { a: number; b: number; fee: number; part: boolean; first: boolean }[] = [{ a: 0, b: Math.min(fm, span), fee: t.first, part: mins < fm, first: true }]
  for (let k = 0; k < blocks; k++) {
    const a = fm + k * t.block
    segs.push({ a, b: a + t.block, fee: t.next, part: mins < a + t.block, first: false })
  }
  return (
    <figure className="p5-park">
      <svg viewBox="-6 -14 112 36" aria-hidden>
        {segs.map((s, i) => (
          <g key={i}>
            <rect x={x(s.a)} y={0} width={x(s.b) - x(s.a)} height={8} fill={s.first ? '#ffd23f' : '#9fd0ff'} stroke={INK5} strokeWidth={0.5} />
            {s.part && <rect x={x(mins)} y={0} width={x(s.b) - x(mins)} height={8} fill="url(#p5parthatch)" stroke="none" />}
            <text x={(x(s.a) + x(s.b)) / 2} y={-3} textAnchor="middle" className="p5-park-fee">
              {money(s.fee)}
            </text>
            <text x={(x(s.a) + x(s.b)) / 2} y={5.4} textAnchor="middle" className="p5-park-len">
              {s.first ? (fm === 60 ? '1 h' : `${fm} min`) : t.block === 30 ? '½ h' : `${t.block / 60} h`}
            </text>
          </g>
        ))}
        <defs>
          <pattern id="p5parthatch" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="2" height="2" fill="#ffffffaa" />
            <line x1="0" y1="0" x2="0" y2="2" stroke="#3d7be0" strokeWidth="0.6" />
          </pattern>
        </defs>
        <line x1={x(mins)} x2={x(mins)} y1={-1} y2={13} stroke="#e8423f" strokeWidth={0.7} />
        <text x={0} y={15} textAnchor="middle" className="p5-park-time">
          {hm(start)}
        </text>
        <text x={x(mins)} y={19.5} textAnchor="middle" className="p5-park-time is-out">
          out {hm(end)}
        </text>
      </svg>
      <figcaption>
        {money(t.first)}
        {blocks > 0 && ` + ${blocks} × ${money(t.next)}`} = <b>{money(total)}</b>
      </figcaption>
    </figure>
  )
}

/** Move the time out and watch the charge jump at every half hour. */
export function ParkingTool({ t = { first: 2.2, next: 1.2, block: 30 }, start = 600 }: { t?: Tariff; start?: number }) {
  const [end, setEnd] = useState(start + 95)
  const mins = end - start
  return (
    <Act more={<ActMore at={mins} pages={() => { const c = charge(mins, t); const fm = t.firstMins ?? 60; return taskPages({ task: <>Park from {hm(start)} to {hm(end)}. First {fm === 60 ? 'hour' : `${fm} min`} {money(t.first)}, then {money(t.next)} for every {t.block} min or part of it.</>, lines: [`${hm(start)} to ${hm(end)} = ${mins} min || time parked`, mins <= fm ? `${mins} min is within the first ${fm} min || only the first charge` : `${mins} − ${fm} = ${mins - fm} min after the first ${fm === 60 ? 'hour' : `${fm} min`} || the rest of the time`, ...(mins > fm ? [`${mins - fm} ÷ ${t.block} → ${c.blocks} block${c.blocks === 1 ? '' : 's'} || a part block counts as a whole one`, `${money(t.first)} + ${c.blocks} × ${money(t.next)} = *${money(c.total)}* || first charge + blocks`] : [`Charge = *${money(c.total)}* || the first charge`])], answer: money(c.total), check: [`${c.blocks} block${c.blocks === 1 ? '' : 's'} of ${t.block} min cover ${c.blocks * t.block} min ≥ ${Math.max(0, mins - fm)} min || enough time is paid for`] }) }} />} tag="parking charges" scene="paper" prompt={<>First hour {money(t.first)}, then {money(t.next)} for every ½ hour or part of it. Move the time you leave.</>}>
      <div className="p5-parktool">
        <ParkStrip start={start} end={end} t={t} />
        <div className="p5-parktool-btns">
          <Btn onClick={() => setEnd(Math.max(start + 5, end - 15))}>− 15 min</Btn>
          <Btn onClick={() => setEnd(Math.max(start + 5, end - 5))}>− 5 min</Btn>
          <b>
            {Math.floor(mins / 60)} h {mins % 60} min
          </b>
          <Btn onClick={() => setEnd(Math.min(start + 420, end + 5))}>+ 5 min</Btn>
          <Btn onClick={() => setEnd(Math.min(start + 420, end + 15))}>+ 15 min</Btn>
        </div>
      </div>
    </Act>
  )
}

// ===========================================================================
// Percentage
// ===========================================================================

/** A bar from 0% to 100% with its parts, the book's percentage model. */
export function PercentBar({ whole, segs }: { whole?: ReactNode; segs: { pct: number; label?: ReactNode; colour?: string; value?: ReactNode }[]; width?: number }) {
  // As the book draws it: the parts with their names (and amounts) inside, each percentage on a brace above, the whole below.
  const str = (n: ReactNode) => (n === undefined || n === null || n === false ? '' : String(n))
  const spec: MSpec = {
    rows: [{ parts: segs.map((s, i) => ({ w: s.pct, fill: MODEL_TONES[i % MODEL_TONES.length], text: [str(s.label), str(s.value)].filter(Boolean).join(' ') || undefined })) }],
    braces: [
      ...segs.map((s, i) => ({ row: 0, from: i, to: i, text: `${s.pct}%`, side: 'above' as const })),
      ...(whole ? [{ row: 0, from: 0, to: segs.length - 1, text: `100% = ${str(whole)}`, side: 'below' as const }] : []),
    ],
  }
  return (
    <figure className="p5-pbar">
      <ModelSvg spec={spec} />
    </figure>
  )
}

/** A number line with several rows of names for the same points: fractions, decimals, percentages; km and m. */
export function MultiLine({ rows, n, hi, width = 30 }: { rows: { name?: string; labels: ReactNode[] }[]; n: number; hi?: number[]; width?: number }) {
  return (
    <figure className="p5-mline" style={{ width: `min(${width}em, 90vw)` }}>
      <div className="p5-mline-line">
        {[...Array(n)].map((_, i) => (
          <i key={i} className={hi?.includes(i) ? 'is-hi' : ''} style={{ left: `${(i / (n - 1)) * 100}%` }} />
        ))}
      </div>
      {rows.map((r, ri) => (
        <div key={ri} className="p5-mline-row">
          {r.name && <em>{r.name}</em>}
          {r.labels.map((l, i) => (
            <span key={i} className={hi?.includes(i) ? 'is-hi' : ''} style={{ left: `${(i / (n - 1)) * 100}%` }}>
              {withFracs(l)}
            </span>
          ))}
        </div>
      ))}
    </figure>
  )
}

/** Shade some of a grid of squares: 30 of 100, or 60 of 200, is 30%. */
export function PercentGrid({ shaded, total = 100, cols = 10, colour = '#3f81e8', size = 9 }: { shaded: number; total?: number; cols?: number; colour?: string; size?: number }) {
  const rows = Math.ceil(total / cols)
  return (
    <div className="p5-pgrid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, width: `${size * (cols / 10)}em`, height: `${(size * rows) / 10}em` }}>
      {[...Array(total)].map((_, i) => (
        <i key={i} style={{ background: i < shaded ? colour : undefined }} />
      ))}
    </div>
  )
}

/** 100% → 1% → the percentage you want: the unitary way, worked out for any whole and any percentage. */
export function PercentTool({ wholes = [400, 600, 80, 36, 1650], pcts = [9, 15, 25, 55, 80, 12, 20] }: { wholes?: number[]; pcts?: number[] }) {
  const [w, setW] = useState(wholes[0])
  const [p, setP] = useState(pcts[1])
  const [mode, setMode] = useState<'of' | 'off' | 'gst'>('off')
  const part = (w * p) / 100
  const cash = (x: number) => (Number.isInteger(x) ? `$${sp(x)}` : money(x))
  return (
    <Act more={<ActMore at={w * 1000 + p} pages={() => taskPages({ task: <>{mode === 'gst' ? <>Add {p}% tax to ${sp(w)}.</> : mode === 'off' ? <>${sp(w)} with {p}% off. What do you pay?</> : <>Find {p}% of ${sp(w)}.</>}</>, lines: [`100% = $${sp(w)} || the whole is 100%`, `1% = $${sp(w)} ÷ 100 = ${cash(w / 100)} || divide the whole into 100 equal parts`, `${p}% = ${p} × ${cash(w / 100)} = *${cash(part)}* || ${p} of those parts`, ...(mode === 'off' ? [`$${sp(w)} − ${cash(part)} = *${cash(w - part)}* || take the discount off the price`] : mode === 'gst' ? [`$${sp(w)} + ${cash(part)} = *${cash(w + part)}* || add the tax to the price`] : [])], answer: mode === 'off' ? cash(w - part) : mode === 'gst' ? cash(w + part) : cash(part), check: mode === 'off' ? [`${100 - p}% of $${sp(w)} = ${cash(w - part)} || we pay ${100 - p}% of the price`] : mode === 'gst' ? [`${100 + p}% of $${sp(w)} = ${cash(w + part)} || we pay ${100 + p}% of the price`] : [`${cash(part)} ÷ $${sp(w)} × 100% = ${p}% || work back to the percentage`] })} />} tag="percentage of a whole" scene="paper" prompt={<>Pick a price and a percentage. How much is it? What do you pay?</>}>
      <div className="p5-ptool">
        <div className="p5-ptool-pick">
          <span>whole</span>
          {wholes.map((x) => (
            <button key={x} className={x === w ? 'is-on' : ''} onClick={() => setW(x)}>
              ${sp(x)}
            </button>
          ))}
        </div>
        <div className="p5-ptool-pick">
          <span>percentage</span>
          {pcts.map((x) => (
            <button key={x} className={x === p ? 'is-on' : ''} onClick={() => setP(x)}>
              {x}%
            </button>
          ))}
        </div>
        <div className="p5-ptool-pick">
          <span>it is a</span>
          {(
            [
              ['of', 'part of the whole'],
              ['off', 'discount'],
              ['gst', 'tax added'],
            ] as const
          ).map(([k, l]) => (
            <button key={k} className={k === mode ? 'is-on' : ''} onClick={() => setMode(k)}>
              {l}
            </button>
          ))}
        </div>
        <PercentBar
          whole={`${cash(w)} is 100%`}
          segs={
            mode === 'gst'
              ? [
                  { pct: 100 * (100 / (100 + p)), label: 'price', value: cash(w), colour: '#9fd0ff' },
                  { pct: 100 * (p / (100 + p)), label: `${p}%`, value: cash(part), colour: '#ff8cb6' },
                ]
              : [
                  { pct: p, label: mode === 'off' ? 'discount' : `${p}%`, value: cash(part), colour: '#ff9a2e' },
                  { pct: 100 - p, label: mode === 'off' ? 'you pay' : 'the rest', value: cash(w - part), colour: '#cfe8b6' },
                ]
          }
        />
        <ol className="p5-ptool-steps">
          <li>100% = {cash(w)}</li>
          <li>1% = {cash(w)} ÷ 100 = {cash(w / 100)}</li>
          <li>
            {p}% = {cash(w / 100)} × {p} = <b>{cash(part)}</b>
          </li>
          {mode === 'off' && (
            <li>
              you pay {cash(w)} − {cash(part)} = <b>{cash(w - part)}</b> (that is {100 - p}% of the price)
            </li>
          )}
          {mode === 'gst' && (
            <li>
              you pay {cash(w)} + {cash(part)} = <b>{cash(w + part)}</b>
            </li>
          )}
        </ol>
      </div>
    </Act>
  )
}
