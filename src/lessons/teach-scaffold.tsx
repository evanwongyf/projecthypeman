import { Fragment, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import './teach-scaffold.css'
import { md } from './teach'
import { sfx } from './sfx'
import { CAST, Sprite, type CastId } from './pixel'
import { SCAFFOLDS } from './scaffold-all'

/**
 * Find out more: a walk-through behind every quiz, true-or-false and matching
 * slide in the teaching part. It opens over the slide and takes the class
 * through the question one press at a time:
 *
 *   Quiz       read the question → work it out → check every option
 *   TrueFalse  read the statement → check it → why true, why false
 *   Match      how to match → every pair and why it belongs together
 *
 * The words come from scaffold-*.ts, keyed "deck/slide". A question without
 * written help still gets the read-through, the clue and the answer.
 */

/** Help for one quiz question: working lines, a line per option, and what to find. */
export type QuizHelp = { steps: string[]; why: string[]; find?: string }
/** Help for one true-or-false statement: working lines, and the corrected statement when it is false. */
export type TFHelp = { steps: string[]; fix?: string }
/** Help for a matching slide: a reason for each pair, in the order the pairs are written. */
export type MatchHelp = { how?: string; why: string[] }

/** In the data files: quiz [steps, why per option, find?]; true or false [steps, fix?]; match [why per pair] with an optional how first, starting "how:". */
export type QuizRow = [string[], string[], string?]
export type TFRow = [string[], string?]
export type Scaffolds = Record<string, (QuizRow | TFRow)[] | string[]>

const quizHelp = (r: unknown): QuizHelp | undefined => (Array.isArray(r) && Array.isArray(r[0]) && Array.isArray(r[1]) ? { steps: r[0], why: r[1], find: r[2] } : undefined)
const tfHelp = (r: unknown): TFHelp | undefined => (Array.isArray(r) && Array.isArray(r[0]) ? { steps: r[0], fix: typeof r[1] === 'string' ? r[1] : undefined } : undefined)

/** Help written for this deck's slide, or for a slide that sits in many decks (keyed by its id alone). */
const rowsFor = (deck: string, id: string) => SCAFFOLDS[`${deck}/${id}`] ?? SCAFFOLDS[id]

export function findQuizHelp(deck: string, id: string, i: number) {
  return quizHelp(rowsFor(deck, id)?.[i])
}
export function findTFHelp(deck: string, id: string, i: number) {
  return tfHelp(rowsFor(deck, id)?.[i])
}
export function findMatchHelp(deck: string, id: string): MatchHelp | undefined {
  const rows = rowsFor(deck, id)
  if (!rows || !rows.every((r) => typeof r === 'string')) return undefined
  const list = rows as string[]
  return list[0]?.startsWith('how:') ? { how: list[0].slice(4).trim(), why: list.slice(1) } : { why: list }
}

// ---------------------------------------------------------------------------
// Reading a question: the numbers and the words that tell us what to do.
// ---------------------------------------------------------------------------

const KEYWORDS: [RegExp, string, string][] = [
  [/\b(altogether|in all|in total|total)\b/i, 'altogether', 'put the parts together'],
  [/\bsum\b/i, 'sum', 'the answer when we add'],
  [/\bhow many more\b|\bmore than\b/i, 'more than', 'compare: find the difference'],
  [/\bhow many fewer\b|\bfewer than\b|\bless than\b/i, 'fewer / less than', 'compare: the smaller one'],
  [/\bdifference\b/i, 'difference', 'bigger number minus smaller'],
  [/\b(left|remain|remaining|remainder)\b/i, 'left / remain', 'what is still there after taking away'],
  [/\b(each|every|per)\b/i, 'each', 'equal groups'],
  [/\bshare[ds]?\b|\bequally\b/i, 'share equally', 'divide into equal groups'],
  [/\btimes as (many|much|long|heavy|tall)\b|\btwice\b|\bthrice\b/i, 'times as many', 'one part repeated: multiply'],
  [/\bproduct\b/i, 'product', 'the answer when we multiply'],
  [/\bquotient\b/i, 'quotient', 'the answer when we divide'],
  [/\b(round|nearest)\b/i, 'round to the nearest', 'look at the digit just after'],
  [/\bestimate\b/i, 'estimate', 'round first, then work it out'],
  [/\bvalue of\b|\bstands for\b/i, 'value', 'the digit times its place'],
  [/\b(greatest|largest|biggest|most|greater|heavier|longer|taller)\b/i, 'greater / greatest', 'compare, then pick the bigger'],
  [/\b(smallest|least|fewest|lightest|shortest|smaller|lighter|shorter)\b/i, 'smaller / smallest', 'compare, then pick the smaller'],
  [/\bnot\b/i, 'NOT', 'careful: it asks for the opposite'],
  [/\bequivalent\b/i, 'equivalent', 'same value, different name'],
  [/\bsimplest form\b|\bsimplify\b/i, 'simplest form', 'divide top and bottom by the same number'],
  [/\b(fraction|numerator|denominator)\b/i, 'fraction', 'parts of a whole: top over bottom'],
  [/%|\bper ?cent\b/i, 'per cent', 'out of 100'],
  [/\bratio\b/i, 'ratio', 'compare amounts in units'],
  [/\baverage\b/i, 'average', 'total ÷ how many'],
  [/\barea\b/i, 'area', 'the space inside, in square units'],
  [/\bperimeter\b/i, 'perimeter', 'the distance all the way round'],
  [/\bvolume\b/i, 'volume', 'the space a solid fills, in cubic units'],
  [/\b(angle|°)\b/i, 'angle', 'the amount of turn'],
  [/\b(factor)s?\b/i, 'factor', 'divides the number exactly'],
  [/\b(multiple)s?\b/i, 'multiple', 'in the times table of the number'],
  [/\bdecimal\b/i, 'decimal', 'places after the point: tenths, hundredths'],
  [/\b(cost|costs|change|spend|spent|price)\b|\$/i, 'money', 'line up dollars and cents'],
  [/\b(minutes?|hours?|o'clock|a\.m\.|p\.m\.)\b/i, 'time', '60 minutes in 1 hour'],
]

/** Up to three key words found in the text, each with what it tells us. */
export function keyWordsIn(text: string): { word: string; mean: string }[] {
  const plain = text.replace(/\*/g, '')
  return KEYWORDS.filter(([re]) => re.test(plain))
    .slice(0, 3)
    .map(([, word, mean]) => ({ word, mean }))
}

const NUM = /(\$?\d+(?:[ ,]\d{3})*(?:\.\d+)?(?:\/\d+)?%?)/g

/** The question with its numbers marked, unless it marks its own words already. */
function marked(text: string) {
  if (text.includes('*')) return text
  return text.replace(NUM, (m) => `*${m}*`)
}

// ---------------------------------------------------------------------------
// The walk-through
// ---------------------------------------------------------------------------

type Who = 'pip' | 'bolt' | 'jessie' | 'kai'
const WHO: Record<Who, CastId> = { pip: 'pip', bolt: 'bolt', jessie: 'jessie', kai: 'ravi' }

function Say({ who, text, mood }: { who: Who; text: string; mood?: 'yay' | 'oops' }) {
  const c = CAST[WHO[who]]
  return (
    <div className={`sc-say ${mood ? `is-${mood}` : ''}`} key={text}>
      <div className="sc-say-char">
        <Sprite name={c.sprite} size={3.6} />
      </div>
      <div className="sc-say-bubble" style={{ ['--who' as string]: c.colour }}>
        <b>{c.name}</b>
        <p>{md(text)}</p>
      </div>
    </div>
  )
}

/** One page of the walk-through: a heading, its body, and how many presses it takes. */
export type ScPage = { tag: string; title: string; steps: number; body: (k: number) => ReactNode; say: (k: number) => { who: Who; text: string; mood?: 'yay' | 'oops' } }

/**
 * The walk-through over the slide. Next and back move through each page's steps,
 * then between pages; Esc or the close button goes back to the question.
 */
export function Walkthrough({ pages, onClose }: { pages: ScPage[]; onClose: () => void }) {
  const flat = useMemo(() => pages.flatMap((p, pi) => Array.from({ length: Math.max(1, p.steps) }, (_, k) => ({ pi, k }))), [pages])
  const [at, setAt] = useState(0)
  const here = flat[Math.min(at, flat.length - 1)]
  const page = pages[here.pi]
  const move = useCallback(
    (d: number) => {
      setAt((a) => {
        const n = Math.max(0, Math.min(flat.length - 1, a + d))
        if (n !== a) {
          if (flat[n].pi !== flat[a].pi) sfx.whoosh()
          else sfx.flip()
        }
        return n
      })
    },
    [flat]
  )
  // The walk-through takes the keys while it is open, so the slide underneath stays put.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key
      let used = true
      if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') {
        if (k === 'Enter' && (e.target as HTMLElement).closest('button')) return
        move(1)
      } else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') move(-1)
      else if (k === 'Escape') onClose()
      else used = false
      if (used) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [move, onClose])
  const say = page.say(here.k)
  const last = at === flat.length - 1
  return (
    <div className="sc" onPointerDown={(e) => e.stopPropagation()}>
      <div className="sc-sheet">
        <header className="sc-head">
          <span className="sc-badge">Find out more</span>
          <ol className="sc-pages">
            {pages.map((p, i) => (
              <li key={i} className={i < here.pi ? 'is-past' : i === here.pi ? 'is-now' : ''}>
                <button type="button" onClick={() => setAt(flat.findIndex((f) => f.pi === i))}>
                  <i>{i + 1}</i>
                  {p.tag}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="sc-close" onClick={onClose} title="Back to the question (Esc)">
            ✕ back to the question
          </button>
        </header>
        <h3 className="sc-title">{md(page.title)}</h3>
        <div className="sc-body" key={here.pi}>
          {page.body(here.k)}
        </div>
        <footer className="sc-foot">
          <button type="button" className="sc-nav" onClick={() => move(-1)} disabled={at === 0}>
            ◀ back
          </button>
          <Say who={say.who} text={say.text} mood={say.mood} />
          {last ? (
            <button type="button" className="sc-nav is-go" onClick={onClose}>
              done ✓
            </button>
          ) : (
            <button type="button" className="sc-nav is-go" onClick={() => move(1)}>
              next ▶
            </button>
          )}
        </footer>
      </div>
    </div>
  )
}

/** The button on a slide that opens the walk-through. */
export function MoreButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="sc-more" onClick={onClick} title="Find out more: go through the question step by step">
      <svg viewBox="0 0 20 20" aria-hidden>
        <circle cx="8.5" cy="8.5" r="5.5" />
        <path d="M12.6 12.6 L18 18" />
      </svg>
      Find out more
    </button>
  )
}

// ---------------------------------------------------------------------------
// Page bodies
// ---------------------------------------------------------------------------

const Card = ({ children, tone }: { children: ReactNode; tone?: string }) => (
  <div className="sc-card" style={tone ? { ['--tone' as string]: tone } : undefined}>
    {children}
  </div>
)

function ReadPage({ text, pic, find, clue, k }: { text: string; pic?: ReactNode; find?: string; clue?: string; k: number }) {
  const words = keyWordsIn(text)
  return (
    <div className={`sc-read ${pic ? 'has-pic' : ''}`}>
      <Card>
        <p className="sc-q">{md(marked(text))}</p>
        {pic && <div className="sc-pic">{pic}</div>}
      </Card>
      <div className="sc-notes">
        {words.length > 0 && (
          <div className={`sc-note ${k >= 0 ? 'is-in' : ''}`}>
            <span className="sc-note-tag">Key words</span>
            <ul className="sc-words">
              {words.map((w) => (
                <li key={w.word}>
                  <b>{w.word}</b>
                  <span>{w.mean}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {find && (
          <div className={`sc-note ${k >= 1 ? 'is-in' : ''}`}>
            <span className="sc-note-tag">We need to find</span>
            <p>{md(find)}</p>
          </div>
        )}
        {clue && (
          <div className={`sc-note is-clue ${k >= (find ? 2 : 1) ? 'is-in' : ''}`}>
            <span className="sc-note-tag">Clue</span>
            <p>{md(clue)}</p>
          </div>
        )}
      </div>
    </div>
  )
}

function WorkPage({ steps, answer, k }: { steps: string[]; answer?: string; k: number }) {
  return (
    <div className="sc-work">
      {steps.map((s, i) => (
        <div key={i} className={`sc-line ${i < k ? 'is-past' : i === k ? 'is-now' : 'is-next'}`}>
          <span className="sc-num">{i + 1}</span>
          <p>{md(s)}</p>
        </div>
      ))}
      {answer !== undefined && (
        <div className={`sc-answer ${k >= steps.length ? 'is-in' : ''}`}>
          <span>Answer</span>
          {md(answer)}
        </div>
      )}
    </div>
  )
}

function OptionsPage({ choices, right, why, k }: { choices: string[]; right: number; why: string[]; k: number }) {
  return (
    <div className="sc-opts" style={{ gridTemplateColumns: choices.length > 3 ? '1fr 1fr' : `repeat(${choices.length}, minmax(0, 1fr))` }}>
      {choices.map((c, i) => {
        const ok = i === right
        return (
          <div key={i} className={`sc-opt ${i <= k ? 'is-in' : ''} ${ok ? 'is-right' : 'is-wrong'}`}>
            <div className="sc-opt-head">
              <span className="sc-opt-letter">{'ABCD'[i] ?? i + 1}</span>
              <span className="sc-opt-text">{md(c)}</span>
              {i <= k && <span className="sc-opt-mark">{ok ? '✓' : '✗'}</span>}
            </div>
            <p>{md(why[i] || (ok ? 'This matches our working.' : 'This does not match our working.'))}</p>
          </div>
        )
      })}
    </div>
  )
}

// ---------------------------------------------------------------------------
// The three kinds
// ---------------------------------------------------------------------------

const plain = (s: string) => s.replace(/\*/g, '')

export function quizPages(q: { q: string; pic?: ReactNode; choices: string[]; right: number; hint: string; yes?: string }, help?: QuizHelp): ScPage[] {
  const words = keyWordsIn(q.q)
  const steps = help?.steps.length ? help.steps : [q.hint]
  const why = help?.why ?? []
  const readSteps = (words.length ? 1 : 0) + (help?.find ? 1 : 0) + 1
  const ans = q.choices[q.right]
  return [
    {
      tag: 'Read it',
      title: 'Read the question carefully',
      steps: readSteps,
      body: (k) => <ReadPage text={q.q} pic={q.pic} find={help?.find} clue={q.hint} k={k + (words.length ? 0 : 1)} />,
      say: (k) =>
        k === 0
          ? { who: 'kai', text: words.length ? 'Find the numbers and the key words first.' : 'Read it twice. Spot the numbers.' }
          : k === readSteps - 1
            ? { who: 'jessie', text: 'Here is a clue to get us started.' }
            : { who: 'kai', text: 'What does the question want us to find?' },
    },
    {
      tag: 'Work it out',
      title: 'Work it out, one step at a time',
      steps: steps.length + 1,
      body: (k) => <WorkPage steps={steps} answer={ans} k={k} />,
      say: (k) => (k >= steps.length ? { who: 'pip', text: `So the answer is ${plain(ans)}.`, mood: 'yay' } : k === 0 ? { who: 'bolt', text: 'Let us start with the first step.' } : { who: 'bolt', text: 'Next step. Follow the working.' }),
    },
    {
      tag: 'Check the options',
      title: 'Why is each option right or wrong?',
      steps: q.choices.length,
      body: (k) => <OptionsPage choices={q.choices} right={q.right} why={why} k={k} />,
      say: (k) => (k === q.right ? { who: 'pip', text: `${plain(q.choices[k])} is right!`, mood: 'yay' } : { who: 'jessie', text: `Why not ${plain(q.choices[k])}? Let us see.`, mood: 'oops' }),
    },
  ]
}

export function tfPages(it: { text: string; answer: boolean; why: string; pic?: ReactNode }, help?: TFHelp): ScPage[] {
  const steps = help?.steps.length ? help.steps : [it.why]
  const verdict = it.answer ? 'TRUE' : 'FALSE'
  return [
    {
      tag: 'Read it',
      title: 'Read the statement carefully',
      steps: 1,
      body: () => <ReadPage text={it.text} pic={it.pic} k={0} />,
      say: () => ({ who: 'kai', text: 'Is every part of it right? Read slowly.' }),
    },
    {
      tag: 'Check it',
      title: 'Check it, step by step',
      steps: steps.length + 1,
      body: (k) => <WorkPage steps={steps} answer={verdict} k={k} />,
      say: (k) => (k >= steps.length ? { who: 'pip', text: `So the statement is ${verdict.toLowerCase()}.`, mood: 'yay' } : { who: 'bolt', text: k === 0 ? 'Test it with the numbers.' : 'Keep checking.' }),
    },
    {
      tag: 'True or false?',
      title: 'Why true? Why false?',
      steps: 2,
      body: (k) => (
        <div className="sc-tf">
          {[true, false].map((v, i) => {
            const ok = v === it.answer
            return (
              <div key={String(v)} className={`sc-opt ${i <= k ? 'is-in' : ''} ${ok ? 'is-right' : 'is-wrong'}`}>
                <div className="sc-opt-head">
                  <span className="sc-opt-text">{v ? 'True' : 'False'}</span>
                  {i <= k && <span className="sc-opt-mark">{ok ? '✓' : '✗'}</span>}
                </div>
                <p>{md(ok ? it.why : v ? `It is not true. ${it.why}` : `It is not false. ${it.why}`)}</p>
                {ok && !it.answer && help?.fix && (
                  <div className="sc-fix">
                    <span>Make it true</span>
                    {md(help.fix)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ),
      say: (k) => ((k === 0) === it.answer ? { who: 'pip', text: `Yes, it is ${verdict.toLowerCase()}.`, mood: 'yay' } : { who: 'jessie', text: `It is not ${k === 0 ? 'true' : 'false'}. Here is why.`, mood: 'oops' }),
    },
  ]
}

export function matchPages(left: ReactNode[], partners: ReactNode[], hint: string, help?: MatchHelp): ScPage[] {
  const n = left.length
  const show = (x: ReactNode) => (typeof x === 'string' ? md(x) : x)
  return [
    {
      tag: 'How to match',
      title: 'How do we find the partners?',
      steps: 1,
      body: () => (
        <div className="sc-read">
          <Card>
            <div className="sc-mlist">
              {left.map((l, i) => (
                <span key={i}>{show(l)}</span>
              ))}
            </div>
          </Card>
          <div className="sc-notes">
            <div className="sc-note is-in is-clue">
              <span className="sc-note-tag">How</span>
              <p>{md(help?.how ?? hint)}</p>
            </div>
          </div>
        </div>
      ),
      say: () => ({ who: 'kai', text: 'Take one card at a time.' }),
    },
    {
      tag: 'Pair by pair',
      title: 'Each pair, and why it goes together',
      steps: n,
      body: (k) => (
        <div className="sc-pairs">
          {left.map((l, i) => (
            <div key={i} className={`sc-pair ${i <= k ? 'is-in' : ''} ${i === k ? 'is-now' : ''}`}>
              <span className="sc-pair-a">{show(l)}</span>
              <span className="sc-pair-link">→</span>
              <span className="sc-pair-b">{show(partners[i])}</span>
              <p>{md(help?.why[i] ?? '')}</p>
            </div>
          ))}
        </div>
      ),
      say: (k) => (k === n - 1 ? { who: 'pip', text: 'Every card has its partner.', mood: 'yay' } : { who: 'bolt', text: 'Here is the next pair.' }),
    },
  ]
}

/** Text with *marks* and fractions, for use outside the walk-through. */
export const Md = ({ children }: { children: string }) => <Fragment>{md(children)}</Fragment>
