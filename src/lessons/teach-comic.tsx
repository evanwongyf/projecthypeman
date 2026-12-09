import { Children, Fragment, cloneElement, isValidElement, useCallback, useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from 'react'
import './teach-comic.css'
import type { SlideDef } from './decks'
import { useSteps } from './kit'
import { sfx } from './sfx'
import { CAST, Sprite, type CastId } from './pixel'
import { md, useTeachSpot } from './teach'
import { TfBadge } from './math-text'
import { B10, FBar } from './teach-vis'
import { PixelRoom, backdropFor, type Room } from './teach-scenes'
import { MoreButton, Walkthrough, findMatchHelp, findQuizHelp, findTFHelp, matchPages, quizPages, tfPages } from './teach-scaffold'

/**
 * Comic teaching slides: the picture does the explaining, and a character says
 * one short line per panel. Panels land one press at a time, like reading a
 * comic strip, and the strip can end with a payoff: the number sentence.
 *
 *   Strip      2 to 4 panels: learn an idea, work an example, or spot an oops
 *   Cheat      the key ideas on one card, a picture and a few words each
 *   Quiz       tap an answer; a wrong one gets a hint, a right one a cheer
 *   TrueFalse  is it true? tap, then see why
 *   Match      tap one on the left, then its partner on the right
 *
 * Bubbles stay short: at most 12 words. In development a longer one warns.
 * A strip can carry an intro: one line under the title naming the method.
 * Each slide stands in a pixel-art room (teach-scenes.tsx); the title sits on a
 * white band above it.
 */

type Who = 'pip' | 'bolt' | 'jessie' | 'kai'
const WHO: Record<Who, CastId> = { pip: 'pip', bolt: 'bolt', jessie: 'jessie', kai: 'ravi' }
const MAX_WORDS = 12

function short(text: string, where: string) {
  if (import.meta.env.DEV && text.split(/\s+/).length > MAX_WORDS) console.warn(`[comic] over ${MAX_WORDS} words in ${where}: "${text}"`)
  return text
}

/**
 * Where the bubble goes follows what the line does:
 *   top    the line leads into the picture: a set-up, a question, an instruction, "look!"
 *   bottom the line reacts to the picture: an answer, a result, a mistake, a conclusion
 * left puts the speaker on the left; alternate sides across a strip. The tail
 * always points at the speaker.
 */
export type PanelOpts = { top?: boolean; left?: boolean; tag?: string; wide?: boolean }
export type Panel = { who: Who; say: string; pic: ReactNode; mark?: 'wrong' | 'right' } & PanelOpts

/** Each kind of slide has a badge and a colour. The room behind comes from where the slide sits in its deck. */
const KIND: Record<string, { label: string; tone: string }> = {
  learn: { label: 'Let’s learn', tone: '#3d7be0' },
  example: { label: 'Try this with me', tone: '#2f8a42' },
  oops: { label: 'Oops!', tone: '#e8423f' },
  remember: { label: 'Remember', tone: '#a565f0' },
  quiz: { label: 'Your turn', tone: '#ff8a1f' },
  tf: { label: 'True or false?', tone: '#e0457b' },
  match: { label: 'Match them up', tone: '#1aa39a' },
}

function Page({ kind, title, intro, room, children }: { kind: keyof typeof KIND; title: string; intro?: string; room?: Room; children: ReactNode }) {
  const k = KIND[kind]
  const spot = useTeachSpot()
  const bg = backdropFor(spot.deck || title, spot.index ?? 0)
  return (
    <div className={`cm is-${kind}`} style={{ ['--tone' as string]: k.tone }}>
      <PixelRoom room={room ?? bg.room} mood={bg.mood} />
      <div className="cm-top">
        <header className="cm-head">
          <span className="cm-kind">{k.label}</span>
          <h2>{md(title)}</h2>
        </header>
        {intro && <p className="cm-intro">{md(intro)}</p>}
      </div>
      {children}
    </div>
  )
}

export function Bubble({ who, text, head, mood, left }: { who: Who; text: string; head?: string; mood?: 'yay' | 'oops'; left?: boolean }) {
  const c = CAST[WHO[who]]
  return (
    <div className={`cm-talk ${mood ? `is-${mood}` : ''} ${left ? 'is-left' : ''}`}>
      <div className="cm-bubble" style={{ ['--who' as string]: c.colour }}>
        <b>{c.name}</b>
        {head && <strong className={`cm-verdict ${mood ? `is-${mood}` : ''}`}>{head}</strong>}
        <p>{md(text)}</p>
      </div>
      <div className="cm-char">
        <Sprite name={c.sprite} size={4.6} flip={left} />
      </div>
    </div>
  )
}

/**
 * Shrinks its picture to fit the space it is given, never enlarging it, so a
 * wide sum or a tall chart is never cut off by its panel.
 */
export function Fit({ children, className = '', grow = 1.6 }: { children: ReactNode; className?: string; grow?: number }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(1)
  useLayoutEffect(() => {
    const o = outer.current
    const n = inner.current
    if (!o || !n) return
    const fit = () => {
      const s = Math.min(grow, o.clientWidth / Math.max(1, n.offsetWidth), o.clientHeight / Math.max(1, n.offsetHeight))
      setK(Number.isFinite(s) && s > 0 ? Math.floor(s * 100) / 100 : 1)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(o)
    ro.observe(n)
    return () => ro.disconnect()
  }, [grow])
  return (
    <div className={`cm-fit ${className}`} ref={outer}>
      <div className="cm-fit-in" ref={inner} style={{ transform: k !== 1 ? `scale(${k})` : undefined }}>
        {children}
      </div>
    </div>
  )
}

/**
 * Runs md over the words inside plain elements, so fractions written "2/3"
 * stand numerator over denominator and ÷ is drawn big, wherever they appear.
 */
export function deep(node: ReactNode): ReactNode {
  if (typeof node === 'string') return md(node)
  if (typeof node === 'number') return node
  if (Array.isArray(node)) return Children.map(node, deep)
  if (isValidElement(node) && typeof node.type === 'string') {
    const el = node as ReactElement<{ children?: ReactNode }>
    return cloneElement(el, {}, Children.map(el.props.children, deep))
  }
  return node
}

/** A fraction bar with its name written as a proper fraction above it. */
export const FracBar = ({ d, shade, colour, name, w = 16 }: { d: number; shade: number; colour?: string; name?: string; w?: number }) => (
  <div className="cm-fbar">
    <span className="cm-fbar-name">{md(name ?? `${shade}/${d}`)}</span>
    <FBar d={d} shade={shade} colour={colour} w={w} />
  </div>
)

/** Pictures one above another, keeping their own widths (unlike teach.tsx's Col, which stretches bars). */
export const Stack = ({ children, gap = 0.6 }: { children: ReactNode; gap?: number }) => <div className="cm-stack" style={{ gap: `${gap}em` }}>{children}</div>

/** A burst of confetti from the middle of its parent. Change the key to fire again. */
const CONFETTI = ['#e8423f', '#3d7be0', '#2f8a42', '#ff8a1f', '#ffd23f', '#a565f0', '#ff8fb8']
export const Confetti = () => (
  <div className="cm-confetti" aria-hidden>
    {Array.from({ length: 18 }, (_, i) => (
      <i key={i} style={{ ['--a' as string]: `${i * 20 + (i % 3) * 7}deg`, ['--d' as string]: `${5 + (i % 4) * 1.6}em`, background: CONFETTI[i % CONFETTI.length], animationDelay: `${(i % 5) * 0.03}s` }} />
    ))}
  </div>
)

export function Strip({ id, kind, title, intro, problem, panels, payoff, room }: { id: string; kind: 'learn' | 'example' | 'oops'; title: string; intro?: string; problem?: string; panels: Panel[]; payoff?: ReactNode; room?: Room }) {
  const steps = panels.length + (payoff ? 1 : 0)
  const [k] = useSteps(steps, {
    onMove: (n) => (n >= panels.length ? sfx.win() : panels[n].mark === 'wrong' ? sfx.no() : panels[n].mark === 'right' ? sfx.yes() : sfx.flip()),
  })
  return (
    <Page kind={kind} title={title} intro={intro} room={room}>
      {problem && (
        <div className="cm-problem">
          <span className="cm-problem-tag">Question</span>
          {md(problem)}
        </div>
      )}
      <div className="cm-strip" data-n={panels.length} style={{ gridTemplateColumns: panels.map((p) => (p.wide ? 'minmax(0, 1.6fr)' : 'minmax(0, 1fr)')).join(' ') }}>
        {panels.map((p, i) => {
          const say = short(p.say, `${id} panel ${i + 1}`)
          if (i > k)
            return (
              <div key={i} className="cm-panel is-next">
                <span>{i + 1}</span>
              </div>
            )
          const talk = <Bubble who={p.who} text={say} left={p.left} mood={p.mark === 'wrong' ? 'oops' : p.mark === 'right' ? 'yay' : undefined} />
          return (
            <div key={i} className={`cm-panel ${i === k && k < panels.length ? 'is-now' : ''} ${p.mark ? `is-${p.mark}` : ''} ${p.top ? 'is-top' : ''}`}>
              <span className="cm-num">{i + 1}</span>
              {p.top && talk}
              {p.tag && <span className="cm-tag">{md(p.tag)}</span>}
              <Fit className="cm-pic">{p.pic}</Fit>
              {!p.top && talk}
              {p.mark && (
                <span className="cm-stamp">
                  {p.mark === 'wrong' ? '✗' : '✓'}
                  {p.mark === 'right' && <Confetti />}
                </span>
              )}
            </div>
          )
        })}
      </div>
      {payoff && <div className={`cm-payoff ${k >= panels.length ? 'is-in' : ''}`}>{deep(payoff)}</div>}
    </Page>
  )
}

export type Card = { pic: ReactNode; text: string }

export function Cheat({ title, cards, who = 'kai', say, room }: { title: string; cards: Card[]; who?: Who; say: string; room?: Room }) {
  const [k] = useSteps(cards.length, { onMove: () => sfx.blip() })
  return (
    <Page kind="remember" title={title} room={room}>
      <div className="cm-cards" style={{ gridTemplateColumns: `repeat(${cards.length}, minmax(0, 1fr))` }}>
        {cards.map((c, i) => (
          <div key={i} className={`cm-card ${i <= k ? 'is-in' : ''}`}>
            <Fit className="cm-card-pic">{c.pic}</Fit>
            <p>{md(c.text)}</p>
          </div>
        ))}
      </div>
      <div className="cm-foot">{k === cards.length - 1 && <Bubble who={who} text={short(say, title)} mood="yay" />}</div>
    </Page>
  )
}

export type QuizQ = { q: string; pic?: ReactNode; choices: string[]; right: number; hint: string; yes?: string }

const CHEERS = ['Yes! Well done!', 'Spot on!', 'You got it!', 'Brilliant!']

export function Quiz({ id = '', qs, room }: { id?: string; qs: QuizQ[]; room?: Room }) {
  const [more, setMore] = useState(false)
  const [k] = useSteps(qs.length, { onMove: () => sfx.flip(), hold: () => more })
  const spot = useTeachSpot()
  const [tries, setTries] = useState<Record<number, number[]>>({})
  const q = qs[k]
  const tried = tries[k] ?? []
  const got = tried.includes(q.right)
  const lastWrong = !got && tried.length > 0
  const pick = (c: number) => {
    if (got || tried.includes(c)) return
    if (c === q.right) sfx.win()
    else sfx.no()
    setTries((t) => ({ ...t, [k]: [...(t[k] ?? []), c] }))
  }
  return (
    <Page kind="quiz" title="Tap the right answer" room={room}>
      <div className="cm-qbar">
        <Dots n={qs.length} at={k} done={got} />
        <MoreButton onClick={() => setMore(true)} />
      </div>
      <div className="cm-quiz" key={k}>
        <div className="cm-q">
          <p>{md(q.q)}</p>
          {q.pic && <Fit className="cm-q-pic">{q.pic}</Fit>}
        </div>
        <div className="cm-choices">
          {q.choices.map((c, i) => {
            const state = tried.includes(i) ? (i === q.right ? 'is-right' : 'is-wrong') : ''
            return (
              <button type="button" key={i} className={`cm-choice ${state}`} onClick={() => pick(i)} disabled={got && i !== q.right}>
                {md(c)}
                {state === 'is-right' && <Confetti />}
              </button>
            )
          })}
        </div>
      </div>
      <div className="cm-foot">
        {got ? (
          <Bubble key={`y${k}`} who="pip" text={q.yes ?? CHEERS[k % CHEERS.length]} mood="yay" />
        ) : lastWrong ? (
          <Bubble key={`h${k}-${tried.length}`} who="jessie" text={short(q.hint, `quiz ${k + 1}`)} mood="oops" />
        ) : (
          <Bubble key={`t${k}`} who="kai" text="Think first, then tap!" />
        )}
      </div>
      {more && <Walkthrough key={k} pages={quizPages(q, findQuizHelp(spot.deck, id, k))} onClose={() => setMore(false)} />}
    </Page>
  )
}

const Dots = ({ n, at, done }: { n: number; at: number; done: boolean }) => (
  <div className="cm-dots">
    {Array.from({ length: n }, (_, i) => (
      <i key={i} className={i < at ? 'is-done' : i === at ? (done ? 'is-done' : 'is-now') : ''} />
    ))}
  </div>
)

export type TF = { text: string; answer: boolean; why: string; pic?: ReactNode }

export function TrueFalse({ id = '', title, items, room }: { id?: string; title: string; items: TF[]; room?: Room }) {
  const [more, setMore] = useState(false)
  const [k] = useSteps(items.length, { onMove: () => sfx.flip(), hold: () => more })
  const spot = useTeachSpot()
  const [picked, setPicked] = useState<Record<number, boolean>>({})
  const it = items[k]
  const p = picked[k]
  const answered = p !== undefined
  const right = p === it.answer
  const pick = (v: boolean) => {
    if (answered) return
    if (v === it.answer) sfx.win()
    else sfx.no()
    setPicked((s) => ({ ...s, [k]: v }))
  }
  const state = (v: boolean) => (!answered ? '' : v === it.answer ? 'is-right' : v === p ? 'is-wrong' : 'is-off')
  return (
    <Page kind="tf" title={title} room={room}>
      <div className="cm-qbar">
        <Dots n={items.length} at={k} done={answered} />
        <MoreButton onClick={() => setMore(true)} />
      </div>
      <div className="cm-tf" key={k}>
        <div className="cm-tf-card">
          <p>{md(it.text)}</p>
          {it.pic && <Fit className="cm-q-pic">{it.pic}</Fit>}
          {answered && <span className={`cm-tf-stamp ${it.answer ? 'is-true' : 'is-false'}`}>{it.answer ? 'TRUE' : 'FALSE'}</span>}
        </div>
        <div className="cm-tf-btns">
          <button type="button" className={`cm-tf-btn is-t ${state(true)}`} onClick={() => pick(true)}>
            <TfBadge value />
            True{answered && right && p === true && <Confetti />}
          </button>
          <button type="button" className={`cm-tf-btn is-f ${state(false)}`} onClick={() => pick(false)}>
            <TfBadge value={false} />
            False{answered && right && p === false && <Confetti />}
          </button>
        </div>
      </div>
      <div className="cm-foot">
        {answered ? (
          <Bubble
            key={`a${k}`}
            who={right ? 'pip' : 'jessie'}
            head={right ? `Yes! It is ${it.answer ? 'true' : 'false'}.` : `Oops! It is actually ${it.answer ? 'true' : 'false'}.`}
            text={short(it.why, `tf ${k + 1}`)}
            mood={right ? 'yay' : 'oops'}
          />
        ) : (
          <Bubble key={`t${k}`} who="bolt" text="True or false? Decide, then tap." />
        )}
      </div>
      {more && <Walkthrough key={k} pages={tfPages(it, findTFHelp(spot.deck, id, k))} onClose={() => setMore(false)} />}
    </Page>
  )
}

/** Tap a card on the left, then its partner on the right. right is shown in the order given; pairs[i] is the right index for left i. */
export function Match({ id = '', title, intro, left, right, pairs, hint = 'Look again carefully.', room }: { id?: string; title: string; intro?: string; left: ReactNode[]; right: ReactNode[]; pairs: number[]; hint?: string; room?: Room }) {
  const [more, setMore] = useState(false)
  const spot = useTeachSpot()
  const [sel, setSel] = useState<{ l?: number; r?: number }>({})
  const [done, setDone] = useState<Record<number, number>>({})
  // What the last pair did: a hit or a miss. The next tap starts a new try and clears it.
  const [fb, setFb] = useState<{ hit: boolean; l: number; r: number; n: number } | null>(null)
  const box = useRef<HTMLDivElement>(null)
  const ls = useRef<(HTMLButtonElement | null)[]>([])
  const rs = useRef<(HTMLButtonElement | null)[]>([])
  const [lines, setLines] = useState<{ x1: number; y1: number; x2: number; y2: number; c: string }[]>([])
  const all = Object.keys(done).length === left.length

  const measure = useCallback(() => {
    const b = box.current?.getBoundingClientRect()
    if (!b) return
    setLines(
      Object.entries(done).map(([l, r], i) => {
        const a = ls.current[+l]!.getBoundingClientRect()
        const c = rs.current[r]!.getBoundingClientRect()
        return { x1: a.right - b.left, y1: a.top + a.height / 2 - b.top, x2: c.left - b.left, y2: c.top + c.height / 2 - b.top, c: CONFETTI[i % CONFETTI.length] }
      })
    )
  }, [done])
  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [measure])

  const tryPair = (l?: number, r?: number) => {
    if (l === undefined || r === undefined) {
      sfx.tap()
      setFb(null)
      return setSel({ l, r })
    }
    setSel({})
    const hit = pairs[l] === r
    setFb((f) => ({ hit, l, r, n: (f?.n ?? 0) + 1 }))
    if (hit) {
      const next = { ...done, [l]: r }
      setDone(next)
      if (Object.keys(next).length === left.length) sfx.win()
      else sfx.yes()
    } else sfx.no()
  }
  const miss = fb && !fb.hit ? fb : null
  // Name both cards in the feedback when they are words; pictures get a plain line.
  const both = (l: number, r: number) => typeof left[l] === 'string' && typeof right[r] === 'string'
  const one = sel.l !== undefined || sel.r !== undefined
  const taken = new Set(Object.values(done))
  return (
    <Page kind="match" title={title} intro={intro} room={room}>
      <div className="cm-match-wrap">
      <MoreButton onClick={() => setMore(true)} />
      <div className="cm-match" ref={box}>
        <svg className="cm-match-lines" aria-hidden>
          {lines.map((l, i) => (
            <path key={i} d={`M${l.x1} ${l.y1} C ${(l.x1 + l.x2) / 2} ${l.y1}, ${(l.x1 + l.x2) / 2} ${l.y2}, ${l.x2} ${l.y2}`} stroke={l.c} />
          ))}
        </svg>
        <div className="cm-match-col">
          {left.map((x, i) => (
            <button
              type="button"
              key={`${i}-${miss && miss.l === i ? miss.n : 0}`}
              ref={(el) => {
                ls.current[i] = el
              }}
              className={`cm-mcard ${done[i] !== undefined ? 'is-done' : ''} ${sel.l === i ? 'is-sel' : ''} ${miss && miss.l === i ? 'is-miss' : ''}`}
              onClick={() => done[i] === undefined && tryPair(i, sel.r)}
            >
              {typeof x === 'string' ? md(x) : x}
            </button>
          ))}
        </div>
        <div className="cm-match-col">
          {right.map((x, i) => (
            <button
              type="button"
              key={`${i}-${miss && miss.r === i ? miss.n : 0}`}
              ref={(el) => {
                rs.current[i] = el
              }}
              className={`cm-mcard is-r ${taken.has(i) ? 'is-done' : ''} ${sel.r === i ? 'is-sel' : ''} ${miss && miss.r === i ? 'is-miss' : ''}`}
              onClick={() => !taken.has(i) && tryPair(sel.l, i)}
            >
              {typeof x === 'string' ? md(x) : x}
            </button>
          ))}
        </div>
        {all && <Confetti />}
      </div>
      </div>
      <div className="cm-foot">
        {all ? (
          <Bubble key="all" who="pip" text="Every number has its partner." head="All matched! Brilliant!" mood="yay" />
        ) : one ? (
          <Bubble key="one" who="kai" text={sel.l !== undefined ? 'Now tap its partner on the right.' : 'Now tap its partner on the left.'} />
        ) : fb?.hit ? (
          <Bubble key={`hit${fb.n}`} who="pip" head="Yes! That’s a pair." text={both(fb.l, fb.r) ? `${left[fb.l]} goes with ${right[fb.r]}.` : 'Those two go together.'} mood="yay" />
        ) : miss ? (
          <Bubble key={`miss${miss.n}`} who="jessie" head="Not a pair. Try again!" text={both(miss.l, miss.r) ? `${left[miss.l]} does not go with ${right[miss.r]}. ${hint}` : hint} mood="oops" />
        ) : (
          <Bubble key="start" who="kai" text="Tap one on the left, then its partner." />
        )}
      </div>
      {more && <Walkthrough pages={matchPages(left, left.map((_, i) => right[pairs[i]]), hint, findMatchHelp(spot.deck, id))} onClose={() => setMore(false)} />}
    </Page>
  )
}

// ---------------------------------------------------------------------------
// Pictures
// ---------------------------------------------------------------------------

export const PLACES = [
  { key: 'Th', name: 'Thousands', colour: '#e8423f' },
  { key: 'H', name: 'Hundreds', colour: '#3d7be0' },
  { key: 'T', name: 'Tens', colour: '#2f8a42' },
  { key: 'O', name: 'Ones', colour: '#ff8a1f' },
]
/** The places for charts and numbers, with ten thousands in front for 5-digit numbers. */
const PLACES5 = [{ key: 'TTh', name: 'Ten thousands', colour: '#9b51e0' }, ...PLACES]

/** One base-ten block, small, for labels: a cube, a flat, a rod or a unit. */
function Glyph({ place, colour }: { place: number; colour: string }) {
  const s = { stroke: '#1d2238', strokeWidth: 1.4 }
  return (
    <svg viewBox="0 0 26 26" className="cm-glyph">
      {place === 0 && (
        <g {...s}>
          <path d="M3 9 l6 -6 h14 l-6 6 z" fill="#fff" fillOpacity={0.55} />
          <path d="M17 9 l6 -6 v14 l-6 6 z" fill={colour} fillOpacity={0.7} />
          <rect x={3} y={9} width={14} height={14} fill={colour} />
        </g>
      )}
      {place === 1 && <rect x={4} y={4} width={18} height={18} fill={colour} {...s} />}
      {place === 2 && <rect x={10.5} y={2} width={5} height={22} fill={colour} {...s} />}
      {place === 3 && <rect x={9.5} y={9.5} width={7} height={7} fill={colour} {...s} />}
    </svg>
  )
}

/**
 * A place-value chart. '' is an empty place, which blinks. glow lights a place
 * (a zero placeholder); hi rings one place. values adds each digit's value
 * underneath; notes adds a word under a place; counts shows the blocks that
 * came in from above, with an arrow into each place.
 */
export function PlaceChart({
  digits,
  glow = [],
  hi,
  values,
  notes,
  counts,
  abbr,
  size = 1,
}: {
  digits: (string | number)[]
  glow?: number[]
  hi?: number
  values?: boolean
  notes?: (string | undefined)[]
  counts?: boolean
  abbr?: boolean
  size?: number
}) {
  const places = PLACES5.slice(PLACES5.length - digits.length)
  return (
    <div className="cm-chart" style={{ fontSize: `${size}em` }}>
      {places.map((p, i) => {
        const d = String(digits[i])
        const v = Number(d) * 10 ** (digits.length - 1 - i)
        const worth = d === '' ? '' : v >= 10000 ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(v)
        return (
          <div key={p.key} className={`cm-col ${hi === i ? 'is-hi' : ''} ${hi !== undefined && hi !== i ? 'is-dim' : ''}`} style={{ ['--c' as string]: p.colour }}>
            {counts && (
              <span className="cm-count" style={{ animationDelay: `${i * 0.25}s` }}>
                <span>
                  {d || 0}×<Glyph place={PLACES.indexOf(p)} colour={p.colour} />
                </span>
                <i>↓</i>
              </span>
            )}
            <span className="cm-col-head">{abbr ? p.key : p.name}</span>
            <span className={`cm-col-box ${d === '' ? 'is-empty' : ''} ${glow.includes(i) ? 'is-glow' : ''}`}>
              {d !== '' && (
                <b key={d} style={{ animationDelay: `${(counts ? 0.4 : 0) + i * 0.18}s` }}>
                  {d}
                </b>
              )}
            </span>
            {values && (
              <span className="cm-worth" style={{ animationDelay: `${0.5 + i * 0.35}s` }}>
                {worth}
              </span>
            )}
            {notes?.[i] && (
              <span className="cm-col-note" style={{ animationDelay: `${0.6 + i * 0.2}s` }}>
                {notes[i]}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** A big number with one digit pointed at, coloured by its place. */
export function BigNum({ n, point, label, size = 1 }: { n: string; point?: number; label?: string; size?: number }) {
  const places = PLACES5.slice(PLACES5.length - n.length)
  return (
    <div className="cm-big" style={{ fontSize: `${size}em` }}>
      {n.split('').map((d, i) => (
        <span key={i} className={i === point ? 'is-point' : point !== undefined ? 'is-dim' : ''} style={{ color: places[i].colour }}>
          {d}
          {i === point && (
            <i className="cm-arrow">
              ▲{label && <em style={{ background: places[i].colour }}>{label}</em>}
            </i>
          )}
        </span>
      ))}
    </div>
  )
}

/** A number broken into the values of its digits, each digit with an arrow down to its value. */
export function Expand({ n, size = 1 }: { n: string; size?: number }) {
  const places = PLACES5.slice(PLACES5.length - n.length)
  const ds = n.split('')
  // Odd columns hold a place; the even columns between hold the plus signs.
  const col = (i: number) => ({ gridColumn: 2 * i + 1 })
  return (
    <div className="cm-expand" style={{ fontSize: `${size}em`, gridTemplateColumns: `repeat(${ds.length - 1}, auto 1.2em) auto` }}>
      {ds.map((d, i) => (
        <b key={`d${i}`} className="cm-x-digit" style={{ ...col(i), gridRow: 1, color: places[i].colour }}>
          {d}
        </b>
      ))}
      {ds.map((_, i) => (
        <i key={`a${i}`} className="cm-x-arrow" style={{ ...col(i), gridRow: 2, color: places[i].colour, animationDelay: `${0.2 + i * 0.35}s` }}>
          ↓
        </i>
      ))}
      {ds.map((d, i) => (
        <Fragment key={`v${i}`}>
          {i > 0 && (
            <span className="cm-x-plus" style={{ gridColumn: 2 * i, gridRow: 3, animationDelay: `${0.45 + i * 0.35}s` }}>
              +
            </span>
          )}
          <span className="cm-x-val" style={{ ...col(i), gridRow: 3, color: places[i].colour, animationDelay: `${0.45 + i * 0.35}s` }}>
            {Number(d) * 10 ** (ds.length - 1 - i)}
          </span>
        </Fragment>
      ))}
    </div>
  )
}

/** A number read aloud in chunks: each chunk of digits over its words, lighting up in turn. */
export function ReadOut({ chunks, size = 1 }: { chunks: { digits: string; words: string; place: number }[]; size?: number }) {
  return (
    <div className="cm-read" style={{ fontSize: `${size}em` }}>
      {chunks.map((c, i) => (
        <div key={i} className="cm-read-chunk" style={{ ['--c' as string]: PLACES[c.place].colour, animationDelay: `${i * 0.6}s` }}>
          <b>{c.digits}</b>
          <span>{c.words}</span>
        </div>
      ))}
    </div>
  )
}

/** Base-ten blocks sorted by place: one box per place, in the place's colour, with how many. places shows only the last 2 or 3 places (tens and ones; hundreds, tens and ones). */
export function Blocks({ th = 0, h = 0, t = 0, o = 0, size = 1, places = 4 }: { th?: number; h?: number; t?: number; o?: number; size?: number; places?: number }) {
  const kinds = [
    { n: th, el: <B10 th={th} colour={PLACES[0].colour} size={0.9} /> },
    { n: h, el: <B10 h={h} colour={PLACES[1].colour} size={0.9} /> },
    { n: t, el: <B10 t={t} colour={PLACES[2].colour} size={0.9} /> },
    { n: o, el: <Units n={o} colour={PLACES[3].colour} /> },
  ]
  const from = 4 - places
  return (
    <div className="cm-blocks" style={{ fontSize: `${size}em`, ...(places < 4 ? { width: `${places * 11}em`, gridTemplateColumns: `repeat(${places}, 1fr)` } : {}) }}>
      {kinds.slice(from).map((k, j) => {
        const i = j + from
        return (
          <div key={i} className={`cm-blocks-box ${k.n ? '' : 'is-none'}`} style={{ ['--c' as string]: PLACES[i].colour, animationDelay: `${j * 0.2}s` }}>
            <span className="cm-blocks-n">{k.n}</span>
            <div className="cm-blocks-pic">{k.n ? k.el : <i>none</i>}</div>
            <span className="cm-blocks-name">{PLACES[i].name.toLowerCase()}</span>
          </div>
        )
      })}
    </div>
  )
}

/** Ones cubes drawn big, in rows of 5, so a few ones are as easy to see as the rods beside them. */
const Units = ({ n, colour }: { n: number; colour: string }) => (
  <svg viewBox={`0 0 ${Math.min(n, 5) * 14 + 2} ${Math.ceil(n / 5) * 14 + 2}`} style={{ height: `${Math.min(1, Math.ceil(n / 5) / 3) * 100}%`, maxHeight: '100%' }}>
    {[...Array(n)].map((_, i) => (
      <rect key={i} x={1 + (i % 5) * 14} y={1 + Math.floor(i / 5) * 14} width={11} height={11} fill={colour} stroke="#1d2238" strokeWidth={1.4} />
    ))}
  </svg>
)

/** A sign over a pile of things: the story's number. */
export function Sign({ text, sprite = 'gem', size = 1 }: { text: string; sprite?: Parameters<typeof Sprite>[0]['name']; size?: number }) {
  return (
    <div className="cm-sign" style={{ fontSize: `${size}em` }}>
      <div className="cm-sign-board">{text}</div>
      <div className="cm-sign-pile">
        {[0, 1, 2, 3, 4].map((i) => (
          <Sprite key={i} name={sprite} size={2.2} style={{ animationDelay: `${0.3 + i * 0.12}s` }} className="cm-pop" />
        ))}
      </div>
    </div>
  )
}

/** A wrong answer, scribbled and struck out. */
export const Scrawl = ({ children, note }: { children: ReactNode; note?: string }) => (
  <div className="cm-scrawl-wrap">
    <div className="cm-scrawl">{deep(children)}</div>
    {note && <span className="cm-scrawl-note">{md(note)}</span>}
  </div>
)

/** Coloured words, one per place, for a payoff line. */
export const PlaceWords = () => (
  <span className="cm-pwords">
    {PLACES.map((p, i) => (
      <Fragment key={p.key}>
        {i > 0 && ' · '}
        <b style={{ color: p.colour }}>{p.name.toLowerCase()}</b>
      </Fragment>
    ))}
  </span>
)

// ---------------------------------------------------------------------------
// Builders
// ---------------------------------------------------------------------------

const slide = (id: string, title: string, render: () => ReactNode, notes?: string[]): SlideDef => ({ id: `t-${id}`, title, ref: 'Teach', render, notes })

/** A panel: [who, says, picture, mark?, options?]. */
type P = [Who, string, ReactNode, ('wrong' | 'right' | null)?, PanelOpts?]
const panels = (ps: P[]): Panel[] => ps.map(([who, say, pic, mark, o]) => ({ who, say, pic, mark: mark ?? undefined, ...o }))
type StripOpts = { intro?: string; payoff?: ReactNode; notes?: string[]; room?: Room }

/** The learn and example slides, so extra teaching can go after the last of them. */
export const STRIPS = new WeakMap<SlideDef, 'learn' | 'example'>()
const strip = (def: SlideDef, kind: 'learn' | 'example' = 'learn') => (STRIPS.set(def, kind), def)

export const learn = (id: string, title: string, ps: P[], o: StripOpts = {}) =>
  strip(slide(id, title, () => <Strip id={id} kind="learn" title={title} intro={o.intro} panels={panels(ps)} payoff={o.payoff} room={o.room} />, o.notes))

export const example = (id: string, title: string, problem: string, ps: P[], o: StripOpts = {}) =>
  strip(slide(id, title, () => <Strip id={id} kind="example" title={title} intro={o.intro} problem={problem} panels={panels(ps)} payoff={o.payoff} room={o.room} />, o.notes), 'example')

export const cheat = (id: string, title: string, cards: [ReactNode, string][], say: string, room?: Room) =>
  slide(id, title, () => <Cheat title={title} cards={cards.map(([pic, text]) => ({ pic, text }))} say={say} room={room} />)

/** What each question slide was built from, so tools can read the questions back. */
export const SOURCE = new WeakMap<SlideDef, { kind: 'quiz' | 'tf' | 'match'; id: string; data: unknown }>()
const source = (def: SlideDef, kind: 'quiz' | 'tf' | 'match', id: string, data: unknown) => (SOURCE.set(def, { kind, id, data }), def)

/** Tap-to-answer questions: [question, choices, right index, hint, picture?]. */
export const quiz = (id: string, qs: [string, string[], number, string, ReactNode?][], room?: Room) =>
  source(slide(id, 'Your turn', () => <Quiz id={id} room={room} qs={qs.map(([q, choices, right, hint, pic]) => ({ q, choices, right, hint, pic }))} />), 'quiz', id, qs)

/** True or false: [statement, answer, why, picture?]. */
export const truefalse = (id: string, title: string, items: [string, boolean, string, ReactNode?][], room?: Room) =>
  source(slide(id, title, () => <TrueFalse id={id} title={title} room={room} items={items.map(([text, answer, why, pic]) => ({ text, answer, why, pic }))} />), 'tf', id, items)

/** Matching: pairs as [left, right]; order shuffles the right column (order[i] = which pair sits at row i). */
export const match = (id: string, title: string, pairs: [ReactNode, ReactNode][], order: number[], intro?: string, hint?: string, room?: Room) => {
  const right = order.map((p) => pairs[p][1])
  const at = pairs.map((_, p) => order.indexOf(p))
  return source(slide(id, title, () => <Match id={id} title={title} intro={intro} hint={hint} room={room} left={pairs.map((p) => p[0])} right={right} pairs={at} />), 'match', id, { pairs, intro, hint })
}
