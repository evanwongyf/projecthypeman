import { useState } from 'react'
import './tb.css'
import { FRESH, Sprite, thing, type SpriteName } from './pixel'
import { Act, Btn, Confetti, Draggable, Feedback, Zone, rand, shuffle, useCheck, useFlash, type Scene } from './kit'
import { CountTap } from './counting'
import { sfx } from './sfx'
import { ActMore } from './act-more'
import { taskPages } from './teach-scaffold'

type Pal = Record<string, string>
type SetDef = { sprite: SpriteName; n: number; pal?: Pal; name?: string; size?: number }

// ---------------------------------------------------------------------------
// Count and compare (TB 1A pp. 12–13): count two sets, then finish
// "__ is greater than __" and/or "__ is smaller than __".
// ---------------------------------------------------------------------------

function randomSets(): [SetDef, SetDef] {
  const [p, q] = shuffle(FRESH).slice(0, 2)
  const same = Math.random() < 0.4
  const na = rand(1, 10)
  let nb = rand(1, 10)
  while (nb === na) nb = rand(1, 10)
  return [
    { sprite: p, n: na, size: 2.4 },
    { sprite: same ? p : q, n: nb, size: 2.4 },
  ]
}

export function CountCompare({ a: a0, b: b0, labels = ['Set A', 'Set B'], rel = 'both', random = false }: { a?: SetDef; b?: SetDef; labels?: [string, string]; rel?: 'greater' | 'smaller' | 'both'; random?: boolean }) {
  const [pair, setPair] = useState<[SetDef, SetDef]>(() => (random || !a0 || !b0 ? randomSets() : [a0, b0]))
  const [a, b] = pair
  const [counted, setCounted] = useState([false, false])
  const sentences = rel === 'both' ? (['greater', 'smaller'] as const) : ([rel] as const)
  const [slots, setSlots] = useState<(number | null)[]>(Array(sentences.length * 2).fill(null))
  const [flash, setFlash] = useFlash()
  const chk = useCheck()
  const sets = [a, b]
  const both = counted[0] && counted[1]

  function count(i: number) {
    if (counted[i]) return
    setCounted(counted.map((c, k) => (k === i ? true : c)))
    sfx.tap(sets[i].n)
  }

  function onDrop(id: string, zone: string | null) {
    if (!zone?.startsWith('s')) return
    const v = Number(id.split(':')[1])
    const i = Number(zone.slice(1))
    setSlots((s) => s.map((x, k) => (k === i ? v : x)))
    sfx.drop()
  }

  function check() {
    const ok = sentences.every((r, k) => {
      const x = slots[k * 2]
      const y = slots[k * 2 + 1]
      if (x === null || y === null || x === y) return false
      const pair = [x, y].sort().join() === [a.n, b.n].sort().join()
      return pair && (r === 'greater' ? x > y : x < y)
    })
    chk.check(ok)
    if (!ok) setFlash('s')
  }

  return (
    <Act
      tag="count and compare"
      more={<ActMore at={a.n * 31 + b.n} pages={() => taskPages({ task: <>Count each set, then compare them.</>, lines: [`${labels[0]}: ${a.n} || count it`, `${labels[1]}: ${b.n} || count it`, `${Math.max(a.n, b.n)} is greater than ${Math.min(a.n, b.n)} || it comes later when we count`, `${Math.min(a.n, b.n)} is smaller than ${Math.max(a.n, b.n)} || it comes earlier when we count`], check: [`${Math.min(a.n, b.n)} + ${Math.abs(a.n - b.n)} = ${Math.max(a.n, b.n)} || the greater set has ${Math.abs(a.n - b.n)} more`] })} />}
      scene="paper"
      prompt={
        <>
          Tap each set to <b>count</b> it. Then drag the numbers to finish the {sentences.length > 1 ? 'sentences' : 'sentence'}.
        </>
      }
      status={<Feedback state={chk.v} right="Yes! Read it aloud." wrong="Which number comes later when we count? That one is greater." />}
      tools={
        <>
          <Btn tone="warn" onClick={() => (setSlots(slots.map(() => null)), chk.reset())}>
            clear
          </Btn>
          <Btn tone="go" disabled={slots.includes(null)} onClick={check}>
            check
          </Btn>
          {random && (
            <Btn
              tone="pink"
              onClick={() => {
                setPair(randomSets())
                setCounted([false, false])
                setSlots(slots.map(() => null))
                chk.reset()
              }}
            >
              new sets
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-cmp">
        <div className="lx-cmp-sets">
          {sets.map((s, i) => (
            <button type="button" key={i} className="lx-set lx-cmp-set" onClick={(e) => (e.stopPropagation(), count(i))}>
              <span className="lx-set-name">{labels[i]}</span>
              <div className="lx-set-things">
                {[...Array(s.n)].map((_, k) => (
                  <span key={k} className="lx-set-thing">
                    <Sprite name={s.sprite} size={s.size ?? 2.4} pal={s.pal} />
                    {counted[i] && <span className="lx-badge">{k + 1}</span>}
                  </span>
                ))}
              </div>
              <span className={`lx-cmp-count ${counted[i] ? 'is-on' : ''}`}>{counted[i] ? s.n : '?'}</span>
            </button>
          ))}
        </div>
        {both && (
          <>
            <div className={`lx-cmp-sentences ${flash ? 'is-wrong' : ''}`}>
              {sentences.map((r, k) => (
                <div key={r} className="lx-sentence">
                  <Zone id={`s${k * 2}`} className="lx-slot">
                    {slots[k * 2] ?? ''}
                  </Zone>
                  <span>
                    is <b className={r === 'greater' ? 'lx-hl-go' : 'lx-hl-warn'}>{r}</b> than
                  </span>
                  <Zone id={`s${k * 2 + 1}`} className="lx-slot">
                    {slots[k * 2 + 1] ?? ''}
                  </Zone>
                </div>
              ))}
            </div>
            <div className="lx-tiles">
              {[a.n, b.n].map((v, i) => (
                <Draggable key={i} id={`t${i}:${v}`} onDrop={onDrop}>
                  <div className="lx-tile">{v}</div>
                </Draggable>
              ))}
            </div>
          </>
        )}
        {chk.v === 'right' && <Confetti />}
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Picture stories (TB 1A pp. 25, 40, 42): a busy picture. Tap groups to make
// addition stories, subtraction stories, or a family of facts.
// ---------------------------------------------------------------------------

export type Group = {
  id: string
  sprite: SpriteName
  n: number
  /** What the things are called, e.g. "blue jellyfish". */
  name: string
  x: number
  y: number
  size?: number
  pal?: Pal
  /** A part of the group that is different, for subtraction and fact families. */
  part?: { n: number; name: string; rest: string; style: 'gone' | 'tint'; pal?: Pal; verb?: string }
}

type Mode = 'add' | 'sub' | 'family'

export type Picture = { name: string; scene: Scene; groups: Group[] }

export function PictureStories({ groups: g0, mode, scene: s0, title, pictures }: { groups?: Group[]; mode: Mode; scene?: Scene; title: string; pictures?: Picture[] }) {
  const all: Picture[] = pictures ?? [{ name: '', scene: s0 ?? 'paper', groups: g0 ?? [] }]
  const [pi, setPi] = useState(0)
  const { groups, scene } = all[pi]
  const [picked, setPicked] = useState<string[]>([])
  const [log, setLog] = useState<string[]>([])
  const pickedGroups = picked.map((id) => groups.find((g) => g.id === id)!)

  function tap(g: Group) {
    sfx.blip()
    if (mode === 'add') {
      setPicked((p) => (p.includes(g.id) ? p.filter((x) => x !== g.id) : [...p, g.id].slice(-2)))
    } else {
      setPicked([g.id])
    }
  }

  // The story and equations for what is picked.
  let story: string[] = []
  let eqs: string[] = []
  let warn: string | null = null
  if (mode === 'add' && pickedGroups.length === 2) {
    const [x, y] = pickedGroups
    if (x.n + y.n > 10) warn = `${x.n} and ${y.n} make more than 10. Try another pair!`
    else {
      story = [`There are ${x.n} ${x.name}.`, `There are ${y.n} ${y.name}.`, `There are ${x.n + y.n} altogether.`]
      eqs = [`${x.n} + ${y.n} = ${x.n + y.n}`]
    }
  } else if (mode === 'add' && pickedGroups.length === 1) {
    warn = 'Now tap another group to add.'
  } else if (pickedGroups.length === 1) {
    const g = pickedGroups[0]
    if (!g.part) warn = `Pick a group that has two kinds, or some that ${mode === 'sub' ? 'go away' : 'are different'}.`
    else {
      const rest = g.n - g.part.n
      if (mode === 'sub') {
        story = [`There are ${g.n} ${g.name}.`, `${g.part.n} ${g.part.verb ?? 'are'} ${g.part.name}.`, `${rest} ${rest === 1 ? 'is' : 'are'} ${g.part.rest}.`]
        eqs = [`${g.n} − ${g.part.n} = ${rest}`]
      } else {
        story = [`${rest} ${g.name} are ${g.part.rest}. ${g.part.n} are ${g.part.name}.`, `There are ${g.n} ${g.name} altogether.`]
        eqs = [`${rest} + ${g.part.n} = ${g.n}`, `${g.part.n} + ${rest} = ${g.n}`, `${g.n} − ${g.part.n} = ${rest}`, `${g.n} − ${rest} = ${g.part.n}`]
      }
    }
  }

  function write() {
    const add = eqs.filter((e) => !log.includes(e))
    if (!add.length) {
      sfx.no()
      return
    }
    setLog([...log, ...add])
    sfx.yes()
  }

  return (
    <Act
      tag={mode === 'add' ? 'addition stories' : mode === 'sub' ? 'subtraction stories' : 'family of facts'}
      more={
        <ActMore
          at={pi}
          pages={() => {
            const lines =
              mode === 'add'
                ? [...groups.map((g) => `${g.n} ${g.name} || count the group`), ...groups.flatMap((g, i) => groups.slice(i + 1).map((h) => `${g.n} + ${h.n} = ${g.n + h.n} || ${g.name} and ${h.name} altogether`))]
                : groups.flatMap((g) =>
                    g.part
                      ? mode === 'sub'
                        ? [`${g.n} − ${g.part.n} = ${g.n - g.part.n} || ${g.n} ${g.name}; ${g.part.n} ${g.part.name}; ${g.n - g.part.n} ${g.part.rest}`]
                        : [`${g.part.n} + ${g.n - g.part.n} = ${g.n} || part + part = whole`, `${g.n - g.part.n} + ${g.part.n} = ${g.n} || swap the parts`, `${g.n} − ${g.part.n} = ${g.n - g.part.n} || whole − ${g.part.name}`, `${g.n} − ${g.n - g.part.n} = ${g.part.n} || whole − ${g.part.rest}`]
                      : [`${g.n} ${g.name} || count the group`],
                  )
            return taskPages({ task: <>{title}</>, lines, check: ['Read each equation back as a story || it must match the picture'] })
          }}
        />
      }
      scene={scene}
      prompt={
        <>
          {title} {mode === 'add' ? 'Tap two groups.' : 'Tap a group.'}
        </>
      }
      status={
        <div className="lx-log">
          {log.length === 0 ? <span className="lx-dim">equations you write appear here</span> : log.map((e) => <span key={e}>{e}</span>)}
        </div>
      }
      tools={
        <>
          {all.length > 1 && (
            <Btn
              tone="pink"
              onClick={() => {
                setPi((pi + 1) % all.length)
                setPicked([])
              }}
            >
              next picture: {all[(pi + 1) % all.length].name}
            </Btn>
          )}
          <Btn tone="warn" onClick={() => (setPicked([]), setLog([]))}>
            clear
          </Btn>
          <Btn tone="go" disabled={!eqs.length} onClick={write}>
            write {eqs.length > 1 ? 'equations' : 'equation'}
          </Btn>
        </>
      }
    >
      <div className={`lx-pic lx-pic-${scene}`}>
        {groups.map((g) => (
          <button type="button" key={g.id} className={`lx-pic-group ${picked.includes(g.id) ? 'is-picked' : ''}`} style={{ left: `${g.x}%`, top: `${g.y}%` }} onClick={(e) => (e.stopPropagation(), tap(g))}>
            {[...Array(g.n)].map((_, i) => {
              const inPart = g.part && i >= g.n - g.part.n
              return (
                <span key={i} className={`lx-set-thing ${inPart && g.part!.style === 'gone' && mode !== 'add' ? 'lx-gone' : ''}`}>
                  <Sprite name={g.sprite} size={g.size ?? 2.2} pal={inPart && g.part!.pal ? g.part!.pal : g.pal} />
                </span>
              )
            })}
            {picked.includes(g.id) && <span className="lx-pic-tag">{g.n} {g.name}</span>}
          </button>
        ))}
        {(story.length > 0 || warn) && (
          <div className="lx-pic-story">
            {warn ? (
              <p>{warn}</p>
            ) : (
              <>
                {story.map((s, i) => (
                  <p key={i}>{s}</p>
                ))}
                <div className="lx-pic-eqs">
                  {eqs.map((e) => (
                    <span key={e} className="lx-eqt-card">
                      {e}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </Act>
  )
}

/** "3 owls", "9 tulips": a count label with the right plural. */
export function many(sprite: SpriteName, n: number) {
  const t = thing(sprite)
  return `${n} ${n === 1 ? t.one : t.many}`
}

/** Count anything: four random sets to tap and count. Press R for new things. */
export function CountAnything() {
  const [groups] = useState(() => shuffle(FRESH).slice(0, 4).map((sprite) => ({ sprite, n: rand(1, 10) })))
  return <CountTap groups={groups} scene="farm" />
}
