import { useState } from 'react'
import './ch789.css'
import { Sprite, thing, type SpriteName } from './pixel'
import { Act, Btn, Bubble, Confetti, Draggable, Feedback, NumberPad, Zone, rand, seeded, shuffle, useCheck, useFlash, useSlide, useSteps, type Scene } from './kit'
import { sfx } from './sfx'
import { taskPages } from './teach-scaffold'
import { ActMore } from './act-more'
import { actPages } from './teach-scaffold'
import type { Person } from './twenty'

/**
 * Chapter 8: picture graphs. A graph has a title, one row (or column) per
 * category, one picture per item, and a scale: "Each ☺ stands for 1 pupil."
 */
export type Cat = { label: string; n: number; face?: Person; icon?: SpriteName; pal?: Record<string, string> }
export type Graph = { title: string; cats: Cat[]; icon: SpriteName; per: string; horizontal?: boolean }

export function GraphView({ g, size = 1.7, hideCounts, highlight }: { g: Graph; size?: number; hideCounts?: Set<number>; highlight?: number }) {
  const mixed = g.cats.some((c) => c.icon && c.icon !== g.icon)
  const scale = (
    <div className="lx-graph-scale">
      Each {mixed ? 'picture' : <Sprite name={g.icon} size={1.1} />} stands for 1 {g.per}.
    </div>
  )
  if (g.horizontal) {
    return (
      <div className="lx-graph">
        <div className="lx-graph-title">{g.title}</div>
        {g.cats.map((c, i) => (
          <div key={i} className={`lx-graph-hrow ${highlight === i ? 'is-hi' : ''}`}>
            <span className="lx-graph-label">
              {c.face && <Sprite name={c.face.sprite} size={1.6} pal={c.face.pal} />}
              {c.label}
            </span>
            <span className="lx-graph-icons">
              {hideCounts?.has(i) ? <b className="lx-graph-q">?</b> : [...Array(c.n)].map((_, k) => <Sprite key={k} name={c.icon ?? g.icon} size={size} pal={c.pal} />)}
            </span>
          </div>
        ))}
        {scale}
      </div>
    )
  }
  const max = Math.max(...g.cats.map((c) => c.n))
  return (
    <div className="lx-graph">
      <div className="lx-graph-title">{g.title}</div>
      <div className="lx-graph-cols" style={{ gridTemplateColumns: `repeat(${g.cats.length}, 1fr)` }}>
        {g.cats.map((c, i) => (
          <div key={i} className={`lx-graph-col ${highlight === i ? 'is-hi' : ''}`} style={{ minHeight: `${max * (size + 0.25)}em` }}>
            {hideCounts?.has(i) ? <b className="lx-graph-q">?</b> : [...Array(c.n)].map((_, k) => <Sprite key={k} name={c.icon ?? g.icon} size={size} pal={c.pal} />)}
          </div>
        ))}
        {g.cats.map((c, i) => (
          <span key={`l${i}`} className="lx-graph-label lx-graph-label-col">
            {c.face && <Sprite name={c.face.sprite} size={1.6} pal={c.face.pal} />}
            {c.label}
          </span>
        ))}
      </div>
      {scale}
    </div>
  )
}

export type GraphQ = { ask: string; options: (string | number)[]; answer: string | number }

/** Read a picture graph and answer questions about it (TB pp. 112–115, 119). */
export function PictureGraph({ graph, questions, bonus, scene = 'class', intro }: { graph: Graph; questions: GraphQ[]; bonus?: { cat: number; label: string }; scene?: Scene; intro?: string }) {
  const { report, student } = useSlide()
  const [g, setG] = useState(graph)
  const [bonusDone, setBonusDone] = useState(false)
  const [first, setFirst] = useState<boolean[]>([])
  const [pick, setPick] = useState<string | number | null>(null)
  const [qi, setQi] = useSteps(questions.length + 1, { fromEnd: false, reach: student ? first.length : undefined, onMove: () => setPick(null) })
  const q = questions[qi]
  const done = qi >= questions.length

  function choose(o: string | number) {
    if (pick === q.answer) return
    setPick(o)
    if (first.length === qi) setFirst([...first, o === q.answer])
    if (o === q.answer) {
      sfx.yes()
      setTimeout(() => {
        setQi(qi + 1)
        setPick(null)
        if (qi + 1 >= questions.length) {
          sfx.win()
          report([...first, true].slice(0, questions.length).filter(Boolean).length / questions.length)
        }
      }, 800)
    } else sfx.no()
  }

  return (
    <Act
      tag="picture graph"
      scene={scene}
      prompt={done ? <>All done! What else can you tell from the graph?</> : <>{intro ?? 'Read the picture graph.'} <b>{q.ask}</b></>}
      more={done ? undefined : <ActMore at={qi} pages={() => actPages({ intro: intro ?? 'Read the picture graph.', visual: <GraphView g={g} />, qs: questions.map((x) => ({ ask: x.ask, options: x.options, answer: x.options.indexOf(x.answer) })), i: qi })} />}
      status={
        <div className="lx-quiz-dots">
          {questions.map((_, k) => (
            <span key={k} className={k < first.length ? (first[k] ? 'is-right' : 'is-wrong') : k === qi ? 'is-now' : ''} />
          ))}
        </div>
      }
      tools={
        bonus && !bonusDone ? (
          <Btn
            tone="pink"
            onClick={() => {
              setG({ ...g, cats: g.cats.map((c, i) => (i === bonus.cat ? { ...c, n: c.n + 1 } : c)) })
              setBonusDone(true)
              sfx.yes()
            }}
          >
            {bonus.label}
          </Btn>
        ) : undefined
      }
    >
      <div className="lx-graph-wrap">
        <GraphView g={g} />
        {!done ? (
          <div className="lx-graph-qs">
            {q.options.map((o) => (
              <button type="button" key={String(o)} className={`lx-option ${pick === o ? (o === q.answer ? 'is-right' : 'is-wrong') : ''}`} onClick={(e) => (e.stopPropagation(), choose(o))}>
                {o}
              </button>
            ))}
          </div>
        ) : (
          <Confetti />
        )}
      </div>
    </Act>
  )
}

/** Count the things in a picture, then make the picture graph (TB p. 112). */
export function GraphBuild({ kinds: k0, random = false, title = 'Things in the Garden' }: { kinds?: { sprite: SpriteName; n: number }[]; random?: boolean; title?: string }) {
  const { report } = useSlide()
  const POOL: SpriteName[] = ['butterfly', 'snail', 'tulip', 'acorn', 'owl', 'cactus', 'chick', 'lemon']
  const fresh = () => shuffle(POOL).slice(0, 4).map((sprite) => ({ sprite, n: rand(2, 8) }))
  const [kinds, setKinds] = useState(() => (k0 && !random ? k0 : fresh()))
  const [seed, setSeed] = useState(1)
  const [made, setMade] = useState<number[]>(() => kinds.map(() => 0))
  const chk = useCheck()
  const r = seeded(seed * 13 + 5)
  const spots = kinds.flatMap((k, ki) => [...Array(k.n)].map(() => ({ ki, x: 4 + r() * 88, y: 4 + r() * 80 })))

  return (
    <Act more={<ActMore at={seed} pages={() => taskPages({ task: <>Count each kind of thing. Make the picture graph: <b>{title}</b>.</>, lines: [`Count one kind at a time || so nothing is counted twice`, ...kinds.map((k) => `${thing(k.sprite).many}: ${k.n} || so ${k.n} pictures in that column`), `One picture stands for 1 || line the pictures up from the bottom`], answer: kinds.map((k) => `${thing(k.sprite).many} ${k.n}`).join(', '), check: [`${kinds.map((k) => k.n).join(' + ')} = ${kinds.reduce((s, k) => s + k.n, 0)} || the total pictures match the things in the garden`] })} />}
      tag="make a picture graph"
      scene="garden"
      prompt={<>Count each kind of thing. Then make the picture graph: tap <b>+</b> to add a picture.</>}
      status={<Feedback state={chk.v} right="Yes! Your picture graph is correct." wrong="Count each kind again, one at a time." />}
      tools={
        <>
          <Btn tone="go" onClick={() => chk.check(made.every((m, i) => m === kinds[i].n)) && report(1)}>
            check
          </Btn>
          <Btn tone="warn" onClick={() => (setMade(kinds.map(() => 0)), chk.reset())}>
            clear
          </Btn>
          <Btn
            tone="pink"
            onClick={() => {
              const f = fresh()
              setKinds(f)
              setMade(f.map(() => 0))
              setSeed(seed + 1)
              chk.reset()
            }}
          >
            new picture
          </Btn>
        </>
      }
    >
      <div className="lx-graph-wrap">
        <div className="lx-graph-field">
          {spots.map((s, i) => (
            <span key={i} style={{ position: 'absolute', left: `${s.x}%`, top: `${s.y}%` }}>
              <Sprite name={kinds[s.ki].sprite} size={1.9} />
            </span>
          ))}
        </div>
        <div className="lx-graph">
          <div className="lx-graph-title">{title}</div>
          {kinds.map((k, i) => (
            <div key={i} className="lx-graph-hrow">
              <span className="lx-graph-label">{thing(k.sprite).many}</span>
              <span className="lx-graph-icons">
                {[...Array(made[i])].map((_, j) => (
                  <Sprite key={j} name={k.sprite} size={1.5} />
                ))}
              </span>
              <span className="lx-stepper">
                <button type="button" onClick={(e) => (e.stopPropagation(), setMade(made.map((m, j) => (j === i ? Math.max(0, m - 1) : m))), chk.reset(), sfx.blip())}>
                  −
                </button>
                <button type="button" onClick={(e) => (e.stopPropagation(), setMade(made.map((m, j) => (j === i ? Math.min(10, m + 1) : m))), chk.reset(), sfx.tap(made[i] + 1))}>
                  +
                </button>
              </span>
            </div>
          ))}
          <div className="lx-graph-scale">Each picture stands for 1 thing.</div>
        </div>
      </div>
    </Act>
  )
}

/** Thinking Aloud (TB p. 117): whose column is whose? Then, how many sweets does Anna have? */
export function SweetsPuzzle({ counts, known, names, answer, clues, icon = 'sweet', one = 'sweet', many = 'sweets', hint }: { counts: number[]; known: { index: number; name: string; face: Person }; names: { name: string; index: number; face: Person }[]; answer: number; clues: string[]; icon?: SpriteName; one?: string; many?: string; hint?: string }) {
  const { report } = useSlide()
  const [at, setAt] = useState<Record<string, number>>({})
  const [ans, setAns] = useState<number | null>(null)
  const [flash, setFlash] = useFlash()
  const chk = useCheck()
  const placed = names.every((n) => at[n.name] === n.index)

  function onDrop(id: string, zone: string | null) {
    if (!zone?.startsWith('c')) return
    const i = Number(zone.slice(1))
    const n = names.find((x) => x.name === id)!
    if (n.index === i) {
      setAt({ ...at, [id]: i })
      sfx.yes()
    } else {
      setFlash(zone)
      sfx.no()
    }
  }

  const g: Graph = {
    title: `Number of ${many[0].toUpperCase()}${many.slice(1)}`,
    icon,
    per: one,
    cats: counts.map((n, i) => {
      const who = i === known.index ? known : names.find((x) => at[x.name] === i)
      return { n, label: who ? who.name : '?', face: who?.face }
    }),
  }

  return (
    <Act more={<ActMore at={answer} pages={() => taskPages({ task: <>Read the clues. How many {many} does {known.name} have?</>, lines: [...clues.map((c, i) => `Clue ${i + 1}: ${c} || place that name on the graph`), ...names.map((n) => `${n.name}: column ${n.index + 1}, ${counts[n.index]} ${many} || from the clues`), `${known.name} gets the column left over: *${answer}* ${many} || every other column is taken`], answer: `${answer} ${many}`, check: [`Read ${known.name}'s column on the graph: ${counts[known.index]} || matches`] })} />} tag="thinking aloud" scene="class" prompt={<>Read the clues. Drag each name to a column. <b>How many {many} does {known.name} have?</b></>} status={<Feedback state={chk.v} right={`Yes! ${known.name} has ${answer} ${many}.`} wrong={hint ?? 'Read the clues again, one at a time.'} />}>
      <div className="lx-graph-wrap">
        <div style={{ position: 'relative' }}>
          <GraphView g={g} hideCounts={new Set([known.index])} />
          <div className="lx-sweet-zones" style={{ gridTemplateColumns: `repeat(${counts.length}, 1fr)` }}>
            {counts.map((_, i) => (
              <Zone key={i} id={`c${i}`} className={`lx-sweet-zone ${flash === `c${i}` ? 'is-wrong' : ''}`} />
            ))}
          </div>
        </div>
        <div className="lx-graph-qs" style={{ alignItems: 'stretch' }}>
          {clues.map((c) => (
            <span key={c} className="lx-say" style={{ fontSize: '1.05em' }}>
              {c}
            </span>
          ))}
          <div className="lx-tiles">
            {names
              .filter((n) => at[n.name] === undefined)
              .map((n) => (
                <Draggable key={n.name} id={n.name} onDrop={onDrop}>
                  <span className="lx-chip-name">{n.name}</span>
                </Draggable>
              ))}
          </div>
          {placed && (
            <div className="lx-answer-col">
              <Bubble who="ravi">How many {many} does {known.name} have?</Bubble>
              <NumberPad value={ans} onChange={(v) => (setAns(v), chk.reset())} min={0} max={10} />
              <Btn tone="go" disabled={ans === null} onClick={() => chk.check(ans === answer) && report(1)}>
                check
              </Btn>
            </div>
          )}
        </div>
      </div>
    </Act>
  )
}
