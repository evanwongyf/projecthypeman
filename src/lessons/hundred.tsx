import { useMemo, useState } from 'react'
import './ch789.css'
import { Sprite, type SpriteName } from './pixel'
import { Act, Btn, Bubble, Confetti, Draggable, Feedback, Zone, shuffle, useCheck, useFlash, useSlide, useSteps } from './kit'
import { sfx } from './sfx'
import { ActMore } from './act-more'
import { taskPages } from './teach-scaffold'
import { seqWork } from './act-work'
import { Rods } from './twenty'

const TENS_WORDS = ['zero', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'one hundred']
const ONES_WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']

export function numberWord(n: number) {
  if (n === 100) return 'one hundred'
  if (n < 10) return ONES_WORDS[n] || 'zero'
  if (n < 20) return TEENS[n - 10]
  const t = TENS_WORDS[Math.floor(n / 10)]
  const o = n % 10
  return o ? `${t[0].toUpperCase()}${t.slice(1)}-${ONES_WORDS[o]}` : t
}

/** Pick a number by its tens and ones. */
export function TensOnesPad({ value, onChange, maxTens = 9 }: { value: number | null; onChange: (n: number) => void; maxTens?: number }) {
  const tens = value === null ? null : Math.floor(value / 10)
  const ones = value === null ? null : value % 10
  const set = (t: number | null, o: number | null) => onChange((t ?? 0) * 10 + (o ?? 0))
  return (
    <div className="lx-topad">
      <div className="lx-topad-row">
        <span className="lx-topad-head">tens</span>
        {[...Array(maxTens + 1).keys()].map((t) => (
          <button type="button" key={t} className={`lx-pad-key ${tens === t ? 'is-on' : ''}`} onClick={(e) => (e.stopPropagation(), set(t, ones), sfx.tap(t))}>
            {t}
          </button>
        ))}
      </div>
      <div className="lx-topad-row">
        <span className="lx-topad-head">ones</span>
        {[...Array(10).keys()].map((o) => (
          <button type="button" key={o} className={`lx-pad-key ${ones === o ? 'is-on' : ''}`} onClick={(e) => (e.stopPropagation(), set(tens, o), sfx.tap(o))}>
            {o}
          </button>
        ))}
      </div>
      <span className="lx-say">
        <b>{tens ?? '?'}</b> tens <b>{ones ?? '?'}</b> ones = <b>{value ?? '?'}</b>
      </span>
    </div>
  )
}

/** Counting in tens to 100 (TB pp. 122–123). Press → for 10 more. */
export function TensGallery() {
  const [at, goTo] = useSteps(10, { onMove: (j) => sfx.tap(j + 1) })
  const t = at + 1
  return (
    <Act more={<ActMore at={t} pages={() => taskPages({ task: <>Count in tens to {t * 10}.</>, lines: [`Each stick is 10 || one ten`, `${[...Array(t).keys()].map((i) => (i + 1) * 10).join(', ')} || say 10 more each time`, `${t} tens = *${t * 10}* || ${t} × 10`], answer: String(t * 10), check: [`${t * 10}: tens digit ${t}, ones digit 0 || ${t} tens and no ones`] })} />}
      tag="count in tens"
      scene="sky"
      prompt={<>Let’s count in tens! Press → for 10 more.</>}
      tools={
        <div className="lx-strip">
          {[...Array(10)].map((_, k) => (
            <button type="button" key={k} className={`lx-strip-cell ${k + 1 === t ? 'is-on' : ''}`} style={{ width: '3.4em' }} onClick={(e) => (e.stopPropagation(), goTo(k))}>
              {(k + 1) * 10}
            </button>
          ))}
        </div>
      }
    >
      <div className="lx-gallery" key={t}>
        <Rods n={t * 10} />
        <div className="lx-gallery-row">
          <div className="lx-bignum">
            <span>{t * 10}</span>
            <em>{TENS_WORDS[t]}</em>
          </div>
          <div className="lx-place">
            {t === 10 && (
              <span>
                <i>Hundreds</i>
                <b>1</b>
              </span>
            )}
            <span>
              <i>Tens</i>
              <b>{t === 10 ? 0 : t}</b>
            </span>
            <span>
              <i>Ones</i>
              <b>0</b>
            </span>
          </div>
        </div>
      </div>
    </Act>
  )
}

/** Make tens and count on (TB pp. 124–127): boxes or rods of 10, then the ones. */
export function CountTens({ sprite, n, pack, rods = false, random = false }: { sprite?: SpriteName; n?: number; pack?: string; rods?: boolean; random?: boolean }) {
  const { student, report } = useSlide()
  const POOL: { sprite: SpriteName; pack: string }[] = [
    { sprite: 'lemon', pack: '10 lemons' },
    { sprite: 'plum', pack: '10 plums' },
    { sprite: 'acorn', pack: '10 acorns' },
    { sprite: 'marble', pack: '10 marbles' },
    { sprite: 'dumpling', pack: '10 dumplings' },
  ]
  const fresh = () => {
    const p = POOL[Math.floor(Math.random() * POOL.length)]
    return { sprite: p.sprite, pack: p.pack, n: 21 + Math.floor(Math.random() * 78), rods: Math.random() < 0.3 }
  }
  const [q, setQ] = useState(() => (sprite && n && !random ? { sprite, pack: pack ?? '', n, rods } : fresh()))
  const [counted, setCounted] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const tens = Math.floor(q.n / 10)
  const ones = q.n % 10
  const say = [...Array(counted)].map((_, k) => (k < tens ? (k + 1) * 10 : tens * 10 + (k - tens + 1)))

  function tapNext() {
    if (counted >= tens + ones) return
    setCounted(counted + 1)
    sfx.tap(counted)
  }

  return (
    <Act
      tag="tens and ones"
      more={<ActMore at={q.n} pages={() => taskPages({ task: <>How many are there? Make tens and count on.</>, lines: [`${tens} tens || make groups of 10`, `${[...Array(tens).keys()].map((i) => (i + 1) * 10).join(', ')} || count the tens in tens`, ...(ones ? [`${[...Array(ones).keys()].map((i) => tens * 10 + i + 1).join(', ')} || then count on the ${ones} ones`] : []), `${tens * 10} + ${ones} = *${q.n}* || ${tens} tens ${ones} ones`], answer: String(q.n), check: [`${q.n}: tens digit ${tens}, ones digit ${ones} || the digits match the groups`] })} />}
      scene="market"
      prompt={<>How many are there? Make tens and <b>count on</b>. Tap each ten, then each one.</>}
      status={
        student ? (
          <Feedback state={chk.v} right={`Yes! ${tens} tens ${ones} ones: ${q.n}.`} wrong="Count the tens first, then the ones." />
        ) : counted >= tens + ones ? (
          <span className="lx-say">
            {tens} tens {ones} ones. {tens * 10} and {ones} make <b>{q.n}</b>. {numberWord(q.n)}
          </span>
        ) : (
          <span className="lx-say">{say.length ? say.join(', ') : 'tap the first ten'}</span>
        )
      }
      tools={
        <>
          {!student && <Btn onClick={() => setCounted(tens + ones)}>count all</Btn>}
          <Btn tone="warn" onClick={() => (setCounted(0), setAns(null), chk.reset())}>
            reset
          </Btn>
          {random && (
            <Btn tone="pink" onClick={() => (setQ(fresh()), setCounted(0), setAns(null), chk.reset())}>
              new
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-tens">
        <div className="lx-tens-groups" onClick={(e) => (e.stopPropagation(), tapNext())}>
          {q.rods ? (
            <div className="lx-tens-rods">
              {[...Array(tens)].map((_, k) => (
                <div key={k} className={`lx-rod ${k < counted ? 'is-counted' : ''}`} style={{ background: '#ff9a2e' }}>
                  {[...Array(10)].map((_, j) => (
                    <i key={j} />
                  ))}
                </div>
              ))}
              <div className="lx-ones">
                {[...Array(ones)].map((_, j) => (
                  <i key={j} style={{ background: j < counted - tens ? '#4fc35a' : '#3d7be0' }} />
                ))}
              </div>
            </div>
          ) : (
            <>
              {[...Array(tens)].map((_, k) => (
                <div key={k} className={`lx-pack lx-pack-sm ${k < counted ? 'is-counted' : ''}`}>
                  {q.pack}
                  {k < counted && <span className="lx-badge">{(k + 1) * 10}</span>}
                </div>
              ))}
              <div className="lx-tens-ones">
                {[...Array(ones)].map((_, j) => (
                  <span key={j} className="lx-set-thing">
                    <Sprite name={q.sprite} size={2.4} />
                    {j < counted - tens && <span className="lx-badge">{tens * 10 + j + 1}</span>}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
        {student && (
          <div className="lx-answer-col">
            <TensOnesPad value={ans} onChange={(v) => (setAns(v), chk.reset())} />
            <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === q.n) && report(1)}>
              check
            </Btn>
          </div>
        )}
      </div>
    </Act>
  )
}

/** The hundred chart (TB pp. 128–130): hop 1 or 10 more and less; count in 2s and 10s. */
export function HundredChart() {
  const [pos, setPos] = useState(23)
  const [mark, setMark] = useState<'none' | 'tens' | 'twos' | 'fives'>('none')
  const [hidden, setHidden] = useState<Set<number>>(new Set())
  const [hideMode, setHideMode] = useState(false)
  const [said, setSaid] = useState('Tap a number, then hop 1 more, 1 less, 10 more or 10 less.')

  function hop(d: number) {
    const to = pos + d
    if (to < 1 || to > 100) {
      sfx.no()
      return
    }
    setPos(to)
    sfx.tap(Math.abs(d))
    const word = Math.abs(d) === 1 ? '1' : '10'
    setSaid(d > 0 ? `${word} more than ${pos} is ${to}.` : `${word} less than ${pos} is ${to}.`)
  }

  const marked = (n: number) => (mark === 'tens' ? n % 10 === 0 : mark === 'twos' ? n % 2 === 0 : mark === 'fives' ? n % 5 === 0 : false)

  return (
    <Act more={<ActMore at={pos} pages={() => taskPages({ task: <>We are on <b>{pos}</b>. Find 1 more, 1 less, 10 more and 10 less.</>, lines: [`${pos} = ${Math.floor(pos / 10)} tens ${pos % 10} ones || find it on the chart`, pos < 100 ? `1 more: one step right → *${pos + 1}* || the ones go up by 1` : `1 more than 100 is 101 || past the end of the chart`, pos > 1 ? `1 less: one step left → *${pos - 1}* || the ones go down by 1` : `1 less than 1 is 0 || before the chart starts`, pos <= 90 ? `10 more: one row down → *${pos + 10}* || the tens go up by 1, the ones stay ${pos % 10}` : `10 more: ${pos + 10} || past the bottom row`, pos > 10 ? `10 less: one row up → *${pos - 10}* || the tens go down by 1, the ones stay ${pos % 10}` : `10 less than ${pos} is below 1 || no row above`], check: [`Same column, same ones digit || ${pos % 10}`] })} />}
      tag="hundred chart"
      scene="sky"
      prompt={<>The hundred chart. Count in ones, or in tens: 10, 20, 30…</>}
      status={<Bubble who="pip">{said}</Bubble>}
      tools={
        <>
          <Btn tone="blue" onClick={() => hop(-10)}>
            10 less
          </Btn>
          <Btn tone="blue" onClick={() => hop(-1)}>
            1 less
          </Btn>
          <Btn tone="blue" onClick={() => hop(1)}>
            1 more
          </Btn>
          <Btn tone="blue" onClick={() => hop(10)}>
            10 more
          </Btn>
          {(['tens', 'twos', 'fives'] as const).map((m) => (
            <Btn key={m} tone={mark === m ? 'pink' : 'plain'} onClick={() => setMark(mark === m ? 'none' : m)}>
              {m === 'tens' ? 'in 10s' : m === 'twos' ? 'in 2s' : 'in 5s'}
            </Btn>
          ))}
          <Btn tone={hideMode ? 'pink' : 'plain'} onClick={() => setHideMode(!hideMode)}>
            {hideMode ? 'done' : 'hide'}
          </Btn>
        </>
      }
    >
      <div className="lx-hundred">
        {[...Array(100)].map((_, k) => {
          const n = k + 1
          return (
            <button
              type="button"
              key={n}
              className={`lx-hundred-cell ${marked(n) ? 'is-marked' : ''} ${pos === n ? 'is-on' : ''} ${hidden.has(n) ? 'is-hidden' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                if (hideMode) {
                  const h = new Set(hidden)
                  if (h.has(n)) h.delete(n)
                  else h.add(n)
                  setHidden(h)
                  sfx.flip()
                } else {
                  setPos(n)
                  setSaid(`${n}: ${Math.floor(n / 10)} tens ${n % 10} ones.`)
                  sfx.blip()
                }
              }}
            >
              {hidden.has(n) ? '?' : n}
            </button>
          )
        })}
      </div>
    </Act>
  )
}

/** Fill the missing numbers in a sequence (TB p. 130). */
export function SeqFill({ seq, hidden, title }: { seq: number[]; hidden: number[]; title?: string }) {
  const { report } = useSlide()
  const [placed, setPlaced] = useState<Record<number, boolean>>({})
  const [flash, setFlash] = useFlash()
  const [misses, setMisses] = useState(0)
  const step = seq[1] - seq[0]
  const tiles = useMemo(() => {
    const want = hidden.map((h) => seq[h])
    const near = [want[0] + 1, want[0] - 1, want[want.length - 1] + step + 1].filter((v) => v >= 0 && v <= 100 && !seq.includes(v))
    return shuffle([...want, ...near.slice(0, 2)]).map((v, i) => ({ id: `t${i}`, v }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const done = hidden.every((h) => placed[h])
  const used = hidden.filter((h) => placed[h]).map((h) => seq[h])

  function onDrop(id: string, zone: string | null) {
    if (!zone?.startsWith('q')) return
    const i = Number(zone.slice(1))
    const t = tiles.find((x) => x.id === id)!
    if (seq[i] === t.v) {
      const next = { ...placed, [i]: true }
      setPlaced(next)
      sfx.yes()
      if (hidden.every((h) => next[h])) report(Math.max(0.3, 1 - misses * 0.2))
    } else {
      setMisses(misses + 1)
      setFlash(zone)
      sfx.no()
    }
  }

  return (
    <Act
      tag="number patterns"
      scene="rail"
      more={<ActMore at={0} pages={() => taskPages({ task: <>{title ?? 'What are the missing numbers?'} <b>{seq.map((v, i) => (hidden.includes(i) ? '?' : v)).join(', ')}</b></>, ...seqWork(seq, hidden) })} />}
      prompt={<>{title ?? 'What are the missing numbers?'} Look at how the numbers change.</>}
      status={done ? <span className="lx-say">Each number is <b>{Math.abs(step)} {step > 0 ? 'more' : 'less'}</b> than the one before.</span> : <span className="lx-dim">drag the numbers into the gaps</span>}
    >
      <div className="lx-seqfill">
        <div className="lx-seq">
          {seq.map((v, i) =>
            hidden.includes(i) && !placed[i] ? (
              <Zone key={i} id={`q${i}`} className={`lx-seq-cell lx-seq-gap ${flash === `q${i}` ? 'is-wrong' : ''}`}>
                ?
              </Zone>
            ) : (
              <span key={i} className={`lx-seq-cell ${hidden.includes(i) ? 'is-new' : ''}`}>
                {v}
              </span>
            ),
          )}
        </div>
        <div className="lx-tiles">
          {tiles
            .filter((t) => {
              const k = used.indexOf(t.v)
              if (k >= 0) {
                used.splice(k, 1)
                return false
              }
              return true
            })
            .map((t) => (
              <Draggable key={t.id} id={t.id} onDrop={onDrop}>
                <div className="lx-tile">{t.v}</div>
              </Draggable>
            ))}
        </div>
        {done && <Confetti />}
      </div>
    </Act>
  )
}

/** Birthday candles (TB p. 138): big candles are tens, small candles are ones. */
export function Candles({
  age,
  who,
  big: bigT = { sprite: 'candle', name: 'big candle' },
  small: smallT = { sprite: 'candlesm', name: 'small candle' },
  where = 'on the cake',
  cake = true,
}: {
  age: number
  who: string
  big?: { sprite: SpriteName; name: string }
  small?: { sprite: SpriteName; name: string }
  where?: string
  cake?: boolean
}) {
  const { report } = useSlide()
  const [big, setBig] = useState(0)
  const [small, setSmall] = useState(0)
  const chk = useCheck()
  return (
    <Act more={<ActMore at={age} pages={() => taskPages({ task: <>{who} is {age}. How many {bigT.name}s and {smallT.name}s?</>, lines: [`${age} = ${Math.floor(age / 10)} tens ${age % 10} ones || the tens digit and the ones digit`, `Each ${bigT.name} is 10 years || so *${Math.floor(age / 10)}* ${bigT.name}s`, `Each ${smallT.name} is 1 year || so *${age % 10}* ${smallT.name}s`], answer: `${Math.floor(age / 10)} ${bigT.name}s and ${age % 10} ${smallT.name}s`, check: [`${[...Array(Math.floor(age / 10))].map(() => 10).join(' + ')}${age % 10 ? ` + ${age % 10}` : ''} = ${age} || count them back`] })} />}
      tag="mathematics around us"
      scene="kitchen"
      prompt={<>{who} is <b>{age}</b> years old. How many {bigT.name}s and {smallT.name}s go {where}?</>}
      status={<Feedback state={chk.v} right={`Yes! ${Math.floor(age / 10)} ${bigT.name}s (tens) and ${age % 10} ${smallT.name}s (ones) make ${age}.`} wrong={`Each ${bigT.name} stands for 10 years. Each ${smallT.name} stands for 1 year.`} />}
      tools={
        <>
          <Btn onClick={() => (setBig(Math.max(0, big - 1)), chk.reset())}>− big</Btn>
          <Btn tone="blue" onClick={() => (setBig(Math.min(9, big + 1)), chk.reset(), sfx.tap(big))}>
            + big
          </Btn>
          <Btn onClick={() => (setSmall(Math.max(0, small - 1)), chk.reset())}>− small</Btn>
          <Btn tone="pink" onClick={() => (setSmall(Math.min(9, small + 1)), chk.reset(), sfx.tap(small))}>
            + small
          </Btn>
          <Btn tone="go" onClick={() => chk.check(big * 10 + small === age && big === Math.floor(age / 10)) && report(1)}>
            check
          </Btn>
        </>
      }
    >
      <div className="lx-cake-wrap">
        <div className={`lx-cake ${cake ? '' : 'is-hanging'}`}>
          {!cake && <div className="lx-cake-rope" />}
          <div className="lx-cake-candles">
            {[...Array(big)].map((_, i) => (
              <Sprite key={`b${i}`} name={bigT.sprite} size={cake ? 3.4 : 4.6} />
            ))}
            {[...Array(small)].map((_, i) => (
              <Sprite key={`s${i}`} name={smallT.sprite} size={cake ? 2.2 : 3.2} />
            ))}
          </div>
          {cake && <div className="lx-cake-body" />}
        </div>
        <span className="lx-say">
          {big} big + {small} small = <b>{big * 10 + small}</b>
        </span>
      </div>
    </Act>
  )
}

/** Thinking Aloud (TB p. 138): find number patterns in a calendar. */
export function CalendarPatterns() {
  const [picked, setPicked] = useState<number[]>([])
  const [found, setFound] = useState<string[]>([])
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  // The month in the book starts on a Monday: 31 days.
  const grid: (number | null)[] = [null, ...[...Array(31)].map((_, i) => i + 1)]
  while (grid.length % 7) grid.push(null)
  const steps = picked.slice(1).map((v, i) => v - picked[i])
  const pattern = picked.length >= 3 && steps.every((s) => s === steps[0]) && steps[0] !== 0 ? steps[0] : null

  function tap(n: number) {
    setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n].sort((a, b) => a - b)))
    sfx.blip()
  }

  return (
    <Act more={<ActMore at={picked.length * 100 + (picked[0] ?? 0)} pages={() => { const s0 = picked[0] ?? 3; return taskPages({ task: <>Make number patterns from the calendar.</>, lines: [`Along a row: ${s0}, ${s0 + 1}, ${s0 + 2} || each day is 1 more`, ...(s0 + 14 <= 31 ? [`Down a column: ${s0}, ${s0 + 7}, ${s0 + 14} || a week later is 7 more`] : []), ...(s0 + 16 <= 31 ? [`Slant down to the right: ${s0}, ${s0 + 8}, ${s0 + 16} || one week and one day: 8 more`] : []), ...(s0 + 12 <= 31 && s0 > 2 ? [`Slant down to the left: ${s0}, ${s0 + 6}, ${s0 + 12} || one week less one day: 6 more`] : [])], check: [`Each step adds the same amount || that is what makes a pattern`] }) }} />}
      tag="thinking aloud"
      scene="class"
      prompt={<>Make 3 number patterns from the calendar. Tap numbers in a row, a column or a slant.</>}
      status={
        pattern ? (
          <span className="lx-say">
            {picked.join(', ')}: each number is <b>{pattern} more</b>.
          </span>
        ) : picked.length >= 3 ? (
          <span className="lx-dim">those don’t go up by the same number</span>
        ) : (
          <span className="lx-dim">tap at least 3 numbers</span>
        )
      }
      tools={
        <>
          <Btn
            tone="go"
            disabled={!pattern}
            onClick={() => {
              const s = `${picked.join(', ')} (+${pattern})`
              if (!found.includes(s)) setFound([...found, s])
              setPicked([])
              sfx.yes()
            }}
          >
            keep this pattern
          </Btn>
          <Btn tone="warn" onClick={() => setPicked([])}>
            clear
          </Btn>
        </>
      }
    >
      <div className="lx-cal-wrap">
        <div className="lx-cal">
          {days.map((d) => (
            <span key={d} className="lx-cal-head">
              {d}
            </span>
          ))}
          {grid.map((n, i) =>
            n ? (
              <button type="button" key={i} className={`lx-cal-cell ${picked.includes(n) ? 'is-on' : ''} ${i % 7 === 0 ? 'is-sun' : ''}`} onClick={(e) => (e.stopPropagation(), tap(n))}>
                {n}
              </button>
            ) : (
              <span key={i} />
            ),
          )}
        </div>
        <div className="lx-nb-found">
          <span className="lx-pile-label">patterns found: {found.length}</span>
          {found.map((f) => (
            <span key={f} className="lx-nb-chip">
              {f}
            </span>
          ))}
        </div>
        {found.length >= 3 && <Confetti />}
      </div>
    </Act>
  )
}
