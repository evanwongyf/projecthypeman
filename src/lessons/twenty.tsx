import { useState, type ReactNode } from 'react'
import './shapes.css'
import './ch789.css'
import { Sprite, thing, type SpriteName } from './pixel'
import { Act, Btn, Bubble, Confetti, Draggable, Feedback, NumberPad, TenFrame, Zone, rand, shuffle, useCheck, useFlash, useSlide, useSteps, type Scene } from './kit'
import { sfx } from './sfx'
import { taskPages } from './teach-scaffold'
import { compareWork, moreFewerWork, orderWork } from './act-work'
import { ActMore } from './act-more'
import { actPages } from './teach-scaffold'

export const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth']
export const ordShort = (n: number) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'}`
const WORDS20 = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']

// ===========================================================================
// Chapter 5: Ordinal numbers
// ===========================================================================

export type Person = { sprite: SpriteName; name: string; pal?: Record<string, string> }

/** Ten in a line; each press names the next position (TB pp. 64–65). */
export function OrdinalGallery({ people }: { people: Person[] }) {
  const [n, goTo] = useSteps(people.length + 1, { onMove: (j) => sfx.tap(j) })

  return (
    <Act more={<ActMore at={n} pages={() => taskPages({ task: <>Name each child's position from the front.</>, lines: [`Start at the front || the front one is first`, ...people.map((p, i) => `${p.name}: *${ORD[i]}* (${ordShort(i + 1)}) || ${i === 0 ? 'at the front' : `after ${people[i - 1].name}`}`)], check: [`${people.length} children: first to ${ORD[people.length - 1]} || the last is ${ordShort(people.length)}`] })} />}
      tag="ordinal numbers"
      scene="park"
      prompt={
        <>
          Ordinal numbers tell us about <b>order</b> and <b>position</b>. Press → to name each one.
        </>
      }
      status={n > 0 ? <span className="lx-say">The {ORD[n - 1]} child is <b>{ordShort(n)}</b>.</span> : <span className="lx-dim">the line starts at the front</span>}
      tools={
        <>
          <Btn onClick={() => goTo(people.length)}>show all</Btn>
          <Btn tone="warn" onClick={() => goTo(0)}>
            reset
          </Btn>
        </>
      }
    >
      <div className="lx-line">
        <div className="lx-line-row">
          <span className="lx-side-sign">start ▶</span>
          {people.map((p, i) => (
            <div key={i} className="lx-line-item" style={{ cursor: 'default' }}>
              {i < n && <span className="lx-line-pos">{ordShort(i + 1)}</span>}
              <Sprite name={p.sprite} size={4.2} pal={p.pal} />
              {i < n && <span className="lx-line-name">{ORD[i]}</span>}
            </div>
          ))}
        </div>
      </div>
    </Act>
  )
}

export type PosQ = { ask: string; answer: number; kind: 'tap' | 'pos'; from: 'front' | 'left' | 'right' }

/**
 * A line of people, animals or things with questions about position
 * (TB pp. 66–69, 71). Items are listed left to right; `front` says which end
 * the line starts from.
 */
export function Positions({ items, front, frontLabel, questions, scene = 'park', title, leave }: { items: Person[]; front: 'left' | 'right'; frontLabel?: string; questions: PosQ[]; scene?: Scene; title: ReactNode; leave?: { name: string; questions: PosQ[] } }) {
  const { report, student } = useSlide()
  const [left, setLeft] = useState(false)
  const line = left && leave ? items.filter((p) => p.name !== leave.name) : items
  const qs = left && leave ? leave.questions : questions
  const [from, setFrom] = useState<'left' | 'right' | null>(null)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState<boolean[]>([])
  const [qi, setQi] = useSteps(qs.length + 1, { fromEnd: false, reach: student ? score.length : undefined, onMove: () => setPick(null) })
  const [flash, setFlash] = useFlash()
  const q = qs[qi]
  const done = qi >= qs.length

  /** Position of index i counted from a side, 1-based. */
  const posFrom = (i: number, side: 'left' | 'right') => (side === 'left' ? i + 1 : line.length - i)
  const sideOf = (f: PosQ['from']): 'left' | 'right' => (f === 'front' ? front : f)

  function answer(ok: boolean) {
    if (score.length === qi) setScore([...score, ok])
    if (ok) {
      sfx.yes()
      setTimeout(() => {
        setQi(qi + 1)
        setPick(null)
        if (qi + 1 >= qs.length) report((score.filter(Boolean).length + (score.length === qi ? 1 : 0)) / qs.length)
      }, 900)
    } else sfx.no()
  }

  const opts = q?.kind === 'pos' ? shuffleOnce(q) : []

  return (
    <Act
      tag="naming positions"
      scene={scene}
      prompt={done ? <>All done! {leave && !left ? `Now ${leave.name} leaves the queue…` : ''}</> : title}
      more={done || !q ? undefined : <ActMore at={qi} pages={() => positionPages(q, line, front, title)} />}
      status={
        <div className="lx-quiz-dots">
          {qs.map((_, k) => (
            <span key={k} className={k < score.length ? (score[k] ? 'is-right' : 'is-wrong') : k === qi ? 'is-now' : ''} />
          ))}
        </div>
      }
      tools={
        <>
          <Btn tone={from === 'left' ? 'blue' : 'plain'} onClick={() => (setFrom(from === 'left' ? null : 'left'), sfx.flip())}>
            count from the left
          </Btn>
          <Btn tone={from === 'right' ? 'blue' : 'plain'} onClick={() => (setFrom(from === 'right' ? null : 'right'), sfx.flip())}>
            count from the right
          </Btn>
          {leave && done && !left && (
            <Btn
              tone="pink"
              onClick={() => {
                setLeft(true)
                setQi(0)
                setScore([])
                setFrom(null)
                sfx.whoosh()
              }}
            >
              {leave.name} leaves
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-line">
        {!done && q && (
          <div className="lx-q">
            <span>{q.ask}</span>
            {q.kind === 'pos' &&
              opts.map((n) => (
                <button
                  type="button"
                  key={n}
                  className={`lx-option ${pick === n ? (n === sideIdxPos(q, line, front) ? 'is-right' : 'is-wrong') : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setPick(n)
                    answer(n === sideIdxPos(q, line, front))
                  }}
                >
                  {ordShort(n)}
                </button>
              ))}
          </div>
        )}
        <div className="lx-line-ends">
          <span className="lx-side-sign">{front === 'left' && frontLabel ? `◀ ${frontLabel}` : 'left'}</span>
          <span className="lx-side-sign">{front === 'right' && frontLabel ? `${frontLabel} ▶` : 'right'}</span>
        </div>
        <div className="lx-line-row">
          {line.map((p, i) => (
            <button
              type="button"
              key={p.name}
              className={`lx-line-item ${flash === `i${i}` ? 'is-wrong' : ''} ${q?.kind === 'tap' && pick === i ? (i === q.answer ? 'is-right' : 'is-wrong') : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                if (!q || q.kind !== 'tap') return
                setPick(i)
                const ok = posFrom(i, sideOf(q.from)) === q.answer
                if (!ok) setFlash(`i${i}`)
                answer(ok)
              }}
            >
              {from && <span className="lx-line-pos">{ordShort(posFrom(i, from))}</span>}
              <Sprite name={p.sprite} size={4} pal={p.pal} />
              <span className="lx-line-name">{p.name}</span>
            </button>
          ))}
        </div>
        {done && <Confetti />}
      </div>
    </Act>
  )

  function shuffleOnce(qq: PosQ) {
    const right = sideIdxPos(qq, line, front)
    const pool = [right - 1, right, right + 1, right + 2].filter((n) => n >= 1 && n <= line.length)
    return [...new Set(pool)].slice(0, 3).sort((a, b) => a - b)
  }
}

/** For a "pos" question the answer is an item index; return its position counted from the asked side. */
function sideIdxPos(q: PosQ, line: Person[], front: 'left' | 'right') {
  const side = q.from === 'front' ? front : q.from
  return side === 'left' ? q.answer + 1 : line.length - q.answer
}

/** The podium (TB p. 70): 2nd, 1st, 3rd. Tap a step to reveal. */
export function Podium({ people, stand = 'podium' }: { people: [Person, Person, Person]; stand?: string }) {
  const [shown, setShown] = useState<boolean[]>([false, false, false])
  const order = [1, 0, 2] // left to right: 2nd, 1st, 3rd
  const heights = [6, 9, 4]
  return (
    <Act more={<ActMore at={shown.filter(Boolean).length} pages={() => taskPages({ task: <>Why do the winners stand in the order 2nd, 1st, 3rd?</>, lines: [`${people[0].name} is 1st || the winner stands in the middle, on the highest step`, `${people[1].name} is 2nd || on the left, the next highest step`, `${people[2].name} is 3rd || on the right, the lowest step`, `Left to right: 2nd, 1st, 3rd || the winner is in the middle so everyone can see`], check: [`Highest step = 1st || higher step, better place`] })} />}
      tag="mathematics around us"
      scene="park"
      prompt={
        <>
          The top 3 winners stand on the {stand}. Why do they stand in this order: <b>2nd, 1st, 3rd</b>?
        </>
      }
      status={shown.every(Boolean) ? <Bubble who="ravi">The winner stands in the middle, on the highest step. The runners-up are 2nd and 3rd.</Bubble> : <span className="lx-dim">tap each step</span>}
      tools={<Btn onClick={() => setShown([true, true, true])}>show all</Btn>}
    >
      <div className="lx-podium">
        {order.map((rank, k) => (
          <div key={rank} className="lx-podium-col">
            <Sprite name={people[rank].sprite} size={5} pal={people[rank].pal} />
            <span className="lx-line-name">{people[rank].name}</span>
            <button type="button" className="lx-podium-step" style={{ height: `${heights[k]}em`, background: ['#c9d1e0', '#ffd23f', '#e0a06a'][k] }} onClick={(e) => (e.stopPropagation(), setShown(shown.map((v, i) => (i === k ? true : v))), sfx.tap(rank + 1))}>
              {shown[k] ? ordShort(rank + 1) : '?'}
            </button>
          </div>
        ))}
      </div>
    </Act>
  )
}

/** Which floor do they live on? (TB p. 72) Drag each name to a floor. */
export function FloorsPuzzle({ residents, floors = 10, decor }: { residents: { name: string; clue: string; floor: number; face: Person }[]; floors?: number; decor: Record<number, ReactNode> }) {
  const { report } = useSlide()
  const [at, setAt] = useState<Record<string, number>>({})
  const [flash, setFlash] = useFlash()
  const misses = useState({ n: 0 })[0]
  const done = residents.every((r) => at[r.name] === r.floor)

  function onDrop(id: string, zone: string | null) {
    if (!zone?.startsWith('f')) return
    const f = Number(zone.slice(1))
    const r = residents.find((x) => x.name === id)!
    if (r.floor === f) {
      const next = { ...at, [id]: f }
      setAt(next)
      sfx.yes()
      if (residents.every((x) => next[x.name] === x.floor)) report(Math.max(0.3, 1 - misses.n * 0.1))
    } else {
      misses.n++
      setFlash(zone)
      sfx.no()
    }
  }

  return (
    <Act more={<ActMore at={residents.length} pages={() => taskPages({ task: <>Which floor does each person live on?</>, lines: [`Count floors from the bottom: the bottom floor is the 1st || first, second, third…`, ...[...residents].sort((a, b) => a.floor - b.floor).map((r) => `${r.name}: *${ordShort(r.floor)} floor* || "${r.clue}"`)], check: [`${residents.length} people, ${residents.length} different floors || no one shares a floor`] })} />} tag="thinking aloud" scene="sky" prompt={<>Which floor do they live on? Drag each name to their floor.</>} status={done ? <Bubble who="jessie">Everyone is home!</Bubble> : null} tools={<Btn tone="warn" onClick={() => setAt({})}>reset</Btn>}>
      <div className="lx-floors">
        <div className="lx-building">
          {[...Array(floors)].map((_, k) => {
            const f = k + 1
            return (
              <Zone key={f} id={`f${f}`} className={`lx-floor ${flash === `f${f}` ? 'is-wrong' : ''}`}>
                <span className="lx-floor-n">{ordShort(f)}</span>
                <span className="lx-floor-deco">{decor[f]}</span>
                <span className="lx-floor-who">
                  {residents
                    .filter((r) => at[r.name] === f)
                    .map((r) => (
                      <span key={r.name} className="lx-chip-name is-right">
                        {r.name}
                      </span>
                    ))}
                </span>
              </Zone>
            )
          })}
        </div>
        <div className="lx-residents">
          {residents.map((r) => (
            <div key={r.name} className="lx-resident">
              <Sprite name={r.face.sprite} size={2.6} pal={r.face.pal} />
              <div>
                {at[r.name] ? (
                  <span className="lx-chip-name is-right">{r.name}</span>
                ) : (
                  <Draggable id={r.name} onDrop={onDrop}>
                    <span className="lx-chip-name">{r.name}</span>
                  </Draggable>
                )}
                <span>{r.clue}</span>
              </div>
            </div>
          ))}
        </div>
        {done && <Confetti />}
      </div>
    </Act>
  )
}

// ===========================================================================
// Chapter 6: Numbers to 20
// ===========================================================================

/** Two ten-frames: the first full, the second holding the ones. */
export function TwoFrames({ n, size = 2.2, colour = '#e8423f' }: { n: number; size?: number; colour?: string }) {
  return (
    <div className="lx-two-frames">
      <TenFrame filled={Math.min(10, n)} size={size} colour={colour} />
      <TenFrame filled={Math.max(0, n - 10)} size={size} colour="#3d7be0" />
    </div>
  )
}

/** A ten rod and loose ones, like linking cubes. */
export function Rods({ n, colour = '#3d7be0' }: { n: number; colour?: string }) {
  const tens = Math.floor(n / 10)
  return (
    <div className="lx-rods">
      {[...Array(tens)].map((_, t) => (
        <div key={t} className="lx-rod" style={{ background: colour }}>
          {[...Array(10)].map((_, k) => (
            <i key={k} />
          ))}
        </div>
      ))}
      <div className="lx-ones">
        {[...Array(n % 10)].map((_, k) => (
          <i key={k} style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}

/** 11 to 20 (TB pp. 76–77): press → for one more. */
export function Gallery20({ from = 10 }: { from?: number }) {
  const [at, goTo2] = useSteps(21 - from, { onMove: (j) => sfx.tap(from + j - 9) })
  const n = from + at
  const ones = n - 10
  return (
    <Act more={<ActMore at={n} pages={() => taskPages({ task: <>How many? Show {n} as tens and ones.</>, lines: [`A full ten-frame is 10 || 1 ten`, n === 20 ? `Two full ten-frames: 10 + 10 || 2 tens` : `${ones} more on the second frame || ${ones} ones`, n === 20 ? `*20* = 2 tens 0 ones || twenty` : `10 + ${ones} = *${n}* || ${WORDS20[n]}`], answer: String(n), check: [`Count on from 10: ${[...Array(Math.max(0, n - 10)).keys()].map((i) => 11 + i).join(', ') || '10'} || stops on ${n}`] })} />}
      tag="counting to 20"
      scene="sky"
      prompt={
        <>
          Count from <b>11</b> to <b>20</b>. Press → for 1 more.
        </>
      }
      tools={
        <div className="lx-strip">
          {[...Array(11).keys()].map((k) => (
            <button type="button" key={k} className={`lx-strip-cell ${k + 10 === n ? 'is-on' : ''}`} onClick={(e) => (e.stopPropagation(), goTo2(k + 10 - from))}>
              {k + 10}
            </button>
          ))}
        </div>
      }
    >
      <div className="lx-gallery" key={n}>
        <TwoFrames n={n} size={2.8} />
        <div className="lx-gallery-row">
          <div className="lx-bignum">
            <span>{n}</span>
            <em>{WORDS20[n]}</em>
          </div>
          <div className="lx-say" style={{ fontSize: '1.6em' }}>
            10 and {ones} make {n}
            <br />
            {n === 20 ? '2 tens 0 ones' : `1 ten ${ones} ${ones === 1 ? 'one' : 'ones'}`}
          </div>
        </div>
      </div>
    </Act>
  )
}

/** Build a number to 20 on two ten-frames (tap the boxes). */
export function TensOnesBuild({ targets = [13, 17, 11, 20, 15, 19] }: { targets?: number[] }) {
  const [ti, setTi] = useState(0)
  const [cells, setCells] = useState<boolean[]>(Array(20).fill(false))
  const [as, setAs] = useState<'numeral' | 'word' | 'tens'>('numeral')
  const chk = useCheck()
  const target = targets[ti % targets.length]
  const count = cells.filter(Boolean).length
  const show = as === 'numeral' ? String(target) : as === 'word' ? WORDS20[target] : target === 20 ? '2 tens 0 ones' : `1 ten ${target - 10} ones`

  return (
    <Act more={<ActMore at={ti} pages={() => taskPages({ task: <>Show <b>{show}</b> on the ten-frames.</>, lines: [`${target} = ${target === 20 ? '2 tens 0 ones' : `1 ten ${target - 10} ones`} || the tens digit is ${Math.floor(target / 10)}, the ones digit is ${target % 10}`, `Fill the first ten-frame: 10 || one ten`, target === 20 ? `Fill the second ten-frame too: 10 more || 10 + 10 = 20` : `Put ${target - 10} on the second ten-frame || ${target - 10} ones`, `10 + ${target - 10} = *${target}* || tens and ones together`], answer: String(target), check: [`Count on from 10: ${[...Array(target - 10).keys()].map((i) => 11 + i).join(', ')} || ends on ${target}`] })} />}
      tag="tens and ones"
      scene="paper"
      prompt={
        <>
          Fill the ten-frames to show <b>{show}</b>.
        </>
      }
      status={<span className="lx-tally">{count} counters</span>}
      tools={
        <>
          {(['numeral', 'word', 'tens'] as const).map((s) => (
            <Btn key={s} tone={as === s ? 'blue' : 'plain'} onClick={() => setAs(s)}>
              {s === 'tens' ? 'tens & ones' : s}
            </Btn>
          ))}
          <Btn onClick={() => setCells(cells.map((c, i) => (i < 10 ? true : c)))}>fill a ten</Btn>
          <Btn tone="warn" onClick={() => (setCells(Array(20).fill(false)), chk.reset())}>
            clear
          </Btn>
          <Btn tone="go" onClick={() => chk.check(count === target)}>
            check
          </Btn>
          <Btn tone="pink" onClick={() => (setTi(ti + 1), setCells(Array(20).fill(false)), chk.reset())}>
            new number
          </Btn>
        </>
      }
    >
      <div className="lx-tfb">
        <div className="lx-two-frames">
          {[0, 1].map((f) => (
            <div key={f} className="lx-tenframe" style={{ gridTemplateColumns: 'repeat(5, 3.6em)', gridAutoRows: '3.6em' }}>
              {[...Array(10)].map((_, k) => {
                const i = f * 10 + k
                return (
                  <button
                    type="button"
                    key={i}
                    className="lx-tf-cell"
                    style={{ border: 0, cursor: 'pointer' }}
                    onClick={(e) => {
                      e.stopPropagation()
                      setCells(cells.map((c, j) => (j === i ? !c : c)))
                      sfx.tap(count)
                      chk.reset()
                    }}
                  >
                    {cells[i] && <span className="lx-counter" style={{ background: f ? '#3d7be0' : '#e8423f' }} />}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
        <Feedback state={chk.v} right={`Yes! 10 and ${target - 10} make ${target}.`} wrong={count > target ? 'Too many. Take some away.' : 'Not enough yet.'} />
      </div>
    </Act>
  )
}

/** Number track 1 to 20 (TB p. 78): hop 1 more, 1 less; hide numbers. */
export function Track20() {
  const [pos, setPos] = useState(10)
  const [hidden, setHidden] = useState<Set<number>>(new Set())
  const [hideMode, setHideMode] = useState(false)
  const [said, setSaid] = useState('Tap a number. What is 1 more? What is 1 less?')

  function move(to: number, why?: 'more' | 'less') {
    if (to < 1 || to > 20) {
      sfx.no()
      return
    }
    setPos(to)
    sfx.tap(to)
    setSaid(why === 'more' ? `1 more than ${to - 1} is ${to}.` : why === 'less' ? `1 less than ${to + 1} is ${to}.` : `Pip is on ${to}.`)
  }

  return (
    <Act more={<ActMore at={pos} pages={() => taskPages({ task: <>We are on <b>{pos}</b>. What is 1 more? What is 1 less?</>, lines: [`We are on ${pos} || find it on the track`, pos < 20 ? `1 more: one step right → *${pos + 1}* || the next number when counting on` : `Our track stops at 20 || 1 more than 20 is 21`, pos > 1 ? `1 less: one step left → *${pos - 1}* || the number just before` : `1 less than 1 is 0 || before the track starts`], check: [`${pos - 1}, ${pos}, ${pos + 1} || 1 less, the number, 1 more`] })} />}
      tag="number track"
      scene="sky"
      prompt={
        <>
          Count from 1 to 20, then count back. What is <b>1 more</b>? What is <b>1 less</b>?
        </>
      }
      status={<Bubble who="pip">{said}</Bubble>}
      tools={
        <>
          <Btn tone="blue" onClick={() => move(pos - 1, 'less')}>
            ← 1 less
          </Btn>
          <Btn tone="blue" onClick={() => move(pos + 1, 'more')}>
            1 more →
          </Btn>
          <Btn tone={hideMode ? 'pink' : 'plain'} onClick={() => setHideMode(!hideMode)}>
            {hideMode ? 'done hiding' : 'hide numbers'}
          </Btn>
          {hidden.size > 0 && <Btn onClick={() => setHidden(new Set())}>show all</Btn>}
        </>
      }
    >
      <div className="lx-track">
        {[...Array(20)].map((_, k) => {
          const n = k + 1
          return (
            <button
              type="button"
              key={n}
              className={`lx-track-cell ${hidden.has(n) ? 'is-hidden' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                if (hideMode) {
                  const h = new Set(hidden)
                  if (h.has(n)) h.delete(n)
                  else h.add(n)
                  setHidden(h)
                  sfx.flip()
                } else move(n)
              }}
            >
              {hidden.has(n) ? '?' : n}
              {pos === n && (
                <span className="lx-track-token" key={pos}>
                  <Sprite name="pip" size={2.4} />
                </span>
              )}
            </button>
          )
        })}
      </div>
    </Act>
  )
}

/** Make a group of 10 and count on (TB pp. 80–81). */
export function GroupTen({ sprite, n, pack, random = false }: { sprite?: SpriteName; n?: number; pack?: string; random?: boolean }) {
  const { student } = useSlide()
  const POOL: SpriteName[] = ['dumpling', 'lemon', 'acorn', 'gem', 'plum', 'marble', 'whistle', 'sock', 'chick', 'paintbrush']
  const [q, setQ] = useState(() => (random || !sprite || !n ? { sprite: POOL[rand(0, POOL.length - 1)], n: rand(11, 20) } : { sprite, n }))
  const [grouped, setGrouped] = useState(false)
  const [k, setK] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const t = thing(q.sprite)
  const rest = q.n - 10
  const done = grouped && k >= rest

  return (
    <Act
      tag="group of 10"
      more={<ActMore at={q.n} pages={() => taskPages({ task: <>How many {t.many} are there? Make a group of 10 and count on.</>, lines: [`10 || make a group of 10`, `${[...Array(rest).keys()].map((i) => 11 + i).join(', ')} || count on the ${rest} that are left`, `10 + ${rest} = *${q.n}* || 1 ten and ${rest} ones`], answer: String(q.n), check: [`${q.n} = 10 + ${rest} || the tens digit is 1, the ones digit is ${rest}`] })} />}
      scene="kitchen"
      prompt={
        <>
          How many {t.many} are there? {pack ? <>There are <b>10</b> in each pack.</> : <>Make a group of <b>10</b> and count on.</>}
        </>
      }
      status={
        done || pack ? (
          <span className="lx-say">
            10 and {rest} make <b>{q.n}</b>. &nbsp; 10 + {rest} = {q.n}
          </span>
        ) : grouped ? (
          <span className="lx-say">
            10… {[...Array(k)].map((_, j) => 11 + j).join(', ')}
          </span>
        ) : (
          <span className="lx-dim">first make a group of 10</span>
        )
      }
      tools={
        <>
          {!pack && (
            <Btn tone="pink" disabled={grouped} onClick={() => (setGrouped(true), sfx.whoosh())}>
              make a group of 10
            </Btn>
          )}
          {random && (
            <Btn
              onClick={() => {
                setQ({ sprite: POOL[rand(0, POOL.length - 1)], n: rand(11, 20) })
                setGrouped(false)
                setK(0)
                setAns(null)
                chk.reset()
              }}
            >
              new
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-tfb">
        {pack ? (
          <div className="lx-pack">{pack}</div>
        ) : (
          <div className={`lx-group10 ${grouped ? 'is-on' : ''}`}>
            {[...Array(10)].map((_, i) => (
              <Sprite key={i} name={q.sprite} size={2.6} />
            ))}
            {grouped && <span className="lx-plate-count">10</span>}
          </div>
        )}
        <div className="lx-group10" style={{ maxWidth: '14em' }}>
          {[...Array(rest)].map((_, i) => (
            <button
              type="button"
              key={i}
              className="lx-set-thing lx-tapthing"
              onClick={(e) => {
                e.stopPropagation()
                if ((!grouped && !pack) || i !== k) return
                setK(k + 1)
                sfx.tap(11 + k)
              }}
            >
              <Sprite name={q.sprite} size={2.6} />
              {i < k && <span className="lx-badge">{11 + i}</span>}
            </button>
          ))}
        </div>
        {student && (
          <div className="lx-answer-col">
            <NumberPad value={ans} onChange={(v) => (setAns(v), chk.reset())} min={10} max={20} />
            <Btn tone="go" big disabled={ans === null} onClick={() => chk.check(ans === q.n)}>
              check
            </Btn>
            <Feedback state={chk.v} wrong="Count on from 10." />
          </div>
        )}
      </div>
    </Act>
  )
}

/** Count and compare: how many more, how many fewer (TB pp. 82–84). */
export function MoreFewer({ a, b, names, random = false }: { a?: { sprite: SpriteName; n: number; pal?: Record<string, string> }; b?: { sprite: SpriteName; n: number; pal?: Record<string, string> }; names?: [string, string]; random?: boolean }) {
  const { report } = useSlide()
  const fresh = () => {
    const s = shuffle(['gem', 'lemon', 'marble', 'hat', 'acorn', 'chick', 'crown', 'rocket'] as SpriteName[])
    const x = rand(3, 18)
    let y = rand(3, 18)
    while (y === x) y = rand(3, 18)
    const none: Record<string, string> | undefined = undefined
    return { a: { sprite: s[0], n: x, pal: none }, b: { sprite: s[1], n: y, pal: none }, names: [thing(s[0]).many, thing(s[1]).many] as [string, string] }
  }
  const [q, setQ] = useState(() => (a && b && !random ? { a, b, names: names ?? ([thing(a.sprite).many, thing(b.sprite).many] as [string, string]) } : fresh()))
  const [matched, setMatched] = useState(false)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const diff = Math.abs(q.a.n - q.b.n)
  const [moreName, fewerName] = q.a.n > q.b.n ? q.names : [q.names[1], q.names[0]]
  const rows = [
    { ...q.a, name: q.names[0] },
    { ...q.b, name: q.names[1] },
  ]

  return (
    <Act
      tag="how many more?"
      more={<ActMore at={q.a.n * 31 + q.b.n} pages={() => taskPages({ task: <>Count and compare the {q.names[0]} and the {q.names[1]}. <b>How many more?</b></>, ...moreFewerWork(q.a.n, q.b.n, q.names[0], q.names[1]) })} />}
      scene="class"
      prompt={
        <>
          Count and compare. Which is more? <b>How many more?</b>
        </>
      }
      status={
        chk.v === 'right' ? (
          <span className="lx-say">
            There are <b>{diff}</b> more {moreName} than {fewerName}. There are <b>{diff}</b> fewer {fewerName} than {moreName}.
          </span>
        ) : (
          <Feedback state={chk.v} wrong="Line them up and count the ones with no partner." />
        )
      }
      tools={
        <>
          <Btn onClick={() => (setMatched(true), sfx.flip())}>line them up</Btn>
          {random && (
            <Btn
              tone="pink"
              onClick={() => {
                setQ(fresh())
                setMatched(false)
                setAns(null)
                chk.reset()
              }}
            >
              new
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-tfb" style={{ flexDirection: 'column', gap: '1em' }}>
        <div className="lx-rows2">
          {rows.map((r, ri) => (
            <div key={ri} className="lx-rows2-row">
              <span className="lx-rows2-label">
                {r.n} {r.name}
              </span>
              {[...Array(r.n)].map((_, i) => (
                <span key={i} className={`lx-rows2-cell ${matched && i >= Math.min(q.a.n, q.b.n) ? 'is-extra' : ''}`}>
                  <Sprite name={r.sprite} size={1.8} pal={r.pal} />
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="lx-answer-row" style={{ position: 'static', transform: 'none' }}>
          <span>How many more?</span>
          <NumberPad value={ans} onChange={(v) => (setAns(v), chk.reset())} max={15} />
          <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === diff) && report(1)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

/** Which number is greater / smaller? With ten rods (TB p. 85). */
export function CompareNumbers({ a: a0, b: b0, rel: rel0, random = false, max = 20 }: { a?: number; b?: number; rel?: 'greater' | 'smaller'; random?: boolean; max?: number }) {
  const lo = max > 20 ? 11 : 10
  const fresh = () => {
    const x = rand(lo, max)
    let y = rand(lo, max)
    while (y === x) y = rand(lo, max)
    return { a: x, b: y, rel: (Math.random() < 0.5 ? 'greater' : 'smaller') as 'greater' | 'smaller' }
  }
  const [q, setQ] = useState(() => (a0 && b0 && rel0 && !random ? { a: a0, b: b0, rel: rel0 } : fresh()))
  const [slots, setSlots] = useState<(number | null)[]>([null, null])
  const chk = useCheck()
  const [flash, setFlash] = useFlash()

  function onDrop(id: string, zone: string | null) {
    if (zone !== 'x0' && zone !== 'x1') return
    const v = Number(id.split(':')[1])
    setSlots((s) => {
      const n = s.map((x) => (x === v ? null : x))
      n[Number(zone.slice(1))] = v
      return n
    })
    sfx.drop()
  }

  return (
    <Act
      tag={`${q.rel} than`}
      more={<ActMore at={q.a * 101 + q.b} pages={() => taskPages({ task: <>Which number is <b>{q.rel}</b>, {q.a} or {q.b}?</>, ...compareWork(q.a, q.b, q.rel) })} />}
      scene="paper"
      prompt={
        <>
          Which number is <b>{q.rel}</b>, {q.a} or {q.b}?
        </>
      }
      status={(() => {
        const sameTens = Math.floor(q.a / 10) === Math.floor(q.b / 10)
        return <Feedback state={chk.v} right={sameTens ? `Yes! Both have ${Math.floor(q.a / 10)} ${Math.floor(q.a / 10) === 1 ? 'ten' : 'tens'}, so we compare the ones.` : 'Yes! We compare the tens first.'} wrong={sameTens ? 'The tens are the same. Compare the ones.' : 'Compare the tens first.'} />
      })()}
      tools={
        <>
          <Btn
            tone="go"
            disabled={slots.includes(null)}
            onClick={() => {
              const [x, y] = slots as number[]
              const ok = q.rel === 'greater' ? x > y : x < y
              chk.check(ok)
              if (!ok) setFlash('s')
            }}
          >
            check
          </Btn>
          {random && (
            <Btn tone="pink" onClick={() => (setQ(fresh()), setSlots([null, null]), chk.reset())}>
              new numbers
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-cc">
        <div className="lx-cc-cards">
          {[q.a, q.b].map((n, i) => (
            <div key={i} className="lx-set" style={{ width: max > 20 ? '20em' : '14em', minHeight: '9em', marginTop: '1.2em', padding: '1.2em 0.8em 0.6em', cursor: 'default', display: 'flex', flexDirection: 'column', gap: '0.4em' }}>
              <span className="lx-set-name">{n}</span>
              <Rods n={n} colour={i ? '#ff8a3d' : '#3d7be0'} />
              <span className="lx-tensones">
                <b>{Math.floor(n / 10)}</b> tens <b>{n % 10}</b> ones
              </span>
            </div>
          ))}
        </div>
        <div className="lx-cc-row">
          <div className={`lx-sentence ${flash ? 'is-wrong' : ''}`}>
            <Zone id="x0" className="lx-slot">
              {slots[0] ?? ''}
            </Zone>
            <span>
              is <b className={q.rel === 'greater' ? 'lx-hl-go' : 'lx-hl-warn'}>{q.rel}</b> than
            </span>
            <Zone id="x1" className="lx-slot">
              {slots[1] ?? ''}
            </Zone>
          </div>
          <div className="lx-tiles">
            {[q.a, q.b].map((v, i) => (
              <Draggable key={i} id={`t${i}:${v}`} onDrop={onDrop}>
                <div className="lx-tile">{v}</div>
              </Draggable>
            ))}
          </div>
        </div>
      </div>
    </Act>
  )
}

/** Greatest, smallest, and putting in order (TB pp. 86–89). */
export function OrderNumbers({ numbers: n0, sets, begin = 'smallest', labels, random = false, max = 20 }: { numbers?: number[]; sets?: { sprite: SpriteName; n: number }[]; begin?: 'smallest' | 'greatest'; labels?: string[]; random?: boolean; max?: number }) {
  const { report } = useSlide()
  const fresh = () => shuffle([...Array(max).keys()].map((k) => k + 1)).slice(0, rand(3, 4))
  const [nums, setNums] = useState(() => (sets ? sets.map((s) => s.n) : n0 && !random ? n0 : fresh()))
  const [phase, setPhase] = useState<'greatest' | 'smallest' | 'order' | 'done'>('greatest')
  const [slots, setSlots] = useState<(number | null)[]>(() => nums.map(() => null))
  const [flash, setFlash] = useFlash()
  const misses = useState({ n: 0 })[0]
  const hi = Math.max(...nums)
  const lo = Math.min(...nums)
  const sorted = [...nums].sort((a, b) => (begin === 'smallest' ? a - b : b - a))
  const name = (i: number) => (labels ? labels[i] : String(nums[i]))

  function tapPick(i: number) {
    if (phase === 'greatest' || phase === 'smallest') {
      const ok = nums[i] === (phase === 'greatest' ? hi : lo)
      if (ok) {
        sfx.yes()
        setPhase(phase === 'greatest' ? 'smallest' : sets ? 'done' : 'order')
        if (phase === 'smallest' && sets) report(Math.max(0.3, 1 - misses.n * 0.25))
      } else {
        misses.n++
        setFlash(`p${i}`)
        sfx.no()
      }
    }
  }

  function onDrop(id: string, zone: string | null) {
    if (!zone?.startsWith('o')) return
    const v = Number(id.split(':')[1])
    const k = Number(zone.slice(1))
    if (sorted[k] !== v) {
      misses.n++
      setFlash(zone)
      sfx.no()
      return
    }
    const next = slots.map((x, j) => (j === k ? v : x))
    setSlots(next)
    sfx.yes()
    if (next.every((x, j) => x === sorted[j])) {
      setPhase('done')
      sfx.win()
      report(Math.max(0.3, 1 - misses.n * 0.15))
    }
  }

  const ask =
    phase === 'greatest' ? <>Tap the <b>greatest</b> {sets ? 'set' : 'number'}.</> : phase === 'smallest' ? <>Now tap the <b>smallest</b> {sets ? 'set' : 'number'}.</> : phase === 'order' ? <>Arrange the numbers in order. Begin with the <b>{begin}</b>.</> : <>All done!</>

  return (
    <Act
      tag="compare and order"
      scene="toyshop"
      more={<ActMore at={nums.join().length} pages={() => taskPages({ task: <>Find the greatest and the smallest, then put them in order, beginning with the <b>{begin}</b>.</>, ...orderWork(nums, begin, labels) })} />}
      prompt={ask}
      status={
        phase !== 'greatest' ? (
          <span className="lx-say">
            {sets ? <>Set {name(nums.indexOf(hi))} has the greatest number. {phase !== 'smallest' && <>Set {name(nums.indexOf(lo))} has the smallest number.</>}</> : <><b>{hi}</b> is the greatest number. {phase !== 'smallest' && <><b>{lo}</b> is the smallest number.</>}</>}
          </span>
        ) : null
      }
      tools={
        random ? (
          <Btn
            tone="pink"
            onClick={() => {
              const f = fresh()
              setNums(f)
              setSlots(f.map(() => null))
              setPhase('greatest')
              misses.n = 0
            }}
          >
            new numbers
          </Btn>
        ) : undefined
      }
    >
      <div className="lx-cc">
        <div className="lx-sets" style={{ marginTop: 0, gap: '1em', flexWrap: 'wrap', justifyContent: 'center' }}>
          {nums.map((n, i) =>
            sets ? (
              <button type="button" key={i} className={`lx-set ${flash === `p${i}` ? 'is-wrong' : ''}`} style={{ width: '11em', minHeight: '12em' }} onClick={(e) => (e.stopPropagation(), tapPick(i))}>
                <span className="lx-set-name">set {name(i)}</span>
                <div className="lx-set-things">
                  {[...Array(sets[i].n)].map((_, k) => (
                    <Sprite key={k} name={sets[i].sprite} size={1.7} />
                  ))}
                </div>
              </button>
            ) : (
              <button type="button" key={i} className={`lx-option ${flash === `p${i}` ? 'is-wrong' : ''}`} style={{ fontSize: '2.2em' }} onClick={(e) => (e.stopPropagation(), tapPick(i))}>
                {n}
              </button>
            ),
          )}
        </div>
        {(phase === 'order' || (phase === 'done' && !sets)) && (
          <>
            <div className="lx-order-slots">
              <span className="lx-pile-label">{begin}</span>
              {sorted.map((_, k) => (
                <Zone key={k} id={`o${k}`} className={`lx-slot ${flash === `o${k}` ? 'is-wrong' : ''}`}>
                  {slots[k] ?? ''}
                </Zone>
              ))}
              <span className="lx-pile-label">{begin === 'smallest' ? 'greatest' : 'smallest'}</span>
            </div>
            <div className="lx-tiles">
              {nums.map((v, i) =>
                slots.includes(v) ? null : (
                  <Draggable key={i} id={`n${i}:${v}`} onDrop={onDrop}>
                    <div className="lx-tile">{v}</div>
                  </Draggable>
                ),
              )}
            </div>
          </>
        )}
        {phase === 'done' && <Confetti />}
      </div>
    </Act>
  )
}

/** The lift puzzle (TB p. 91). */
export function LiftPuzzle({ start = 13, moves = [4, -9], floors = 20, prompt, unit = 'floor', mover = 'lift', who = 'ravi' }: { start?: number; moves?: number[]; floors?: number; prompt?: ReactNode; unit?: string; mover?: string; who?: SpriteName }) {
  const { report } = useSlide()
  const [at, setAt] = useState(start)
  const [step, setStep] = useState(0)
  const [ans, setAns] = useState<number | null>(null)
  const chk = useCheck()
  const before = moves.reduce((f, m) => f + m, start)
  const done = step >= moves.length

  return (
    <Act more={<ActMore at={step} pages={() => { let f = start; return taskPages({ task: prompt ?? <>Kai enters the lift at Floor {start}. It goes up {moves[0]}, then down {Math.abs(moves[1])}. Which floor was he on before the lift went down to the 1st floor?</>, lines: [`Start: ${unit} ${start} || where the ${mover} begins`, ...moves.map((m) => { const was = f; f += m; return `${was} ${m > 0 ? '+' : '−'} ${Math.abs(m)} = ${f} || ${m > 0 ? `up ${m}: add` : `down ${-m}: subtract`}` }), `So the answer is *${unit} ${before}* || just before the last move`], answer: `${unit} ${before}`, check: [`${before}${[...moves].reverse().map((m) => (m > 0 ? ` − ${m}` : ` + ${-m}`)).join('')} = ${start} || work backwards to the start`] }) }} />}
      tag="thinking aloud"
      scene="class"
      prompt={
        <>
          {prompt ?? (
            <>
              Kai enters the lift at Floor {start}. It goes up {moves[0]} floors, then down {Math.abs(moves[1])} floors, then down to the 1st floor. <b>Which floor was he on just before the lift went down to the 1st floor?</b>
            </>
          )}
        </>
      }
      status={<Feedback state={chk.v} right={`Yes! ${start} → ${start + moves[0]} → ${before}.`} wrong={`Move the ${mover} one step at a time and watch.`} />}
      tools={
        <>
          <Btn
            tone="blue"
            disabled={done}
            onClick={() => {
              setAt(at + moves[step])
              setStep(step + 1)
              sfx.whoosh()
            }}
          >
            {done ? `${mover} stopped` : moves[step] > 0 ? `up ${moves[step]}` : `down ${-moves[step]}`}
          </Btn>
          <Btn tone="warn" onClick={() => (setAt(start), setStep(0), chk.reset())}>
            start again
          </Btn>
        </>
      }
    >
      <div className="lx-lift">
        <div className="lx-shaft">
          {[...Array(floors)].map((_, k) => (
            <div key={k} className="lx-shaft-floor">
              {k + 1}
            </div>
          ))}
          <div className="lx-car-lift" style={{ bottom: `${((at - 1) / floors) * 100}%`, height: `${100 / floors}%` }}>
            <Sprite name={who} size={1.4} />
          </div>
        </div>
        <div className="lx-lift-steps">
          <span className="lx-say">
            {unit[0].toUpperCase() + unit.slice(1)} now: <b>{at}</b>
          </span>
          <span className="lx-say">Which {unit}? Tap it:</span>
          <NumberPad value={ans} onChange={(v) => (setAns(v), chk.reset())} min={1} max={floors} />
          <Btn tone="go" big disabled={ans === null} onClick={() => chk.check(ans === before) && report(1)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}


/** Find out more for a position question: start at the right end, then count one at a time. */
function positionPages(q: PosQ, line: Person[], front: 'left' | 'right', title: ReactNode) {
  const side = q.from === 'front' ? front : q.from
  const order = side === 'left' ? line : [...line].reverse()
  const target = q.kind === 'tap' ? order[q.answer - 1] : line[q.answer]
  const n = order.indexOf(target) + 1
  const count = order.slice(0, n).map((p, i) => (i === n - 1 ? `*${ordShort(i + 1)} ${p.name}*` : `${ordShort(i + 1)} ${p.name}`)).join(', ')
  const how = [`Start at the ${side} || ${q.from === 'front' ? `the front of the line is on the ${side}` : `the question says from the ${side}`}`, `${count} || count one at a time, touching each one`]
  const opts = q.kind === 'tap' ? line.map((p) => p.name) : [...new Set([n - 1, n, n + 1, n + 2].filter((k) => k >= 1 && k <= line.length))].slice(0, 3).map(ordShort)
  const answer = q.kind === 'tap' ? line.indexOf(target) : opts.indexOf(ordShort(n))
  return actPages({ intro: title, visual: <div className="lx-line-row">{line.map((p) => <Sprite key={p.name} name={p.sprite} size={3} />)}</div>, qs: [{ ask: q.ask, options: opts, answer, how }], i: 0 })
}
