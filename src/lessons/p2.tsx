import { useState, type ReactNode } from 'react'
import './p2.css'
import { Sprite, type SpriteName } from './pixel'
import { Act, Btn, Confetti, Feedback, rand, shuffle, useCheck, useSlide, useSteps, type Scene } from './kit'
import { AskAbout, Frac, GroupsView, type AskQ } from './b1b'
import { ShapeSvg, type ShapeKind } from './shapes'
import { sfx } from './sfx'
import { taskPages } from './teach-scaffold'
import { columnWork } from './act-work'
import { ActMore } from './act-more'
import { actPages } from './teach-scaffold'
import { ModelSvg, fromLegacy, type ExtraBrace, type LegacyPart, type LegacyTotal } from './bar-model'

/**
 * Activities for Primary 2 (Textbooks 2A and 2B): numbers to 1000, the
 * column method with hundreds, bar models, metres, the times tables,
 * mass, time to the minute, fractions, volume, scaled picture graphs and
 * tally charts, patterns and 3-D shapes.
 */

export const near = (n: number, step = 1, lo = 0) => shuffle([...new Set([n, n + step, Math.max(lo, n - step)])])

// ---------------------------------------------------------------------------
// Numbers to 1000
// ---------------------------------------------------------------------------

const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

/** 243 → "two hundred and forty-three". */
export function words(n: number): string {
  if (n === 0) return 'zero'
  if (n === 1000) return 'one thousand'
  const h = Math.floor(n / 100)
  const r = n % 100
  const two = r < 10 ? ONES[r] : r < 20 ? TEENS[r - 10] : TENS[Math.floor(r / 10)] + (r % 10 ? `-${ONES[r % 10]}` : '')
  if (!h) return two
  return `${ONES[h]} hundred${r ? ` and ${two}` : ''}`
}

/** Base-ten blocks: hundred flats, ten rods and ones. */
export function Blocks3({ n, colour = '#3d7be0', size = 1 }: { n: number; colour?: string; size?: number }) {
  const h = Math.floor(n / 100)
  const t = Math.floor((n % 100) / 10)
  const o = n % 10
  return (
    <div className="lx-b3" style={{ fontSize: `${size}em` }}>
      <div className="lx-b3-h">
        {[...Array(h)].map((_, i) => (
          <span key={i} className="lx-flat" style={{ background: colour }} />
        ))}
      </div>
      <div className="lx-b3-t">
        {[...Array(t)].map((_, i) => (
          <span key={i} className="lx-rod10" style={{ background: colour }} />
        ))}
      </div>
      <div className="lx-b3-o">
        {[...Array(o)].map((_, i) => (
          <span key={i} className="lx-unit" style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}

/** A hundreds-tens-ones chart for a number. */
export function PlaceChart({ n, highlight }: { n: number; highlight?: 'h' | 't' | 'o' }) {
  const d = [Math.floor(n / 100), Math.floor((n % 100) / 10), n % 10]
  return (
    <div className="lx-pchart">
      {['Hundreds', 'Tens', 'Ones'].map((h, i) => (
        <div key={h} className={`lx-pchart-col ${highlight === 'hto'[i] ? 'is-hi' : ''}`}>
          <span>{h}</span>
          <b>{d[i]}</b>
        </div>
      ))}
    </div>
  )
}

/** Packs of 100, packs of 10 and some more: how many altogether? (2A pp. 4–8). */
export function CountPacks({ h, t, o, sprite, unit, intro }: { h: number; t: number; o: number; sprite: SpriteName; unit: string; intro?: string }) {
  const n = h * 100 + t * 10 + o
  return (
    <AskAbout
      tag="count in hundreds, tens and ones"
      scene="market"
      intro={intro ?? `Each big crate has 100 ${unit}. Each small pack has 10.`}
      qs={[
        { ask: 'Count the big crates in hundreds. How many is that?', options: near(h * 100, 100, 100), answer: h * 100 },
        { ask: `How many ${unit} are there altogether?`, options: shuffle([n, h * 100 + o * 10 + t, n + 10].filter((v, i, a) => a.indexOf(v) === i)), answer: n },
        { ask: 'How do we say it?', options: shuffle([words(n), words(n + 100 > 999 ? n - 100 : n + 100), words(h * 100 + o * 10 + t === n ? n + 1 : h * 100 + o * 10 + t)].filter((v, i, a) => a.indexOf(v) === i)), answer: words(n) },
      ]}
      visual={
        <div className="lx-packs">
          {[...Array(h)].map((_, i) => (
            <div key={`h${i}`} className="lx-pack100">
              <Sprite name={sprite} size={2.4} />
              <b>100</b>
            </div>
          ))}
          {[...Array(t)].map((_, i) => (
            <div key={`t${i}`} className="lx-pack10">
              <Sprite name={sprite} size={1.4} />
              <b>10</b>
            </div>
          ))}
          <div className="lx-loose">
            {[...Array(o)].map((_, i) => (
              <Sprite key={i} name={sprite} size={1.5} />
            ))}
          </div>
        </div>
      }
    />
  )
}

/** Place value: what does each digit stand for? (2A pp. 11–13). */
export function PlaceValue({ n, colour }: { n: number; colour?: string }) {
  const d = [Math.floor(n / 100), Math.floor((n % 100) / 10), n % 10]
  const qs: AskQ[] = [
    { ask: 'How many are there?', options: shuffle([n, d[2] * 100 + d[1] * 10 + d[0], n + 100 <= 999 ? n + 100 : n - 100].filter((v, i, a) => a.indexOf(v) === i)), answer: n },
    { ask: `The digit ${d[0]} is in the hundreds place. What does it stand for?`, options: shuffle([d[0], d[0] * 10, d[0] * 100].filter((v, i, a) => a.indexOf(v) === i)), answer: d[0] * 100 },
    { ask: `The digit ${d[1]} is in the tens place. What does it stand for?`, options: shuffle([d[1], d[1] * 10, d[1] * 100 || 100].filter((v, i, a) => a.indexOf(v) === i)), answer: d[1] * 10 },
    { ask: `Which is the same as ${n}?`, options: shuffle([`${d[0] * 100} + ${d[1] * 10} + ${d[2]}`, `${d[0]} + ${d[1]} + ${d[2]}`, `${d[2] * 100} + ${d[1] * 10} + ${d[0]}`]), answer: `${d[0] * 100} + ${d[1] * 10} + ${d[2]}` },
  ]
  return <AskAbout tag="hundreds, tens and ones" scene="paper" qs={qs} visual={(qi) => <div className="lx-pv3"><Blocks3 n={n} colour={colour} /><PlaceChart n={n} highlight={qi === 1 ? 'h' : qi === 2 ? 't' : undefined} /></div>} />
}

/** > or < or = ? (2A pp. 14–19). */
export function SymbolCompare({ pairs, blocks = true }: { pairs: [number, number][]; blocks?: boolean }) {
  return (
    <AskAbout
      tag="compare with > and <"
      scene="paper"
      intro="Compare the hundreds first, then the tens, then the ones."
      qs={pairs.map(([a, b]) => ({ ask: `${a}  ?  ${b}`, options: ['>', '<', '='], answer: a > b ? '>' : a < b ? '<' : '=' }))}
      visual={(qi) => {
        const [a, b] = pairs[Math.min(qi, pairs.length - 1)]
        return (
          <div className="lx-cmp3">
            <div>
              {blocks && a <= 999 && <Blocks3 n={a} size={0.7} />}
              <PlaceChart n={a} />
            </div>
            <div>
              {blocks && b <= 999 && <Blocks3 n={b} colour="#ff9a2e" size={0.7} />}
              <PlaceChart n={b} />
            </div>
          </div>
        )
      }}
    />
  )
}

/** Pair them up in twos: odd or even? (2A pp. 22–23). */
export function OddEven({ items }: { items: { n: number; sprite: SpriteName }[] }) {
  return (
    <AskAbout
      tag="odd and even"
      scene="park"
      intro="Pair them up in twos."
      qs={items.map((it) => ({ ask: `${it.n}: odd or even?`, options: ['odd', 'even'], answer: it.n % 2 ? 'odd' : 'even' }))}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-pairs">
            {[...Array(Math.ceil(it.n / 2))].map((_, k) => (
              <div key={k} className={`lx-pair ${k * 2 + 1 === it.n ? 'is-odd' : ''}`}>
                <Sprite name={it.sprite} size={1.8} />
                {k * 2 + 1 < it.n && <Sprite name={it.sprite} size={1.8} />}
              </div>
            ))}
          </div>
        )
      }}
    />
  )
}

// ---------------------------------------------------------------------------
// The column method with hundreds (2A pp. 30–68)
// ---------------------------------------------------------------------------

export function HTOPad({ value, onChange, places = 3 }: { value: number | null; onChange: (n: number) => void; places?: 2 | 3 }) {
  const d = value === null ? [null, null, null] : [Math.floor(value / 100), Math.floor((value % 100) / 10), value % 10]
  const set = (i: number, v: number) => {
    const cur = d.map((x) => x ?? 0)
    cur[i] = v
    onChange(cur[0] * 100 + cur[1] * 10 + cur[2])
    sfx.tap(v)
  }
  const rows = places === 3 ? ['hundreds', 'tens', 'ones'] : ['tens', 'ones']
  const off = places === 3 ? 0 : 1
  return (
    <div className="lx-topad lx-htopad">
      {rows.map((r, k) => (
        <div key={r} className="lx-topad-row">
          <span className="lx-topad-head">{r}</span>
          {[...Array(10).keys()].map((v) => (
            <button type="button" key={v} className={`lx-pad-key ${d[k + off] === v ? 'is-on' : ''}`} onClick={(e) => (e.stopPropagation(), set(k + off, v))}>
              {v}
            </button>
          ))}
        </div>
      ))}
      <span className="lx-say">= <b>{value ?? '?'}</b></span>
    </div>
  )
}

type Snap = { say: ReactNode; top: number[]; res: (number | null)[]; carry: number[]; renamed: boolean[] }

const PLACE = ['ones', 'tens', 'hundreds']
const ONE = ['one', 'ten', 'hundred']

/** Every step of the column method for 3-digit numbers, with renaming and renaming across zeros. */
export function columnSnaps(a: number, b: number, op: '+' | '-'): Snap[] {
  const da = [a % 10, Math.floor(a / 10) % 10, Math.floor(a / 100)]
  const db = [b % 10, Math.floor(b / 10) % 10, Math.floor(b / 100)]
  const cols = a >= 100 || b >= 100 || (op === '+' && a + b >= 100) ? 3 : 2
  const snaps: Snap[] = []
  const res: (number | null)[] = [null, null, null]
  const carry = [0, 0, 0]
  const top = [...da]
  const renamed = [false, false, false]
  const push = (say: ReactNode) => snaps.push({ say, top: [...top], res: [...res], carry: [...carry], renamed: [...renamed] })
  if (op === '+') {
    for (let i = 0; i < cols; i++) {
      const s = da[i] + db[i] + carry[i]
      if (i === cols - 1 && s === 0 && i > 0) break
      push(
        <>
          Add the {PLACE[i]}: {da[i]} + {db[i]}
          {carry[i] ? ' + 1' : ''} = <b>{s} {PLACE[i]}</b>
        </>,
      )
      if (s >= 10 && i < 2) {
        res[i] = s - 10
        carry[i + 1] = 1
        push(
          <>
            Rename {s} {PLACE[i]} as{' '}
            <b>
              1 {ONE[i + 1]} {s - 10} {PLACE[i]}
            </b>
          </>,
        )
      } else res[i] = s
      snaps[snaps.length - 1].res = [...res]
      snaps[snaps.length - 1].carry = [...carry]
    }
    return snaps
  }
  for (let i = 0; i < cols; i++) {
    if (top[i] < db[i]) {
      let j = i + 1
      while (top[j] === 0 && j < 2) j++
      for (let k = j; k > i; k--) {
        const before = [top[k], top[k - 1]]
        top[k] -= 1
        top[k - 1] += 10
        renamed[k] = true
        renamed[k - 1] = true
        push(
          <>
            Not enough {PLACE[k - 1 === i ? i : k - 1]}. Rename {before[0]} {PLACE[k]} {before[1]} {PLACE[k - 1]} as{' '}
            <b>
              {top[k]} {PLACE[k]} {top[k - 1]} {PLACE[k - 1]}
            </b>
          </>,
        )
      }
    }
    res[i] = top[i] - db[i]
    push(
      <>
        Subtract the {PLACE[i]}: {top[i]} − {db[i]} = <b>{res[i]} {PLACE[i]}</b>
      </>,
    )
  }
  return snaps
}

function newColumn(op: '+' | '-', renaming: 'yes' | 'no' | 'any', digits: 2 | 3) {
  const lo = digits === 3 ? 100 : 10
  for (let k = 0; k < 500; k++) {
    const a = rand(lo, digits === 3 ? 899 : 89)
    const b = op === '+' ? rand(10, Math.min(999 - a, digits === 3 ? 899 : 89)) : rand(10, a - 1)
    if (op === '+' && a + b > 999) continue
    const da = [a % 10, Math.floor(a / 10) % 10]
    const db = [b % 10, Math.floor(b / 10) % 10]
    const r = op === '+' ? da[0] + db[0] >= 10 || da[1] + db[1] >= 10 : da[0] < db[0] || da[1] < db[1]
    if (renaming === 'any' || (renaming === 'yes') === r) return { a, b }
  }
  return { a: 345, b: 123 }
}

/** The column method to 1000: answer first, then step through (2A pp. 36–63). */
export function Column({ a: a0, b: b0, op = '+', story, renaming = 'any', digits = 3 }: { a?: number; b?: number; op?: '+' | '-'; story?: ReactNode; renaming?: 'yes' | 'no' | 'any'; digits?: 2 | 3 }) {
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : newColumn(op, renaming, digits)))
  const [k, setK] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const { a, b } = q
  const result = op === '+' ? a + b : a - b
  const snaps = columnSnaps(a, b, op)
  const cur = k ? snaps[k - 1] : null
  const da = [a % 10, Math.floor(a / 10) % 10, Math.floor(a / 100)]
  const db = [b % 10, Math.floor(b / 10) % 10, Math.floor(b / 100)]
  const cols = a >= 100 || b >= 100 || result >= 100 ? 3 : 2
  const idx = cols === 3 ? [2, 1, 0] : [1, 0]
  const sign = op === '+' ? '+' : '−'
  return (
    <Act
      tag={op === '+' ? 'add in columns' : 'subtract in columns'}
      scene="paper"
      more={<ActMore at={a * 7 + b} pages={() => taskPages({ task: story ?? <>Work out <b>{a} {sign} {b}</b>.</>, ...columnWork(a, b, op) })} />}
      prompt={story ?? <>Work out <b>{a} {sign} {b}</b>.</>}
      status={<Feedback state={chk.v} right={`Yes! ${a} ${sign} ${b} = ${result}.`} wrong="Try “show me how”, one step at a time." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= snaps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= snaps.length ? 'all steps shown' : 'next step'}
          </Btn>
          {k > 0 && <Btn onClick={() => setK(0)}>hide steps</Btn>}
          {a0 === undefined && (
            <Btn tone="pink" onClick={() => (setQ(newColumn(op, renaming, digits)), setK(0), setAns(null), chk.reset())}>
              new sum
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-col">
          <div className="lx-col-grid" style={{ gridTemplateColumns: `repeat(${cols + 1}, 2.4em)` }}>
            <span />
            {idx.map((i) => (
              <span key={`h${i}`} className="lx-col-h">
                {'OTH'[i]}
              </span>
            ))}
            <span />
            {idx.map((i) => (
              <span key={`c${i}`} className="lx-col-small">
                {op === '+' ? (cur?.carry[i] ? '1' : '') : cur?.renamed[i] ? cur.top[i] : ''}
              </span>
            ))}
            <span />
            {idx.map((i) => (
              <span key={`a${i}`} className={op === '-' && cur?.renamed[i] ? 'is-crossed' : ''}>
                {i === 2 && !da[2] ? '' : da[i]}
              </span>
            ))}
            <span>{sign}</span>
            {idx.map((i) => (
              <span key={`b${i}`}>{(i === 2 && !db[2]) || (i === 1 && !db[1] && !db[2]) ? '' : db[i]}</span>
            ))}
            <span className="lx-col-line" />
            {idx.map((i) => (
              <span key={`r${i}`} className="lx-col-line">
                {cur?.res[i] ?? ''}
              </span>
            ))}
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {snaps.slice(0, k).map((s, i) => (
                <li key={i}>{s.say}</li>
              ))}
            </ol>
          )}
        </div>
        <div className="lx-answer-col">
          <HTOPad value={ans} onChange={(v) => (setAns(v), chk.reset())} places={cols === 3 ? 3 : 2} />
          <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === result)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

/** Mental steps: add or subtract ones, tens or hundreds (2A pp. 30–35). */
export function PlaceStep({ a, b, op = '+' }: { a: number; b: number; op?: '+' | '-' }) {
  const place = b >= 100 ? 'hundreds' : b >= 10 ? 'tens' : 'ones'
  const r = op === '+' ? a + b : a - b
  return (
    <AskAbout
      tag={`${op === '+' ? 'add' : 'subtract'} the ${place}`}
      scene="paper"
      intro={`Only the ${place} change.`}
      qs={[{ ask: `${a} ${op === '+' ? '+' : '−'} ${b} = ?`, options: near(r, b >= 100 ? 100 : b >= 10 ? 10 : 1), answer: r }]}
      visual={(_, done) => (
        <div className="lx-cmp3">
          <PlaceChart n={a} highlight={place[0] as 'h' | 't' | 'o'} />
          <span className="lx-bignum-inline">{op === '+' ? '+' : '−'} {b}</span>
          {done ? <PlaceChart n={r} highlight={place[0] as 'h' | 't' | 'o'} /> : <span className="lx-bignum-inline">?</span>}
        </div>
      )}
    />
  )
}

// ---------------------------------------------------------------------------
// Bar models
// ---------------------------------------------------------------------------

export type BarPart = LegacyPart & { tone?: 0 | 1 | 2 | 3 }
export type BarRow = { name?: string; parts: BarPart[] }

/** A bar model drawn as the books draw it: names inside, values on curly braces. */
export function BarModel({ rows, total, unit = '', braces }: { rows: BarRow[]; total?: LegacyTotal; unit?: string; braces?: ExtraBrace[] }) {
  return (
    <div className="lx-barmodel">
      <ModelSvg spec={fromLegacy(rows, total, unit, braces)} />
    </div>
  )
}

/** A word problem: read it, look at the model, then choose the working and the answer. */
export function BarProblem({ text, model, qs, scene = 'paper' }: { text: ReactNode; model: ReactNode; qs: AskQ[]; scene?: Scene }) {
  return <AskAbout tag="word problem" scene={scene} intro={text} qs={qs} visual={model} />
}

/** "Which working?" plus "what is the answer?" for a one-step word problem. */
export function oneStep(a: number, b: number, op: '+' | '-', sentence: (n: number) => string, unit = ''): AskQ[] {
  const r = op === '+' ? a + b : a - b
  const u = unit ? ` ${unit}` : ''
  const fmt = (n: number) => (unit === '$' ? `$${n}` : `${n}${u}`)
  return [
    { ask: 'Which working is correct?', options: shuffle([`${a} ${op === '+' ? '+' : '−'} ${b}`, `${a} ${op === '+' ? '−' : '+'} ${b}`]), answer: `${a} ${op === '+' ? '+' : '−'} ${b}` },
    { ask: sentence(-1).replace('-1', '?'), options: shuffle([fmt(r), fmt(op === '+' ? Math.abs(a - b) : a + b), fmt(r + 10)].filter((v, i, x) => x.indexOf(v) === i)), answer: fmt(r) },
  ]
}

// ---------------------------------------------------------------------------
// Length in metres (2A pp. 74–85)
// ---------------------------------------------------------------------------

export type Tall = { name: string; m: number; sprite?: SpriteName; colour?: string }

/** Heights or lengths against a metre scale. */
export function MetreChart({ items, qs, tall = true, unit = 'm', intro, max: max0 }: { items: Tall[]; qs: AskQ[]; tall?: boolean; unit?: string; intro?: string; max?: number }) {
  const max = max0 ?? Math.max(...items.map((i) => i.m)) + 1
  const per = tall ? 16 / max : 30 / max
  return (
    <AskAbout
      tag={tall ? 'how tall?' : 'how long?'}
      scene={tall ? 'park' : 'paper'}
      intro={intro}
      qs={qs}
      visual={
        <div className={`lx-mchart ${tall ? 'is-tall' : ''}`}>
          <div className="lx-mscale" style={tall ? { height: `${max * per}em` } : { width: `${max * per}em` }}>
            {[...Array(max + 1).keys()].map((v) => (
              <span key={v} style={tall ? { bottom: `${v * per}em` } : { left: `${v * per}em` }}>
                {v} {unit}
              </span>
            ))}
          </div>
          <div className="lx-mitems">
            {items.map((it) => (
              <div key={it.name} className="lx-mitem">
                <div className="lx-mbar" style={tall ? { height: `${it.m * per}em`, background: it.colour ?? '#9ecbff' } : { width: `${it.m * per}em`, background: it.colour ?? '#9ecbff' }}>
                  {it.sprite && <Sprite name={it.sprite} size={1.8} />}
                </div>
                <span className="lx-length-label">{it.name}</span>
              </div>
            ))}
          </div>
        </div>
      }
    />
  )
}

// ---------------------------------------------------------------------------
// Multiplication and division
// ---------------------------------------------------------------------------

/** A division story: share or group, see the groups, then the ÷ equation (2A pp. 92–98). */
export function DivStory({ total, by, mode, sprite, holder = 'group', things, intro }: { total: number; by: number; mode: 'share' | 'group'; sprite: SpriteName; holder?: string; things: string; intro: ReactNode }) {
  const groups = mode === 'share' ? by : total / by
  const each = mode === 'share' ? total / by : by
  const answer = total / by
  return (
    <AskAbout
      tag={mode === 'share' ? 'share equally' : 'group equally'}
      scene="class"
      intro={intro}
      qs={[
        { ask: 'Which division equation?', options: shuffle([`${total} ÷ ${by} = ${answer}`, `${total} − ${by} = ${total - by}`, `${by} ÷ ${total}`]), answer: `${total} ÷ ${by} = ${answer}` },
        { ask: mode === 'share' ? `How many ${things} in each ${holder}?` : `How many ${holder}s?`, options: near(answer), answer },
        { ask: 'Which multiplication matches?', options: shuffle([`${groups} × ${each} = ${total}`, `${groups} + ${each} = ${groups + each}`, `${total} × ${by}`]), answer: `${groups} × ${each} = ${total}` },
      ]}
      visual={(qi, done) => (
        <div className="lx-groups-wrap">
          <GroupsView groups={groups} each={each} sprite={sprite} holder={holder === 'group' ? 'group' : 'box'} size={each > 6 ? 1.3 : 1.7} />
          {(qi > 0 || done) && <div className="lx-eq">{total} ÷ {by} = {answer}</div>}
        </div>
      )}
    />
  )
}

/** Build a times table row by row (2A pp. 108–124, 2B pp. 18–28). */
export function TimesTable({ n, sprite, pal }: { n: number; sprite: SpriteName; pal?: Record<string, string> }) {
  const [k, setK] = useState(1)
  const [hide, setHide] = useState(false)
  const [hi, setHi] = useState<number | null>(null)
  return (
    <Act
      tag={`the table of ${n}`}
      more={
        <ActMore
          at={n}
          pages={() =>
            taskPages({
              task: <>Build the table of <b>{n}</b>.</>,
              lines: [`1 × ${n} = ${n} || one group of ${n}`, `2 × ${n} = ${n} + ${n} = ${2 * n} || each row is ${n} more than the row before`, `${[...Array(10).keys()].map((i) => (i + 1) * n).join(', ')} || count on in ${n}s`, `5 × ${n} = ${5 * n} || half of 10 × ${n} = ${10 * n}`, `10 × ${n} = ${10 * n} || ${n} tens`],
              check: [`${[...Array(10).keys()].map((i) => (i + 1) * n).join(', ')} || the step is always ${n}`, `${10 * n} ÷ ${n} = 10 || each answer ÷ ${n} gives the row number`],
            })
          }
        />
      }
      scene="sky"
      prompt={
        <>
          Count in {n}s and build the table of <b>{n}</b>. Tap a row to see “{n} more” and “{n} less”.
        </>
      }
      tools={
        <>
          <Btn onClick={() => setK(Math.max(1, k - 1))}>− row</Btn>
          <Btn tone="blue" disabled={k >= 10} onClick={() => (setK(k + 1), sfx.tap(k))}>
            + row
          </Btn>
          <Btn tone="pink" onClick={() => setHide(!hide)}>
            {hide ? 'show answers' : 'hide answers'}
          </Btn>
        </>
      }
    >
      <div className="lx-table-wrap">
        <div className="lx-table-groups">
          {[...Array(k)].map((_, g) => (
            <div key={g} className={`lx-table-group ${hi === g + 1 ? 'is-hi' : ''}`}>
              {[...Array(n)].map((_, i) => (
                <Sprite key={i} name={sprite} size={n > 5 ? 1.1 : 1.4} pal={pal} />
              ))}
            </div>
          ))}
        </div>
        <ol className="lx-table-rows">
          {[...Array(k)].map((_, r) => (
            <li key={r} className={hi === r + 1 ? 'is-hi' : hi !== null && Math.abs(hi - (r + 1)) === 1 ? 'is-near' : ''} onClick={(e) => (e.stopPropagation(), setHi(hi === r + 1 ? null : r + 1), sfx.blip())}>
              {r + 1} × {n} = <b>{hide && r === k - 1 ? '?' : (r + 1) * n}</b>
              {hi !== null && r + 1 === hi + 1 && <small> {n} more</small>}
              {hi !== null && r + 1 === hi - 1 && <small> {n} less</small>}
            </li>
          ))}
        </ol>
      </div>
    </Act>
  )
}

function tableQs(tables: number[], mode: 'mult' | 'div' | 'mixed', count: number): AskQ[] {
  return [...Array(count)].map((_, i) => {
    const n = tables[rand(0, tables.length - 1)]
    const k = rand(1, 10)
    const div = mode === 'div' || (mode === 'mixed' && i % 2 === 1)
    if (div) return { ask: `${n * k} ÷ ${n} = ?`, options: near(k, 1, 1), answer: k }
    return { ask: Math.random() < 0.5 ? `${k} × ${n} = ?` : `${n} × ${k} = ?`, options: near(n * k, n, n), answer: n * k }
  })
}

/** Quick-fire table facts. Press “new questions” for more. */
export function TableQuiz({ tables, mode = 'mixed', count = 6, sprite = 'gem' }: { tables: number[]; mode?: 'mult' | 'div' | 'mixed'; count?: number; sprite?: SpriteName }) {
  const [seed, setSeed] = useState(1)
  const [cur, setCur] = useState(() => tableQs(tables, mode, count))
  return (
    <AskAbout
      key={seed}
      tag={`tables of ${tables.join(', ')}`}
      scene="space"
      intro="Use the table you know."
      qs={cur}
      visual={<div className="lx-clock-wrap"><Sprite name={sprite} size={5} /></div>}
      tools={
        <Btn tone="pink" onClick={() => (setCur(tableQs(tables, mode, count)), setSeed(seed + 1))}>
          new questions
        </Btn>
      }
    />
  )
}

/** One picture, four equations: the multiplication and division family. */
export function TimesFamily({ groups, each, sprite, holder = 'box', things }: { groups: number; each: number; sprite: SpriteName; holder?: string; things: string }) {
  const t = groups * each
  return (
    <AskAbout
      tag="multiply and divide"
      scene="class"
      intro={`${groups} ${holder}s of ${each} ${things}.`}
      qs={[
        { ask: `${groups} × ${each} = ?`, options: near(t, each, 1), answer: t },
        { ask: `${each} × ${groups} = ?`, options: near(t, groups, 1), answer: t },
        { ask: `${t} ÷ ${each} = ?`, options: near(groups, 1, 1), answer: groups },
        { ask: `${t} ÷ ${groups} = ?`, options: near(each, 1, 1), answer: each },
      ]}
      visual={<GroupsView groups={groups} each={each} sprite={sprite} holder="box" size={each > 6 ? 1.2 : 1.6} />}
    />
  )
}

// ---------------------------------------------------------------------------
// Mass (2A pp. 128–151)
// ---------------------------------------------------------------------------

export type Weighed = { name: string; sprite: SpriteName; mass?: number; size?: number }

/** A balance: the heavier side goes down. */
export function BalanceView({ left, right, tilt }: { left: Weighed[]; right: Weighed[]; tilt: -1 | 0 | 1 }) {
  const deg = tilt * 9
  return (
    <div className="lx-balance">
      <div className="lx-beam" style={{ transform: `rotate(${deg}deg)` }}>
        {[left, right].map((side, i) => (
          <div key={i} className={`lx-pan lx-pan-${i}`} style={{ transform: `rotate(${-deg}deg)` }}>
            <div className="lx-pan-things">
              {side.map((w, k) =>
                w.sprite === ('weight' as SpriteName) ? (
                  <span key={k} className="lx-weight">{w.name}</span>
                ) : (
                  <Sprite key={k} name={w.sprite} size={w.size ?? 2.6} />
                ),
              )}
            </div>
            <div className="lx-pan-dish" />
          </div>
        ))}
      </div>
      <div className="lx-balance-post" />
    </div>
  )
}

/** Which is heavier? Read the balance (2A p. 130). */
export function BalanceAsk({ pairs, intro }: { pairs: { left: Weighed[]; right: Weighed[]; ask: string; options: string[]; answer: string; tilt: -1 | 0 | 1 }[]; intro?: string }) {
  return (
    <AskAbout
      tag="heavier or lighter?"
      scene="kitchen"
      intro={intro ?? 'The heavier side goes down.'}
      qs={pairs.map((p) => ({ ask: p.ask, options: p.options, answer: p.answer }))}
      visual={(qi) => {
        const p = pairs[Math.min(qi, pairs.length - 1)]
        return <BalanceView left={p.left} right={p.right} tilt={p.tilt} />
      }}
    />
  )
}

/** A dial weighing scale in kilograms or grams. */
export function Dial({ value, max, unit, sprite }: { value: number; max: number; unit: 'kg' | 'g'; sprite?: SpriteName }) {
  const big = unit === 'kg' ? 1 : 100
  const small = unit === 'kg' ? 1 : 10
  const ticks = max / small
  const angle = (v: number) => -135 + (v / max) * 270
  return (
    <div className="lx-dial-wrap">
      {sprite && <div className="lx-dial-top"><Sprite name={sprite} size={3.4} /></div>}
      <svg className="lx-dial" viewBox="-60 -60 120 120">
        <circle r="56" fill="#fff" stroke="#1d2238" strokeWidth="4" />
        {[...Array(ticks + 1).keys()].map((i) => {
          const v = i * small
          const isBig = v % big === 0
          const mid = unit === 'g' && v % 50 === 0 && !isBig
          return <line key={i} x1="0" y1={isBig ? -40 : mid ? -44 : -47} x2="0" y2="-52" stroke="#1d2238" strokeWidth={isBig ? 1.8 : 0.8} transform={`rotate(${angle(v)})`} />
        })}
        {[...Array(max / big + 1).keys()].map((i) => {
          const v = i * big
          const a = (angle(v) * Math.PI) / 180
          return (
            <text key={i} x={Math.sin(a) * 31} y={-Math.cos(a) * 31 + 3} textAnchor="middle" fontSize={unit === 'g' ? 7 : 8} fontWeight="700" fill="#1d2238">
              {v}
            </text>
          )
        })}
        <text y="22" textAnchor="middle" fontSize="9" fill="#5a6478">
          {unit}
        </text>
        <line x1="0" y1="6" x2="0" y2="-46" stroke="#e8423f" strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${angle(value)})`} />
        <circle r="4" fill="#1d2238" />
      </svg>
    </div>
  )
}

/** Read the weighing scale (2A pp. 131–140). */
export function ReadScale({ items, intro }: { items: { name: string; sprite: SpriteName; value: number; unit: 'kg' | 'g'; max: number }[]; intro?: string }) {
  return (
    <AskAbout
      tag="read the scale"
      scene="kitchen"
      intro={intro ?? 'Look where the pointer is.'}
      qs={items.map((it) => {
        const step = it.unit === 'kg' ? 1 : 10
        return { ask: `What is the mass of the ${it.name}?`, options: near(it.value, step, step).map((v) => `${v} ${it.unit}`), answer: `${it.value} ${it.unit}` }
      })}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <Dial value={it.value} max={it.max} unit={it.unit} sprite={it.sprite} />
      }}
    />
  )
}

// ---------------------------------------------------------------------------
// Time (2A pp. 152–165)
// ---------------------------------------------------------------------------

export const dur = (mins: number) => {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return h && m ? `${h} h ${m} min` : h ? `${h} h` : `${m} min`
}

/** How long? Two times, then the duration in h and min. */
export function HowLong({ items }: { items: { text: string; start: [number, number]; end: [number, number] }[] }) {
  return (
    <AskAbout
      tag="how long?"
      scene="class"
      intro="Count the hours first, then the minutes."
      qs={items.map((it) => {
        const mins = it.end[0] * 60 + it.end[1] - (it.start[0] * 60 + it.start[1])
        return { ask: it.text, options: shuffle([...new Set([dur(mins), dur(mins + 10), dur(Math.max(5, mins - 60) === mins ? mins + 60 : Math.max(5, mins - 60))])]), answer: dur(mins) }
      })}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        const f = (t: [number, number]) => `${((t[0] + 11) % 12) + 1}:${String(t[1]).padStart(2, '0')} ${t[0] < 12 ? 'am' : 'pm'}`
        return (
          <div className="lx-timeline">
            <span className="lx-say">starts {f(it.start)}</span>
            <span className="lx-bignum-inline">→</span>
            <span className="lx-say">ends {f(it.end)}</span>
          </div>
        )
      }}
    />
  )
}

// ---------------------------------------------------------------------------
// Fractions (2B pp. 50–66)
// ---------------------------------------------------------------------------

/** A whole cut into equal parts, some shaded. Tap parts when `onTap` is given. */
export function FracShape({ n, shaded, kind = 'circle', colour = '#ff9a2e', size = 8, on, onTap }: { n: number; shaded?: number; kind?: 'circle' | 'rect' | 'bar'; colour?: string; size?: number; on?: boolean[]; onTap?: (i: number) => void }) {
  const isOn = (i: number) => (on ? on[i] : i < (shaded ?? 0))
  if (kind === 'circle') {
    return (
      <svg viewBox="-52 -52 104 104" style={{ width: `${size}em`, height: `${size}em` }} className="lx-fracsvg">
        {[...Array(n)].map((_, i) => {
          if (n === 1) return <circle key={i} r="50" fill={isOn(i) ? colour : '#fff'} stroke="#1d2238" strokeWidth="2.5" onClick={onTap ? (e) => (e.stopPropagation(), onTap(i)) : undefined} />
          const a0 = (i / n) * Math.PI * 2 - Math.PI / 2
          const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2
          const d = `M0,0 L${Math.cos(a0) * 50},${Math.sin(a0) * 50} A50,50 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${Math.cos(a1) * 50},${Math.sin(a1) * 50} Z`
          return <path key={i} d={d} fill={isOn(i) ? colour : '#fff'} stroke="#1d2238" strokeWidth="2.5" onClick={onTap ? (e) => (e.stopPropagation(), onTap(i)) : undefined} style={onTap ? { cursor: 'pointer' } : undefined} />
        })}
      </svg>
    )
  }
  const w = kind === 'bar' ? 120 : 100
  const h = kind === 'bar' ? 24 : 70
  return (
    <svg viewBox={`-2 -2 ${w + 4} ${h + 4}`} style={{ width: `${size * (kind === 'bar' ? 1.6 : 1.2)}em`, height: `${size * (kind === 'bar' ? 0.34 : 0.84)}em` }} className="lx-fracsvg">
      {[...Array(n)].map((_, i) => (
        <rect key={i} x={(i * w) / n} y="0" width={w / n} height={h} fill={isOn(i) ? colour : '#fff'} stroke="#1d2238" strokeWidth="2" onClick={onTap ? (e) => (e.stopPropagation(), onTap(i)) : undefined} style={onTap ? { cursor: 'pointer' } : undefined} />
      ))}
    </svg>
  )
}

/** Tap the parts to shade a fraction (2B pp. 52–56). */
export function ShadeIt({ n, k, kind = 'circle', what }: { n: number; k: number; kind?: 'circle' | 'rect' | 'bar'; what: string }) {
  const [on, setOn] = useState<boolean[]>(() => Array(n).fill(false))
  const chk = useCheck()
  const count = on.filter(Boolean).length
  return (
    <Act
      tag="shade a fraction"
      more={<ActMore at={n * 31 + k} pages={() => taskPages({ task: <>The {what} is cut into {n} equal parts. Shade {k}/{n} of it.</>, lines: [`${k}/${n} || the denominator ${n}: equal parts in all; the numerator ${k}: parts to shade`, `Shade ${k} part${k === 1 ? '' : 's'} || any ${k} of the ${n}`, `${n - k} part${n - k === 1 ? '' : 's'} not shaded || ${n - k}/${n} is left`], answer: `${k} of ${n} parts`, check: [`${k}/${n} + ${n - k}/${n} = 1 || shaded and unshaded make the whole`] })} />}
      scene="paper"
      prompt={
        <>
          The {what} is cut into {n} equal parts. Shade <b><Frac n={k} d={n} /></b> of it.
        </>
      }
      status={<Feedback state={chk.v} right={`Yes! ${k} out of ${n} equal parts.`} wrong={`Shade ${k} parts, no more and no less.`} />}
      tools={
        <>
          <Btn tone="go" onClick={() => chk.check(count === k)}>
            check
          </Btn>
          <Btn tone="warn" onClick={() => (setOn(Array(n).fill(false)), chk.reset())}>
            clear
          </Btn>
        </>
      }
    >
      <div className="lx-clock-wrap">
        <FracShape n={n} kind={kind} on={on} size={13} onTap={(i) => (setOn(on.map((v, j) => (j === i ? !v : v))), chk.reset(), sfx.tap(i))} />
        <span className="lx-say">
          shaded: <b>{count}</b> of {n} <Frac n={count} d={n} />
        </span>
      </div>
    </Act>
  )
}

/** Fraction questions about pictures. */
export function FracAsk({ items, intro }: { items: { n: number; shaded: number; kind?: 'circle' | 'rect' | 'bar'; ask?: string; colour?: string; other?: { n: number; shaded: number } }[]; intro?: string }) {
  return (
    <AskAbout
      tag="fractions"
      scene="paper"
      intro={intro}
      qs={items.map((it) => {
        const right = `${it.shaded}/${it.n}`
        return { ask: it.ask ?? 'What fraction is shaded?', options: shuffle([...new Set([right, `${it.n - it.shaded || 1}/${it.n}`, `${it.shaded}/${it.n + 1}`])]), answer: right }
      })}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-cmp3">
            <FracShape n={it.n} shaded={it.shaded} kind={it.kind} colour={it.colour} size={11} />
            {it.other && <FracShape n={it.other.n} shaded={it.other.shaded} kind={it.kind} colour="#3d7be0" size={11} />}
          </div>
        )
      }}
    />
  )
}

/** Compare fractions with bars. */
export function FracCompare({ items }: { items: { a: [number, number]; b: [number, number] }[] }) {
  return (
    <AskAbout
      tag="compare fractions"
      scene="paper"
      intro="The wholes are the same size."
      qs={items.map(({ a, b }) => {
        const va = a[0] / a[1]
        const vb = b[0] / b[1]
        return { ask: `${a[0]}/${a[1]}  ?  ${b[0]}/${b[1]}`, options: ['>', '<', '='], answer: va > vb ? '>' : va < vb ? '<' : '=' }
      })}
      visual={(qi) => {
        const { a, b } = items[Math.min(qi, items.length - 1)]
        return (
          <div className="lx-fracbars">
            <div><FracShape n={a[1]} shaded={a[0]} kind="bar" size={14} /><Frac n={a[0]} d={a[1]} /></div>
            <div><FracShape n={b[1]} shaded={b[0]} kind="bar" colour="#3d7be0" size={14} /><Frac n={b[0]} d={b[1]} /></div>
          </div>
        )
      }}
    />
  )
}

// ---------------------------------------------------------------------------
// Volume (2B pp. 68–87)
// ---------------------------------------------------------------------------

export type Vessel = { name: string; shape: 'flask' | 'tank' | 'vase' | 'teapot' | 'barrel'; fill: number; colour?: string }

/** A container drawn with its liquid level (fill from 0 to 1). */
export function Container({ v, size = 7 }: { v: Vessel; size?: number }) {
  const c = v.colour ?? '#5ec8ff'
  const shapes: Record<Vessel['shape'], string> = {
    flask: 'M38,4 L62,4 L62,30 L88,92 Q90,98 84,98 L16,98 Q10,98 12,92 L38,30 Z',
    tank: 'M6,14 L94,14 L94,98 L6,98 Z',
    vase: 'M34,4 L66,4 L62,18 Q92,40 82,80 Q76,98 50,98 Q24,98 18,80 Q8,40 38,18 Z',
    teapot: 'M24,30 Q24,22 50,22 Q76,22 76,30 L84,86 Q84,98 50,98 Q16,98 16,86 Z',
    barrel: 'M18,6 Q50,0 82,6 Q92,52 82,96 Q50,102 18,96 Q8,52 18,6 Z',
  }
  const id = `clip-${v.name.replace(/\W/g, '')}-${v.shape}`
  return (
    <div className="lx-vessel">
      <svg viewBox="0 0 100 100" style={{ width: `${size}em`, height: `${size}em` }}>
        <defs>
          <clipPath id={id}>
            <path d={shapes[v.shape]} />
          </clipPath>
        </defs>
        <path d={shapes[v.shape]} fill="#f4f9ff" />
        <rect x="0" y={100 - v.fill * 96} width="100" height={v.fill * 96 + 4} fill={c} clipPath={`url(#${id})`} />
        <path d={shapes[v.shape]} fill="none" stroke="#1d2238" strokeWidth="3" />
      </svg>
      <span className="lx-length-label">{v.name}</span>
    </div>
  )
}

/** Mugs filled from a container: count them to compare. */
export function MugRow({ n, colour = '#5ec8ff' }: { n: number; colour?: string }) {
  return (
    <div className="lx-mugs">
      {[...Array(n)].map((_, i) => (
        <svg key={i} viewBox="0 0 40 40" className="lx-mug">
          <rect x="6" y="8" width="22" height="28" rx="3" fill={colour} stroke="#1d2238" strokeWidth="2.5" />
          <path d="M28,14 q10,0 10,8 q0,8 -10,8" fill="none" stroke="#1d2238" strokeWidth="2.5" />
        </svg>
      ))}
    </div>
  )
}

/** A measuring jug marked in litres. */
export function MeasureJug({ litres, max = 5, colour = '#5ec8ff', label }: { litres: number; max?: number; colour?: string; label?: string }) {
  const h = 84
  return (
    <div className="lx-vessel">
      <svg viewBox="0 0 90 100" style={{ width: '7em', height: '8em' }}>
        <rect x="12" y={98 - (litres / max) * h} width="52" height={(litres / max) * h} fill={colour} />
        <path d="M12,10 L64,10 L64,98 L12,98 Z" fill="none" stroke="#1d2238" strokeWidth="3" />
        <path d="M64,24 q18,0 18,20 q0,20 -18,20" fill="none" stroke="#1d2238" strokeWidth="3" />
        {[...Array(max).keys()].map((i) => (
          <g key={i}>
            <line x1="12" y1={98 - ((i + 1) / max) * h} x2="28" y2={98 - ((i + 1) / max) * h} stroke="#1d2238" strokeWidth="2" />
            <text x="31" y={101 - ((i + 1) / max) * h} fontSize="8" fontWeight="700" fill="#1d2238">
              {i + 1} ℓ
            </text>
          </g>
        ))}
      </svg>
      {label && <span className="lx-length-label">{label}</span>}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Picture graphs with a scale, and tally charts (2B pp. 88–100)
// ---------------------------------------------------------------------------

/** A picture graph where each picture stands for `per` things; half a picture for half. */
export function ScaledGraph({ title, icon, per, rows, unit }: { title: string; icon: SpriteName; per: number; rows: { label: string; n: number; icon?: SpriteName }[]; unit: string }) {
  const mixed = rows.some((r) => r.icon && r.icon !== icon)
  return (
    <div className="lx-graph">
      <div className="lx-graph-title">{title}</div>
      {rows.map((r) => {
        const full = Math.floor(r.n / per)
        const half = r.n % per === per / 2
        return (
          <div key={r.label} className="lx-graph-hrow">
            <span className="lx-graph-label">{r.label}</span>
            <span className="lx-graph-icons">
              {[...Array(full)].map((_, k) => (
                <Sprite key={k} name={r.icon ?? icon} size={1.7} />
              ))}
              {half && (
                <span className="lx-half-icon">
                  <Sprite name={r.icon ?? icon} size={1.7} />
                </span>
              )}
            </span>
          </div>
        )
      })}
      <div className="lx-graph-scale">
        {mixed ? <>Each picture stands for {per} {unit}.</> : <>Each <Sprite name={icon} size={1.1} /> stands for {per} {unit}.</>}
      </div>
    </div>
  )
}

/** Tally marks: bundles of five. */
export function Tally({ n }: { n: number }) {
  return (
    <span className="lx-tally-marks">
      {[...Array(Math.ceil(n / 5))].map((_, g) => {
        const k = Math.min(5, n - g * 5)
        return (
          <svg key={g} viewBox="0 0 34 30" className="lx-tally-g">
            {[...Array(Math.min(4, k))].map((_, i) => (
              <line key={i} x1={5 + i * 7} y1="3" x2={5 + i * 7} y2="27" stroke="#1d2238" strokeWidth="2.6" strokeLinecap="round" />
            ))}
            {k === 5 && <line x1="1" y1="22" x2="31" y2="8" stroke="#e8423f" strokeWidth="2.6" strokeLinecap="round" />}
          </svg>
        )
      })}
    </span>
  )
}

export function TallyChart({ title, rows }: { title: string; rows: { label: string; n: number; sprite?: SpriteName }[] }) {
  return (
    <div className="lx-graph">
      <div className="lx-graph-title">{title}</div>
      {rows.map((r) => (
        <div key={r.label} className="lx-graph-hrow">
          <span className="lx-graph-label">
            {r.sprite && <Sprite name={r.sprite} size={1.5} />}
            {r.label}
          </span>
          <span className="lx-graph-icons">
            <Tally n={r.n} />
          </span>
          <b>{r.n}</b>
        </div>
      ))}
    </div>
  )
}

/** Tap each thing you see to tally it, then answer (2B pp. 96–97). `noun` names what is counted: a specific word when every picture is one, else 'item'. */
export function TallyCount({ seen, kinds, noun = 'item' }: { seen: SpriteName[]; kinds: { sprite: SpriteName; label: string }[]; noun?: string }) {
  const { report } = useSlide()
  const [done, setDone] = useState<boolean[]>(() => seen.map(() => false))
  const counts = kinds.map((k) => seen.filter((s, i) => s === k.sprite && done[i]).length)
  const finished = done.every(Boolean)
  return (
    <Act more={<ActMore at={seen.length} pages={() => { const all = kinds.map((k) => seen.filter((s) => s === k.sprite).length); const top = all.indexOf(Math.max(...all)); return taskPages({ task: <>Make a tally of each {noun}. Which did we see the most?</>, lines: [`One tap, one stroke || cross every 5th stroke over the first 4`, ...kinds.map((k, i) => `${k.label}: ${all[i]} || ${Math.floor(all[i] / 5) ? `${Math.floor(all[i] / 5)} bundle${Math.floor(all[i] / 5) > 1 ? 's' : ''} of 5 and ${all[i] % 5}` : `${all[i]} single strokes`}`), `The most: *${kinds[top].label}* || ${all[top]} is the biggest count`], answer: kinds[top].label, check: [`${all.join(' + ')} = ${seen.length} || every ${noun} counted once`] }) }} />}
      tag="tally chart"
      scene="park"
      prompt={finished ? <>All counted! Which {noun} did we see the most?</> : <>Tap each {noun} once. Each tap makes a tally mark.</>}
      status={finished ? <span className="lx-say">The most: <b>{kinds[counts.indexOf(Math.max(...counts))].label}</b></span> : <span className="lx-dim">{done.filter(Boolean).length} of {seen.length} counted</span>}
      tools={<Btn tone="warn" onClick={() => setDone(seen.map(() => false))}>start again</Btn>}
    >
      <div className="lx-col-wrap">
        <div className="lx-seen">
          {seen.map((s, i) => (
            <button
              type="button"
              key={i}
              className={`lx-seen-one ${done[i] ? 'is-done' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                if (done[i]) return
                const next = done.map((v, j) => (j === i ? true : v))
                setDone(next)
                sfx.tap(i % 8)
                if (next.every(Boolean)) (sfx.win(), report(1))
              }}
            >
              <Sprite name={s} size={2.4} />
            </button>
          ))}
        </div>
        <TallyChart title="What we saw" rows={kinds.map((k, i) => ({ label: k.label, n: counts[i], sprite: k.sprite }))} />
        {finished && <Confetti />}
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Patterns and 3-D shapes (2B pp. 102–122)
// ---------------------------------------------------------------------------

export type PItem = { kind: ShapeKind; colour: string; size?: number; rot?: number }

/** What comes next in the pattern? Choose from the shapes. */
export function PatternNext({ items }: { items: { seq: PItem[]; choices: PItem[]; answer: number; rule: string }[] }) {
  const { report, student } = useSlide()
  const [pick, setPick] = useState<number | null>(null)
  const [first, setFirst] = useState<boolean[]>([])
  const [qi, setQi] = useSteps(items.length + 1, { fromEnd: false, reach: student ? first.length : undefined, onMove: () => setPick(null) })
  const done = qi >= items.length
  const it = items[Math.min(qi, items.length - 1)]
  const draw = (p: PItem, k: number) => <ShapeSvg key={k} kind={p.kind} colour={p.colour} size={p.size ?? 3.4} rot={p.rot ?? 0} />
  function choose(i: number) {
    if (done || pick === it.answer) return
    setPick(i)
    if (first.length === qi) setFirst([...first, i === it.answer])
    if (i === it.answer) {
      sfx.yes()
      setTimeout(() => {
        setPick(null)
        setQi(qi + 1)
        if (qi + 1 >= items.length) (sfx.win(), report([...first, true].slice(0, items.length).filter(Boolean).length / items.length))
      }, 900)
    } else sfx.no()
  }
  return (
    <Act
      tag="patterns"
      scene="paper"
      prompt={done ? <>All done! Make your own pattern.</> : <>What comes next? <b>Look for the group that repeats.</b></>}
      more={
        done ? undefined : (
          <ActMore
            at={qi}
            pages={() =>
              actPages({
                visual: <div className="lx-pattern">{it.seq.map(draw)}<span className="lx-pattern-q">?</span></div>,
                qs: [{ ask: 'What comes next? Look for the group that repeats.', options: it.choices.map((c, i) => draw(c, i)), answer: it.answer, how: [`Find the group that repeats || ${it.rule}`, `After the last shape, the group starts again || so the next shape is the one that comes next in the group`] }],
                i: 0,
              })
            }
          />
        )
      }
      status={
        <div className="lx-quiz-dots">
          {items.map((_, k) => (
            <span key={k} className={k < first.length ? (first[k] ? 'is-right' : 'is-wrong') : k === qi ? 'is-now' : ''} />
          ))}
        </div>
      }
    >
      {done ? (
        <Confetti />
      ) : (
        <div className="lx-pattern-wrap">
          <div className="lx-pattern">
            {it.seq.map(draw)}
            <span className="lx-pattern-q">{pick === it.answer ? draw(it.choices[it.answer], 99) : '?'}</span>
          </div>
          {pick === it.answer && <span className="lx-say">{it.rule}</span>}
          <div className="lx-pattern-choices">
            {it.choices.map((c, i) => (
              <button type="button" key={i} className={`lx-option ${pick === i ? (i === it.answer ? 'is-right' : 'is-wrong') : ''}`} onClick={(e) => (e.stopPropagation(), choose(i))}>
                {draw(c, i)}
              </button>
            ))}
          </div>
        </div>
      )}
    </Act>
  )
}

export type SolidKind = 'cube' | 'cuboid' | 'cone' | 'cylinder' | 'sphere'

export const SOLID_FACTS: Record<SolidKind, { flat: number; curved: number; vertices: number; edges: number }> = {
  cube: { flat: 6, curved: 0, vertices: 8, edges: 12 },
  cuboid: { flat: 6, curved: 0, vertices: 8, edges: 12 },
  cone: { flat: 1, curved: 1, vertices: 1, edges: 0 },
  cylinder: { flat: 2, curved: 1, vertices: 0, edges: 0 },
  sphere: { flat: 0, curved: 1, vertices: 0, edges: 0 },
}

/** A 3-D shape drawn as a picture. */
export function Solid({ kind, colour = '#5ec8ff', size = 6 }: { kind: SolidKind; colour?: string; size?: number }) {
  const dark = 'rgb(0 0 0 / 0.18)'
  const s = { width: `${size}em`, height: `${size}em` }
  if (kind === 'sphere')
    return (
      <svg viewBox="0 0 100 100" style={s}>
        <circle cx="50" cy="50" r="42" fill={colour} stroke="#1d2238" strokeWidth="3" />
        <ellipse cx="50" cy="50" rx="42" ry="12" fill="none" stroke="#1d2238" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="36" cy="34" r="8" fill="#fff" opacity="0.6" />
      </svg>
    )
  if (kind === 'cylinder')
    return (
      <svg viewBox="0 0 100 100" style={s}>
        <path d="M18,22 L18,80 A32,12 0 0 0 82,80 L82,22" fill={colour} stroke="#1d2238" strokeWidth="3" />
        <ellipse cx="50" cy="22" rx="32" ry="12" fill={colour} stroke="#1d2238" strokeWidth="3" />
        <ellipse cx="50" cy="22" rx="32" ry="12" fill="#fff" opacity="0.35" />
      </svg>
    )
  if (kind === 'cone')
    return (
      <svg viewBox="0 0 100 100" style={s}>
        <path d="M50,6 L82,80 A32,12 0 0 1 18,80 Z" fill={colour} stroke="#1d2238" strokeWidth="3" strokeLinejoin="round" />
        <path d="M18,80 A32,12 0 0 1 82,80" fill="none" stroke="#1d2238" strokeWidth="1.2" strokeDasharray="4 3" />
      </svg>
    )
  const w = kind === 'cube' ? 52 : 70
  const h = kind === 'cube' ? 52 : 40
  const d = 18
  const x0 = 50 - (w + d) / 2
  const y0 = 50 - (h - d) / 2
  return (
    <svg viewBox="0 0 100 100" style={s}>
      <path d={`M${x0},${y0} L${x0 + d},${y0 - d} L${x0 + w + d},${y0 - d} L${x0 + w},${y0} Z`} fill={colour} stroke="#1d2238" strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${x0},${y0} L${x0 + d},${y0 - d} L${x0 + w + d},${y0 - d} L${x0 + w},${y0} Z`} fill="#fff" opacity="0.35" />
      <rect x={x0} y={y0} width={w} height={h} fill={colour} stroke="#1d2238" strokeWidth="3" />
      <path d={`M${x0 + w},${y0} L${x0 + w + d},${y0 - d} L${x0 + w + d},${y0 + h - d} L${x0 + w},${y0 + h} Z`} fill={colour} stroke="#1d2238" strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${x0 + w},${y0} L${x0 + w + d},${y0 - d} L${x0 + w + d},${y0 + h - d} L${x0 + w},${y0 + h} Z`} fill={dark} />
    </svg>
  )
}

/** Name the shape, or count its faces, edges and vertices (2B pp. 111–116). */
export function SolidAsk({ items, intro }: { items: { kind: SolidKind; colour?: string; ask: 'name' | 'flat' | 'curved' | 'vertices' | 'edges'; object?: SpriteName }[]; intro?: string }) {
  const NAMES: SolidKind[] = ['cube', 'cuboid', 'cone', 'cylinder', 'sphere']
  return (
    <AskAbout
      tag="3-D shapes"
      scene="paper"
      intro={intro}
      qs={items.map((it) => {
        if (it.ask === 'name') return { ask: it.object ? 'This thing is shaped like a …' : 'What is this shape called?', options: shuffle(NAMES.filter((n) => n !== it.kind)).slice(0, 2).concat(it.kind).sort(), answer: it.kind }
        const v = SOLID_FACTS[it.kind][it.ask]
        const label = { flat: 'flat faces', curved: 'curved faces', vertices: 'vertices', edges: 'edges' }[it.ask]
        return { ask: `How many ${label} does a ${it.kind} have?`, options: near(v, it.ask === 'edges' ? 4 : 1), answer: v }
      })}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <div className="lx-clock-wrap">{it.object ? <Sprite name={it.object} size={7} /> : <Solid kind={it.kind} colour={it.colour} size={10} />}</div>
      }}
    />
  )
}
