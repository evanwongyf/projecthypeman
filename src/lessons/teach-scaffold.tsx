import { Fragment, isValidElement, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './teach-scaffold.css'
import { md } from './teach'
import { sfx } from './sfx'
import { CAST, Sprite, type CastId } from './pixel'
import { SCAFFOLDS } from './scaffold-all'
import { PICS } from './scaffold-pics'
import { Frac, TfBadge, tfOption } from './math-text'

/**
 * Find out more: a walk-through behind every quiz, true-or-false and matching
 * slide in the teaching part. It opens over the slide and takes the class
 * through the question one press at a time:
 *
 *   Quiz       read the question → (look at the picture) → work it out → check every option
 *   TrueFalse  read the statement → (look at the picture) → check it → why true, why false
 *   Match      how to match → every pair and why it belongs together
 *
 * After the first page the question, and its picture, stays beside every page,
 * so nobody has to remember it. Each line of working shows its reason beside it
 * in brackets. The words come from scaffold-*.ts, keyed "deck/slide"; what each
 * picture shows comes from scaffold-pics.ts. A question without written help
 * still gets the read-through, the clue and the answer.
 */

/** Help for one quiz question: working lines, a line per option, and what to find. */
export type QuizHelp = { steps: string[]; why: string[]; find?: string; look?: string[] }
/** Help for one true-or-false statement: working lines, the corrected statement when it is false, and what its picture shows. */
export type TFHelp = { steps: string[]; fix?: string; look?: string[] }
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

/** What the question's picture shows, line by line. */
const lookFor = (deck: string, id: string, i: number) => PICS[`${deck}/${id}#${i}`]

export function findQuizHelp(deck: string, id: string, i: number): QuizHelp | undefined {
  const h = quizHelp(rowsFor(deck, id)?.[i])
  const look = lookFor(deck, id, i)
  return look ? { steps: [], why: [], ...h, look } : h
}
export function findTFHelp(deck: string, id: string, i: number): TFHelp | undefined {
  const h = tfHelp(rowsFor(deck, id)?.[i])
  const look = lookFor(deck, id, i)
  return look ? { steps: [], ...h, look } : h
}

// ---------------------------------------------------------------------------
// Working lines: the working, with its reason beside it in brackets.
// ---------------------------------------------------------------------------

/** One line of working: the maths, and why we do it. Either part can be empty. */
export type WorkLine = { work: string; why: string }

/** True when a piece of text is working (sums, numbers, measures) rather than words. */
function isMath(c: string) {
  const t = c.replace(/\*/g, '').trim()
  if (!/\d/.test(t) && !/^[=≈→]/.test(t)) return false
  if (/[=≈→]/.test(t)) return true
  if (/\d(?:[°%¢]|\s?(?:cm|mm|km|m|kg|g|ml|ℓ|h|min|s)\b)?[²³]?\s*[×÷+−<>:]\s*[$\d(]/.test(t) || /[×÷]\s*\d/.test(t)) return true
  if (/^[\d\s,./$%°…ℓ¢\-–]+(cm|m|km|g|kg|ml|ℓ|cm²|m²|cm³|m³|h|min|s)?$/.test(t)) return true
  if (/^([\d$][^,]{0,12})(,\s*[\d$][^,]{0,12}){2,}/.test(t)) return true
  return false
}

const ANSWER_WORD = /\b(answer|total|altogether|result|sum|difference|product|quotient)\b/i

/** One written step as lines. "work || why" is taken as written; otherwise reasons go beside the working that follows them. */
function stepLines(step: string): WorkLine[] {
  if (step.includes('||')) {
    const [work, why] = step.split('||')
    return [{ work: work.trim(), why: (why ?? '').trim() }]
  }
  const s = step.trim().replace(/\.$/, '')
  const parts = s.split(/(?<=[A-Za-z*)?!°])\.\s+(?=[A-Z0-9*$=∠△])|(?<=\d)\.\s+(?=[A-Z∠△])/)
  const out: WorkLine[] = []
  let why: string[] = []
  let worked = false
  for (const raw of parts) {
    const p = raw.trim()
    const label = p.match(/^([^:=]{2,48}):\s+(.+)$/)
    const so = p.match(/^(So|Then|Now|And)\s+(.*)$/)
    const is = p.match(/^(.*?)\s+(?:is|are|makes?|equals?)\s+(.+)$/)
    let work: string | null = null
    let name: string | null = null
    if (label && isMath(label[2]) && !isMath(label[1])) {
      name = label[1]
      work = label[2]
    } else if (so && isMath(so[2])) work = so[2]
    else if (isMath(p)) work = p
    else if (is && ANSWER_WORD.test(is[1]) && isMath(is[2])) {
      name = is[1]
      work = is[2]
    }
    if (work !== null) {
      out.push({ work, why: [...why, name].filter(Boolean).join('. ') })
      why = []
      worked = true
    } else if (worked && out[out.length - 1].work && out[out.length - 1].why.length + p.length < 70) {
      // Words straight after a line of working explain it: they go in its brackets.
      const last = out[out.length - 1]
      last.why = last.why ? `${last.why}: ${lower(p)}` : p
    } else if (worked) out.push({ work: '', why: p })
    else why.push(p)
  }
  if (why.length) out.push({ work: '', why: why.join('. ') })
  return out
}

/** Written steps as working lines. A step that only gives a reason goes beside the next step when that step is only working. */
export function workLines(steps: string[]): WorkLine[] {
  const all = steps.map(stepLines)
  const out: WorkLine[] = []
  all.forEach((cur, i) => {
    const next = all[i + 1]
    if (cur.length === 1 && !cur[0].work && next?.[0]?.work && !next[0].why) next[0].why = cur[0].why
    else out.push(...cur)
  })
  // "= 115°" never stands alone: it carries on the working before it.
  const lines: WorkLine[] = []
  for (const l of out) {
    const prev = lines[lines.length - 1]
    const w = l.work.trim()
    if (/^[=≈]/.test(w)) {
      if (!prev?.work) {
        // After words only ("48 of 100 shaded. = 48%."): the result is the working, the words its reason.
        if (prev) lines.pop()
        lines.push({ work: w.replace(/^[=≈]\s*/, ''), why: [prev?.why, l.why].filter(Boolean).join('; ') })
        continue
      }
      const pw = prev.work.trim()
      const chained = /[=≈→]/.test(pw.replace(/\*/g, ''))
      if ((!prev.why || !l.why) && (!chained || pw.length + w.length < 44)) {
        prev.work = `${pw} ${w}`
        prev.why = prev.why || l.why
        continue
      }
      const rhs = pw.split(/\s[=≈→]\s/).pop()!.replace(/\*/g, '').trim()
      lines.push({ work: `${rhs} ${w}`, why: l.why })
      continue
    }
    lines.push(l)
  }
  // A line that only names a number the next step uses ("90° (∠x and 47° make a right angle)") becomes that step's reason.
  for (let i = 0; i + 1 < lines.length; i++) {
    const a = lines[i]
    const b = lines[i + 1]
    const lone = a.work.replace(/\*/g, '').trim()
    if (a.why && /^[$]?\d[\d\s.,]*(?:°|%|¢|\s?[a-zℓ]{1,3})?$/.test(lone) && b.work && !b.why && b.work.includes(lone)) {
      b.why = a.why
      lines.splice(i, 1)
      i--
    }
  }
  // An angle property goes beside the step that uses it: "360° − 270° = 90° (angles at a point add up to 360°)".
  for (let i = 0; i + 1 < lines.length; i++) {
    const a = lines[i]
    const b = lines[i + 1]
    const fact = a.why.replace(/\*/g, '').match(ANGLE_FACT)?.[0]
    const deg = fact?.match(/\d+°/)?.[0]
    if (fact && deg && a.work && b.work && !b.why && !a.work.includes(deg) && b.work.includes(deg)) {
      b.why = a.why
      a.why = /[+]/.test(a.work) ? 'add the angles we know' : ''
    }
  }
  out.splice(0, out.length, ...lines)
  // A last line that only says the verdict is left to the answer box below.
  while (out.length > 1 && !out[out.length - 1].work && /^(so,? )?(it is )?(true|false|yes|no)[.!]?$/i.test(out[out.length - 1].why.replace(/\*/g, '').trim())) out.pop()
  return out
}

/** A reason starts with a small letter when it sits in brackets. */
const lower = (s: string) => (/^[A-Z][a-z]/.test(s) && !/^(I|I'm)\b/.test(s) ? s[0].toLowerCase() + s.slice(1) : s)

/** Angle properties: the reasons a geometry step rests on. They are marked in the brackets; other reasons stay plain. */
const ANGLE_FACT = new RegExp(
  [
    String.raw`angles? on a straight line[^.;()]*?(?:180°|half turn)`,
    String.raw`angles? at a point[^.;()]*?(?:360°|full turn)`,
    String.raw`a straight line is (?:180°|a half turn)`,
    String.raw`a full turn is 360°`,
    String.raw`vertically opposite angles(?: are equal)?`,
    String.raw`(?:sum of )?angles? (?:in|of) (?:a|any|the) triangles?[^.;()]*?180°`,
    String.raw`angle sum of a triangle(?: is 180°)?`,
    String.raw`base angles[^.;()]*?equal`,
    String.raw`angles? (?:in|of) (?:a|any|the) (?:quadrilateral|four-sided figure)s?[^.;()]*?360°`,
    String.raw`opposite angles[^.;()]*?equal`,
    String.raw`(?:interior|co-interior|adjacent) angles[^.;()]*?180°`,
    String.raw`(?:each angle (?:of|in) an )?equilateral triangle[^.;()]*?60°`,
    String.raw`a right angle is 90°|right angles? (?:=|is) 90°`,
    String.raw`angles? (?:in|that make) a right angle[^.;()]*?90°`,
  ].join('|'),
  'gi'
)
/** A reason as it sits in brackets: no highlights, except an angle property, which is marked. */
function reason(why: string) {
  return lower(why.replace(/\*/g, '')).replace(ANGLE_FACT, (m) => `*${m}*`)
}

/** Angle working always names the property it uses: "UV is a straight line" → "… : angles on a straight line add up to 180°". */
function withAngleFact(work: string, why: string) {
  const w = work.replace(/\*/g, '')
  const plainWhy = why.replace(/\*/g, '')
  if (!/°/.test(w) || new RegExp(ANGLE_FACT.source, 'i').test(plainWhy)) return why
  const fact = /vertically|opposite/i.test(plainWhy)
    ? 'vertically opposite angles are equal'
    : /straight line|half turn/i.test(plainWhy) && /180/.test(w)
      ? 'angles on a straight line add up to 180°'
      : /\bpoint\b|full turn|whole turn|all the way round/i.test(plainWhy) && /360/.test(w)
        ? 'angles at a point add up to 360°'
        : /triangle/i.test(plainWhy) && /180/.test(w)
          ? 'angles in a triangle add up to 180°'
          : ''
  return fact ? (why ? `${why}: ${fact}` : fact) : why
}

function Line({ line }: { line: WorkLine }) {
  if (!line.work) return <p>{md(line.why.includes('*') ? line.why : line.why.replace(ANGLE_FACT, (m) => `*${m}*`))}</p>
  return (
    <p>
      <span className="sc-w">{md(line.work)}</span>
      {line.why && <span className="sc-why">({md(reason(withAngleFact(line.work, line.why)))})</span>}
    </p>
  )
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
export type ScPage = { tag: string; title: string; steps: number; body: (k: number) => ReactNode; say: (k: number) => { who: Who; text: string; mood?: 'yay' | 'oops' }; ask?: ReactNode; askPic?: boolean }

/** The question kept beside every page after the first, picture and all. */
function Ask({ text, shown, pic }: { text: string; shown?: ReactNode; pic?: ReactNode }) {
  return (
    <div className="sc-ask-card">
      <span className="sc-note-tag">The question</span>
      <p className="sc-ask-q">{shown ?? md(text)}</p>
      {pic && <div className="sc-ask-pic">{pic}</div>}
    </div>
  )
}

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
  // Always cover the whole slide, whatever opened it, so nothing on the slide pokes through.
  const anchor = useRef<HTMLSpanElement>(null)
  const [host, setHost] = useState<HTMLElement | null>(null)
  useLayoutEffect(() => setHost(anchor.current?.closest<HTMLElement>('.lx-slide') ?? anchor.current?.parentElement ?? null), [])
  if (!host) return <span ref={anchor} hidden />
  return createPortal(
    <div className="sc" onPointerDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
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
        <div className={`sc-main ${page.ask ? 'has-ask' : ''} ${page.ask && !page.askPic ? 'is-strip' : ''}`}>
          {page.ask && <aside className="sc-ask">{page.ask}</aside>}
          <div className="sc-body" key={here.pi}>
            {page.body(here.k)}
          </div>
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
    </div>,
    host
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

function ReadPage({ text, shown, pic, find, clue, k }: { text: string; shown?: ReactNode; pic?: ReactNode; find?: string; clue?: string; k: number }) {
  const words = keyWordsIn(text)
  return (
    <div className={`sc-read ${pic ? 'has-pic' : ''}`}>
      <Card>
        <p className="sc-q">{shown ?? md(marked(text))}</p>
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

function WorkPage({ lines, answer, k }: { lines: (WorkLine & { earlier?: boolean })[]; answer?: string; k: number }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    box.current?.querySelector('.is-now, .sc-answer.is-in')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [k])
  return (
    <div className="sc-work" ref={box}>
      {lines.map((l, i) => (
        <div key={i} className={`sc-line ${l.work ? '' : 'is-words'} ${l.earlier ? 'is-earlier' : ''} ${i < k ? 'is-past' : i === k ? 'is-now' : 'is-next'}`}>
          <span className="sc-num">{i + 1}</span>
          <Line line={l} />
          {l.earlier && <span className="sc-before">found before</span>}
        </div>
      ))}
      {answer !== undefined && (
        <div className={`sc-answer ${k >= lines.length ? 'is-in' : ''}`}>
          <span>Answer</span>
          {md(answer)}
        </div>
      )}
    </div>
  )
}

function OptionsPage({ choices, right, why, k }: { choices: ReactNode[]; right: number; why: string[]; k: number }) {
  const answer = choices[right]
  return (
    <div className="sc-opts" style={{ gridTemplateColumns: choices.length > 3 ? '1fr 1fr' : `repeat(${choices.length}, minmax(0, 1fr))` }}>
      {choices.map((c, i) => {
        const ok = i === right
        const open = i <= k
        return (
          <div key={i} className={`sc-opt ${open ? 'is-in' : ''} ${i === k ? 'is-now' : ''} ${ok ? 'sc-ok' : 'sc-no'}`}>
            <div className="sc-opt-head">
              <span className="sc-opt-letter">{'ABCD'[i] ?? i + 1}</span>
              <span className="sc-opt-text">{c === 'True' || c === 'False' ? tfOption(c) : typeof c === 'number' ? String(c) : md(c)}</span>
              {open && <TfBadge value={ok} />}
            </div>
            {open && (
              <div className="sc-opt-why">
                <span className="sc-opt-verdict">{ok ? 'Right' : 'Not this one'}</span>
                <p>{md(reasonFor(why[i], ok, answer, c))}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** One plain sentence or two for an option: no "Yes!"/"No." in front (the badge says that), ending with the answer when it is wrong. */
function reasonFor(why: string | undefined, ok: boolean, answer: ReactNode, option?: ReactNode): string {
  let r = (why ?? '').trim().replace(/^(yes|no|correct|wrong|right|nope)[!.,:]?\s*/i, '')
  if (r) r = r[0].toUpperCase() + r.slice(1)
  if (r && !/[.!?]$/.test(r)) r += '.'
  const a = typeof answer === 'string' || typeof answer === 'number' ? String(answer) : ''
  if (ok) return r || 'This matches our working.'
  if (!r) return a ? `Our working gives *${a}*.` : 'This does not match our working.'
  if (!a || a === 'True' || a === 'False' || r.includes(a)) return r
  // How far off a wrong number is says more than "it is wrong": 295° is 180° too much.
  const o = typeof option === 'string' || typeof option === 'number' ? String(option) : ''
  const off = o ? optionWhy(o, a).split('. ')[0] : ''
  return /too (much|little|big|small)/.test(off) && !/too /.test(r) ? `${r} ${off}, so the answer is *${a}*.` : `${r} The answer is *${a}*.`
}

/** Look at the picture: the question and its picture, and what we see in it, one line at a time. */
function LookPage({ text, pic, look, k }: { text: string; pic: ReactNode; look: string[]; k: number }) {
  const lines = look.map((l) => stepLines(l)[0])
  return (
    <div className="sc-read has-pic sc-look">
      <Card tone="#3d7be0">
        <p className="sc-q">{md(marked(text))}</p>
        <div className="sc-pic">{pic}</div>
      </Card>
      <div className="sc-work sc-seen">
        {lines.map((l, i) => (
          <div key={i} className={`sc-line ${i < k ? 'is-past' : i === k ? 'is-now' : 'is-next'}`}>
            <span className="sc-num">👁</span>
            <Line line={l} />
          </div>
        ))}
      </div>
    </div>
  )
}

/** The "Look at the picture" page, when the question has a picture and we have written what it shows. */
function lookPage(text: string, pic: ReactNode | undefined, look: string[] | undefined): ScPage[] {
  if (!pic || !look?.length) return []
  return [
    {
      tag: 'Look at the picture',
      title: 'What does the picture tell us?',
      steps: look.length,
      body: (k) => <LookPage text={text} pic={pic} look={look} k={k} />,
      say: (k) => (k === 0 ? { who: 'kai', text: 'Before any working, read the picture.' } : k === look.length - 1 ? { who: 'pip', text: 'Now we know what the picture says.', mood: 'yay' } : { who: 'kai', text: 'What else can we see?' }),
    },
  ]
}

// ---------------------------------------------------------------------------
// The three kinds
// ---------------------------------------------------------------------------

const plain = (s: string) => s.replace(/\*/g, '')

export function quizPages(q: { q: string; pic?: ReactNode; choices: string[]; right: number; hint: string; yes?: string }, help?: QuizHelp): ScPage[] {
  const words = keyWordsIn(q.q)
  const lines = workLines(help?.steps.length ? help.steps : [q.hint])
  const why = help?.why ?? []
  const readSteps = (words.length ? 1 : 0) + (help?.find ? 1 : 0) + 1
  const ans = q.choices[q.right]
  const ask = <Ask text={q.q} pic={q.pic} />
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
    ...lookPage(q.q, q.pic, help?.look),
    {
      tag: 'Work it out',
      title: 'Work it out, one step at a time',
      steps: lines.length + 1,
      ask,
      askPic: !!q.pic,
      body: (k) => <WorkPage lines={lines} answer={ans} k={k} />,
      say: (k) => (k >= lines.length ? { who: 'pip', text: `So the answer is ${plain(ans)}.`, mood: 'yay' } : k === 0 ? { who: 'bolt', text: 'Let us start with the first step.' } : { who: 'bolt', text: 'Next step. Follow the working.' }),
    },
    {
      tag: 'Check the options',
      title: 'Why is each option right or wrong?',
      steps: q.choices.length,
      ask,
      askPic: !!q.pic,
      body: (k) => <OptionsPage choices={q.choices} right={q.right} why={why} k={k} />,
      say: (k) => (k === q.right ? { who: 'pip', text: `${plain(q.choices[k])} is right!`, mood: 'yay' } : { who: 'jessie', text: `Why not ${plain(q.choices[k])}? Let us see.`, mood: 'oops' }),
    },
  ]
}

export function tfPages(it: { text: string; answer: boolean; why: string; pic?: ReactNode }, help?: TFHelp): ScPage[] {
  const lines = workLines(help?.steps.length ? help.steps : [it.why])
  const verdict = it.answer ? 'TRUE' : 'FALSE'
  const ask = <Ask text={it.text} pic={it.pic} />
  return [
    {
      tag: 'Read it',
      title: 'Read the statement carefully',
      steps: 1,
      body: () => <ReadPage text={it.text} pic={it.pic} k={0} />,
      say: () => ({ who: 'kai', text: 'Is every part of it right? Read slowly.' }),
    },
    ...lookPage(it.text, it.pic, help?.look),
    {
      tag: 'Check it',
      title: 'Check it, step by step',
      steps: lines.length + 1,
      ask,
      askPic: !!it.pic,
      body: (k) => <WorkPage lines={lines} answer={verdict} k={k} />,
      say: (k) => (k >= lines.length ? { who: 'pip', text: `So the statement is ${verdict.toLowerCase()}.`, mood: 'yay' } : { who: 'bolt', text: k === 0 ? 'Test it with the numbers.' : 'Keep checking.' }),
    },
    {
      tag: 'True or false?',
      title: 'Why true? Why false?',
      steps: 2,
      ask,
      askPic: !!it.pic,
      body: (k) => (
        <div className="sc-tf">
          {[true, false].map((v, i) => {
            const ok = v === it.answer
            return (
              <div key={String(v)} className={`sc-opt ${i <= k ? 'is-in' : ''} ${i === k ? 'is-now' : ''} ${ok ? 'sc-ok' : 'sc-no'}`}>
                <div className="sc-opt-head">
                  <span className="sc-opt-text">{tfOption(v ? 'True' : 'False')}</span>
                </div>
                {i <= k && (
                  <div className="sc-opt-why">
                    <span className="sc-opt-verdict">{ok ? 'Right' : 'Not this one'}</span>
                    <p>{md(ok ? it.why : `The statement is ${it.answer ? 'true' : 'false'}. ${it.why}`)}</p>
                  </div>
                )}
                {i <= k && ok && !it.answer && help?.fix && (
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

// ---------------------------------------------------------------------------
// Activities: a walk-through built from the question itself, for every
// multiple-choice question in the practice part (AskAbout, Quiz, graphs,
// patterns) and every "who is right?" vote.
// ---------------------------------------------------------------------------

/** The words in a piece of React text, with fractions written a/b so they can be read and set again. */
export function nodeText(n: ReactNode): string {
  if (n == null || typeof n === 'boolean') return ''
  if (typeof n === 'string' || typeof n === 'number') return String(n)
  if (Array.isArray(n)) return n.map(nodeText).join('')
  if (isValidElement(n)) {
    const p = n.props as { n?: ReactNode; d?: ReactNode; children?: ReactNode }
    if (n.type === Frac) return `${nodeText(p.n)}/${nodeText(p.d)}`
    return nodeText(p.children)
  }
  return ''
}

/** A ? that stands for a number, as in "7 − 3 = ?" or "∠AOE = ?", not the question mark that ends a question. */
const BLANK = /(^|[\s=(+−×÷:])\?(?=$|[\s)=+−×÷.,:])/

/** One question and its answer as working: the blank filled in, or "what we were asked = the answer". */
export function solvedLines(ask: string, answer: string): WorkLine[] {
  const a = ask.replace(/\s+/g, ' ').trim()
  const ans = `*${answer}*`
  const fallback = [{ work: ans, why: a }]
  if (!a) return [{ work: ans, why: '' }]
  if (BLANK.test(a)) {
    const lines = stepLines(a.replace(BLANK, (_m, before: string) => before + ans))
    return lines.some((l) => l.work) ? lines : fallback
  }
  const sentences = a.split(/(?<=[.!?])\s+(?=[A-Z∠△(0-9])/)
  const last = sentences.pop() ?? a
  const why = sentences.join(' ')
  const m = /^(?:what is|find|work out|calculate|how much is)\s+(.{1,40}?)[.?]*$/i.exec(last)
  if (m && (isMath(m[1]) || m[1].split(' ').length <= 3)) return [{ work: `${m[1].replace(/^the /i, '')} = ${ans}`, why }]
  return fallback
}

const num = (x: string) => {
  const t = x.replace(/[,$¢\s]/g, '')
  const f = /^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)/.exec(t)
  if (f) return Number(f[1]) / Number(f[2])
  const n = /^-?\d+(?:\.\d+)?/.exec(t)
  return n ? Number(n[0]) : NaN
}
const unitOf = (x: string) => x.replace(/^[\s$]*-?[\d.,]+(?:\/\d+)?\s*/, '').trim()
const fmt = (n: number) => String(Math.round(n * 1000) / 1000)

/** Why a wrong option is wrong, worked out from the numbers where it can be. */
export function optionWhy(o: string, answer: string, earlier: { ask: string; answer: string }[] = []): string {
  if (o === answer) return `Yes! This matches our working: *${answer}*.`
  if ((o === 'True' || o === 'False') && (answer === 'True' || answer === 'False')) return `The statement is *${answer.toLowerCase()}*, so ${o.toLowerCase()} is not right.`
  const before = earlier.findIndex((e) => e.answer === o)
  if (before >= 0) return `${o} is what we found in step ${before + 1}. This question asks for something else: *${answer}*.`
  const fa = /^(\d+)\/(\d+)$/.exec(answer)
  const fo = /^(\d+)\/(\d+)$/.exec(o)
  if (fa && fo) {
    if (fa[1] === fo[2] && fa[2] === fo[1]) return `The numerator and denominator are swapped. It should be *${answer}*.`
    if (Math.abs(num(o) - num(answer)) < 1e-9) return `${o} has the same value, but it is not in simplest form. Simplest form: *${answer}*.`
    return `${o} is ${num(o) > num(answer) ? 'more' : 'less'} than *${answer}*. Check that the denominators were made the same, and only the numerators added or taken away.`
  }
  const ra = /^(\d+)\s*:\s*(\d+)$/.exec(answer)
  const ro = /^(\d+)\s*:\s*(\d+)$/.exec(o)
  if (ra && ro && ra[1] === ro[2] && ra[2] === ro[1]) return `The order is swapped. A ratio keeps the order of the question: *${answer}*.`
  const x = num(o)
  const y = num(answer)
  if (!Number.isNaN(x) && !Number.isNaN(y) && unitOf(o) === unitOf(answer) && y !== 0) {
    const u = unitOf(answer)
    const unit = u && !u.startsWith('/') ? (/^[°%¢]/.test(u) ? u : ` ${u}`) : ''
    for (const k of [10, 100, 1000])
      if (Math.abs(x - y * k) < 1e-9 || Math.abs(x * k - y) < 1e-9) return `${o} is ${k} times too ${x > y ? 'big' : 'small'}. Check the place value: the answer is *${answer}*.`
    const d = Math.abs(x - y)
    if (d > 0) return `${o} is ${fmt(d)}${unit} too ${x > y ? 'much' : 'little'}${d === 1 ? ', just 1 off. Count again carefully' : ''}. Our working gives *${answer}*.`
  }
  return `Our working gives *${answer}*, not ${o}.`
}

/** One multiple-choice question in an activity: what it asks, its options and answer. */
export type ActQ = { ask: ReactNode; options: ReactNode[]; answer: number; how?: string[] }

/**
 * The walk-through for question i of an activity: read it, work it out (with the
 * earlier questions of the run as steps when this one builds on them), then every option.
 */
export function actPages({ intro, visual, qs, i }: { intro?: ReactNode; visual?: ReactNode; qs: ActQ[]; i: number }): ScPage[] {
  const q = qs[i]
  const introText = nodeText(intro).trim()
  const askText = nodeText(q.ask).trim()
  // Some intros end with the question itself ("… Find q."): say it once.
  const repeats = !!introText && !!askText && introText.endsWith(askText)
  const text = repeats ? introText : [introText, askText].filter(Boolean).join(' ')
  const isText = (n: ReactNode) => n == null || typeof n === 'string' || typeof n === 'number'
  const shown = isText(intro) && isText(q.ask) ? undefined : (
    <>
      {intro} {repeats ? null : q.ask}
    </>
  )
  // An option drawn as a picture has no words: call it by its letter.
  const optText = (o: ReactNode, idx: number) => nodeText(o).trim() || `option ${'ABCDEF'[idx]}`
  const answerText = (j: number) => optText(qs[j].options[qs[j].answer], qs[j].answer)
  const ans = answerText(i)
  const earlier = qs.slice(0, i).map((e, j) => ({ ask: nodeText(e.ask).trim(), answer: answerText(j) }))
  // An earlier question is a step towards this one when its answer is used here, or this one says "find" or "so".
  const builds = /^(find|so|now|then|hence|use|what is the value)/i.test(askText) || /\b(so|altogether|in all|total|left)\b/i.test(askText)
  const used = earlier.filter((e) => builds || (/\d/.test(e.answer) && askText.includes(e.answer)))
  const lines: (WorkLine & { earlier?: boolean })[] = [
    ...used.flatMap((e) => solvedLines(e.ask, e.answer).map((l) => ({ ...l, earlier: true }))),
    ...(q.how?.length ? workLines(q.how) : solveFor(askText, ans, used) ?? solvedLines(askText, ans)),
  ]
  const words = keyWordsIn(text)
  const pic = visual
  const ask = <Ask text={text} shown={shown} pic={pic} />
  const why = q.options.map((o, idx) => optionWhy(optText(o, idx), ans, earlier))
  const clue = used.length ? `Use what we found: ${used.map((e) => solvedLines(e.ask, e.answer)[0]?.work ?? e.answer).join('; ')}` : undefined
  const readSteps = (words.length ? 1 : 0) + (clue ? 1 : 0) || 1
  return [
    {
      tag: 'Read it',
      title: 'Read the question carefully',
      steps: readSteps,
      body: (k) => <ReadPage text={text} shown={shown} pic={pic} clue={clue} k={words.length ? k : k + 1} />,
      say: (k) => (k === 0 ? { who: 'kai', text: words.length ? 'Find the numbers and the key words first.' : pic ? 'Read it, then look at the picture.' : 'Read it twice. Spot the numbers.' } : { who: 'jessie', text: 'We worked some of this out already!' }),
    },
    {
      tag: 'Work it out',
      title: 'Work it out, one step at a time',
      steps: lines.length + 1,
      ask,
      askPic: !!pic,
      body: (k) => <WorkPage lines={lines} answer={ans} k={k} />,
      say: (k) => (k >= lines.length ? { who: 'pip', text: `So the answer is ${plain(ans)}.`, mood: 'yay' } : lines[k]?.earlier ? { who: 'bolt', text: 'First, what we found before.' } : { who: 'bolt', text: k === 0 ? 'Let us start.' : 'Next step. Follow the working.' }),
    },
    // A long list (everyone in a line, say) is covered by the working; options get their own page when there are a few.
    ...(q.options.length > 6 ? [] : [{
      tag: 'Check the options',
      title: 'Why is each option right or wrong?',
      steps: q.options.length,
      ask,
      askPic: !!pic,
      body: (k: number) => <OptionsPage choices={q.options} right={q.answer} why={why} k={k} />,
      say: (k: number) => {
        const o = plain(optText(q.options[k], k))
        return k === q.answer ? { who: 'pip' as const, text: `${o} is right!`, mood: 'yay' as const } : { who: 'jessie' as const, text: `Why not ${o}? Let us see.`, mood: 'oops' as const }
      },
    }]),
  ]
}

/** The walk-through for "who is right?": read it, then each person's claim and why it is right or wrong. */
export function claimPages({ prompt, visual, claims, why }: { prompt: ReactNode; visual?: ReactNode; claims: { who: CastId; text: string; right: boolean }[]; why: string }): ScPage[] {
  const text = nodeText(prompt).trim()
  const ask = <Ask text={text} shown={typeof prompt === 'string' ? undefined : prompt} pic={visual} />
  const right = claims.filter((c) => c.right).map((c) => CAST[c.who].name)
  return [
    {
      tag: 'Read it',
      title: 'What is the question?',
      steps: 1,
      body: () => <ReadPage text={text} shown={typeof prompt === 'string' ? undefined : prompt} pic={visual} clue="Test each claim against the picture. Do not just pick the one that sounds sure." k={1} />,
      say: () => ({ who: 'kai', text: 'Read every claim before you decide.' }),
    },
    {
      tag: 'Check each claim',
      title: 'Who is right, and why?',
      steps: claims.length,
      ask,
      askPic: !!visual,
      body: (k) => (
        <div className="sc-opts sc-claims">
          {claims.map((c, i) => (
            <div key={c.who} className={`sc-opt ${i <= k ? 'is-in' : ''} ${i === k ? 'is-now' : ''} ${c.right ? 'sc-ok' : 'sc-no'}`}>
              <div className="sc-opt-head">
                <Sprite name={CAST[c.who].sprite} size={2.6} />
                <span className="sc-opt-text">{CAST[c.who].name}</span>
                {i <= k && <TfBadge value={c.right} />}
              </div>
              <p className="sc-claim-said">“{md(c.text)}”</p>
              {i <= k && (
                <div className="sc-opt-why">
                  <span className="sc-opt-verdict">{c.right ? 'Right' : 'Not right'}</span>
                  <p>{md(c.right ? why : `${right.length ? `${right.join(' and ')} ${right.length > 1 ? 'are' : 'is'} right. ` : ''}${why}`)}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ),
      say: (k) => (claims[k]?.right ? { who: 'pip', text: `${CAST[claims[k].who].name} is right!`, mood: 'yay' } : { who: 'jessie', text: `Is ${CAST[claims[k]?.who ?? 'pip'].name} right? Let us test it.`, mood: 'oops' }),
    },
  ]
}

/**
 * The walk-through for a hands-on activity, from the activity's own numbers:
 * the task (and its picture), the working step by step, and how to check it.
 */
export function taskPages({ task, visual, lines, answer, check, find }: { task: ReactNode; visual?: ReactNode; lines: string[]; answer?: string; check?: string[]; find?: string }): ScPage[] {
  const text = nodeText(task).trim()
  const shown = typeof task === 'string' ? undefined : task
  const ask = <Ask text={text} shown={shown} pic={visual} />
  const work = workLines(lines)
  const checks = check?.length ? workLines(check) : []
  const words = keyWordsIn(text)
  return [
    {
      tag: 'Read it',
      title: 'What does the task ask?',
      steps: (words.length ? 1 : 0) + (find ? 1 : 0) || 1,
      body: (k) => <ReadPage text={text} shown={shown} pic={visual} find={find} k={words.length ? k : k + 1} />,
      say: () => ({ who: 'kai', text: 'Read the task. What must we find?' }),
    },
    {
      tag: 'Work it out',
      title: 'Work it out, one step at a time',
      steps: work.length + (answer ? 1 : 0),
      ask,
      askPic: !!visual,
      body: (k) => <WorkPage lines={work} answer={answer} k={k} />,
      say: (k) => (answer && k >= work.length ? { who: 'pip', text: `So the answer is ${plain(answer)}.`, mood: 'yay' } : { who: 'bolt', text: k === 0 ? 'Let us start.' : 'Next step. Follow the working.' }),
    },
    ...(checks.length
      ? [
          {
            tag: 'Check it',
            title: 'Check the answer',
            steps: checks.length,
            ask,
            askPic: !!visual,
            body: (k: number) => <WorkPage lines={checks} k={k} />,
            say: () => ({ who: 'pip' as const, text: 'It checks out!', mood: 'yay' as const }),
          },
        ]
      : []),
  ]
}

/**
 * "Find q." after a step such as "63° + 45° + q + 28° = 180°": take the other
 * parts away from the total, so the working shows how q is found.
 */
function solveFor(ask: string, answer: string, earlier: { ask: string; answer: string }[]): WorkLine[] | undefined {
  const m = /^(?:find|what is)\s+(?:the value of\s+)?([a-z]|∠[A-Z]{3})\s*[.?]?$/i.exec(ask.trim())
  if (!m) return undefined
  const v = m[1]
  for (const e of [...earlier].reverse()) {
    const line = solvedLines(e.ask, e.answer).find((l) => l.work.includes(v) && l.work.includes('='))
    if (!line) continue
    const [lhs, rhs] = line.work.replace(/\*/g, '').split('=').map((x) => x.trim())
    const terms = lhs.split('+').map((x) => x.trim())
    if (!rhs || terms.length < 2 || !terms.includes(v)) continue
    const rest = terms.filter((t) => t !== v)
    const fact = /°/.test(rhs) ? (/triangle/i.test(e.ask) ? 'angles in a triangle add up to 180°' : /quadrilateral|four-sided|parallelogram|rhombus|trapezium/i.test(e.ask) ? 'angles in a four-sided figure add up to 360°' : rhs.startsWith('360') ? 'angles at a point add up to 360°' : rhs.startsWith('180') ? 'angles on a straight line add up to 180°' : rhs.startsWith('90') ? 'angles in a right angle add up to 90°' : '') : ''
    return [{ work: `${v} = ${rhs} − ${rest.join(' − ')} = *${answer}*`, why: fact || 'take the other parts away from the total' }]
  }
  return undefined
}
