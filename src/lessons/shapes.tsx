import { useState, type ReactNode } from 'react'
import './shapes.css'
import { CAST, Sprite, type CastId } from './pixel'
import { Act, Btn, Bubble, Confetti, Draggable, Feedback, NumberPad, Zone, rand, shuffle, useCheck, useFlash, useSlide } from './kit'
import { sfx } from './sfx'
import { withFracs } from './math-text'
import { taskPages } from './teach-scaffold'
import { ActMore } from './act-more'
import { claimPages } from './teach-scaffold'

// ---------------------------------------------------------------------------
// Shapes, drawn in a 100 × 100 box.
// ---------------------------------------------------------------------------

export type ShapeKind = 'circle' | 'triangle' | 'square' | 'rectangle' | 'half' | 'quarter'

export const SHAPE_NAME: Record<ShapeKind, { one: string; many: string }> = {
  circle: { one: 'circle', many: 'circles' },
  triangle: { one: 'triangle', many: 'triangles' },
  square: { one: 'square', many: 'squares' },
  rectangle: { one: 'rectangle', many: 'rectangles' },
  half: { one: 'half circle', many: 'half circles' },
  quarter: { one: 'quarter circle', many: 'quarter circles' },
}

export const COLOURS = {
  red: '#e8423f',
  blue: '#2fa3e0',
  yellow: '#ffc23a',
  green: '#8cc63f',
  purple: '#a57bc9',
  orange: '#ff8a3d',
} as const
export type ColourName = keyof typeof COLOURS

/** The outline of a shape, with its vertices (corners). */
function geometry(kind: ShapeKind): { d: string; vertices: [number, number][]; sides: [number, number, number, number][] } {
  switch (kind) {
    case 'circle':
      return { d: 'M50,5 A45,45 0 1 1 49.99,5 Z', vertices: [], sides: [] }
    case 'triangle': {
      const v: [number, number][] = [[50, 8], [94, 90], [6, 90]]
      return { d: `M${v.map((p) => p.join(',')).join(' L')} Z`, vertices: v, sides: v.map((p, i) => [...p, ...v[(i + 1) % 3]] as [number, number, number, number]) }
    }
    case 'square': {
      const v: [number, number][] = [[10, 10], [90, 10], [90, 90], [10, 90]]
      return { d: `M${v.map((p) => p.join(',')).join(' L')} Z`, vertices: v, sides: v.map((p, i) => [...p, ...v[(i + 1) % 4]] as [number, number, number, number]) }
    }
    case 'rectangle': {
      const v: [number, number][] = [[4, 26], [96, 26], [96, 74], [4, 74]]
      return { d: `M${v.map((p) => p.join(',')).join(' L')} Z`, vertices: v, sides: v.map((p, i) => [...p, ...v[(i + 1) % 4]] as [number, number, number, number]) }
    }
    case 'half':
      return { d: 'M5,72 A45,45 0 0 1 95,72 Z', vertices: [], sides: [] }
    case 'quarter':
      return { d: 'M12,90 L12,12 A78,78 0 0 1 90,90 Z', vertices: [], sides: [] }
  }
}

export function ShapeSvg({ kind, colour = COLOURS.blue, size = 4, rot = 0, marks, title, style }: { kind: ShapeKind; colour?: string; size?: number; rot?: number; marks?: { sides?: number; vertices?: number }; title?: string; style?: React.CSSProperties }) {
  const g = geometry(kind)
  return (
    <svg viewBox="0 0 100 100" style={{ width: `${size}em`, height: `${size}em`, overflow: 'visible', ...style }} role={title ? 'img' : undefined} aria-label={title}>
      <g transform={`rotate(${rot} 50 50)`}>
        <path d={g.d} fill={colour} stroke="#1d2238" strokeWidth={3} strokeLinejoin="round" />
        {g.sides.slice(0, marks?.sides ?? 0).map(([x1, y1, x2, y2], i) => (
          <g key={`s${i}`}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff2e88" strokeWidth={7} strokeLinecap="round" />
            <text x={(x1 + x2) / 2} y={(y1 + y2) / 2} dy={4} textAnchor="middle" className="lx-shape-num" transform={`rotate(${-rot} ${(x1 + x2) / 2} ${(y1 + y2) / 2})`}>
              {i + 1}
            </text>
          </g>
        ))}
        {g.vertices.slice(0, marks?.vertices ?? 0).map(([x, y], i) => (
          <g key={`v${i}`}>
            <circle cx={x} cy={y} r={7} fill="#ffd23f" stroke="#1d2238" strokeWidth={2.5} />
            <text x={x} y={y} dy={3.5} textAnchor="middle" className="lx-shape-num lx-shape-num-sm" transform={`rotate(${-rot} ${x} ${y})`}>
              {i + 1}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}

// ---------------------------------------------------------------------------
// Shape hunt (TB p. 49): tap each part of a picture and name its shape.
// ---------------------------------------------------------------------------

export type Part = { kind: ShapeKind; x: number; y: number; w: number; h: number; colour: string; rot?: number }
export type ShapePicture = { name: string; parts: Part[] }

export function ShapeHunt({ pictures }: { pictures: ShapePicture[] }) {
  const { report } = useSlide()
  const [pi, setPi] = useState(0)
  const [found, setFound] = useState<Set<number>>(new Set())
  const pic = pictures[pi]
  const kinds = [...new Set(pic.parts.map((p) => p.kind))]
  const done = found.size === pic.parts.length

  function tap(i: number) {
    if (found.has(i)) return
    const f = new Set(found)
    f.add(i)
    setFound(f)
    sfx.tap(f.size)
    if (f.size === pic.parts.length) {
      sfx.win()
      report(1)
    }
  }

  return (
    <Act more={<ActMore at={pi} pages={() => taskPages({ task: <>What shapes can you see in the <b>{pic.name}</b>?</>, lines: [`Look at one part at a time || go from top to bottom so none is missed`, ...kinds.map((k) => `${pic.parts.filter((p) => p.kind === k).length} × ${k} || count every ${k} in the ${pic.name}`), `${pic.parts.length} parts in all || ${kinds.map((k) => `${pic.parts.filter((p) => p.kind === k).length} ${k}`).join(' + ')}`], answer: kinds.join(', '), check: [`Tap each part once || ${pic.parts.length} taps, one for each part`] })} />}
      tag="shape hunt"
      scene="kitchen"
      prompt={
        <>
          What shapes can you see in the <b>{pic.name}</b>? Tap each part.
        </>
      }
      status={
        <div className="lx-log">
          {kinds.map((k) => {
            const n = pic.parts.filter((p, i) => p.kind === k && found.has(i)).length
            const all = pic.parts.filter((p) => p.kind === k).length
            return (
              <span key={k}>
                {SHAPE_NAME[k].many}: <b>{n}</b>/{all}
              </span>
            )
          })}
        </div>
      }
      tools={
        <>
          <Btn onClick={() => setFound(new Set(pic.parts.map((_, i) => i)))}>show all</Btn>
          {pictures.length > 1 && (
            <Btn
              tone="pink"
              onClick={() => {
                setPi((pi + 1) % pictures.length)
                setFound(new Set())
              }}
            >
              next: {pictures[(pi + 1) % pictures.length].name}
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-hunt">
        <svg viewBox="0 0 100 64" className="lx-hunt-pic">
          {pic.parts.map((p, i) => (
            <svg key={i} x={p.x} y={p.y} width={p.w} height={p.h} viewBox="0 0 100 100" preserveAspectRatio="none" overflow="visible" className={`lx-hunt-part ${found.has(i) ? 'is-found' : ''}`} onClick={(e) => (e.stopPropagation(), tap(i))}>
              <g transform={`rotate(${p.rot ?? 0} 50 50)`}>
                <path d={p.kind === 'square' || p.kind === 'rectangle' ? 'M0,0 H100 V100 H0 Z' : geometry(p.kind).d} fill={p.colour} stroke="#1d2238" strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
              </g>
            </svg>
          ))}
          {pic.parts.map((p, i) =>
            found.has(i) ? (
              <text key={`t${i}`} x={p.x + p.w / 2} y={p.y + p.h / 2} textAnchor="middle" dominantBaseline="middle" className="lx-hunt-label">
                {SHAPE_NAME[p.kind].one}
              </text>
            ) : null,
          )}
        </svg>
        {done && <Confetti />}
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Sides and vertices (TB pp. 50–51): count them on a big shape.
// ---------------------------------------------------------------------------

export function ShapeAnatomy({ kinds = ['triangle', 'square', 'rectangle', 'circle'] }: { kinds?: ShapeKind[] }) {
  const [ki, setKi] = useState(0)
  const [sides, setSides] = useState(0)
  const [verts, setVerts] = useState(0)
  const kind = kinds[ki]
  const g = geometry(kind)
  const facts: Record<string, string> = {
    circle: 'A circle is round. It has no sides and no vertices.',
    triangle: 'A triangle has 3 sides and 3 vertices.',
    square: 'A square has 4 equal sides and 4 vertices.',
    rectangle: 'A rectangle has 4 sides and 4 vertices.',
  }

  return (
    <Act more={<ActMore at={ki} pages={() => taskPages({ task: <>Count the sides and the vertices of the {SHAPE_NAME[kind].one}.</>, lines: kind === 'circle' ? [`Run a finger round the edge || it never turns a corner`, `No straight sides || it is one curved line`, `No vertices || no corners`] : [`A side is a straight edge || run a finger along each`, `Sides: ${[...Array(g.sides.length).keys()].map((i) => i + 1).join(', ')} || *${g.sides.length}* sides`, `A vertex is a corner where two sides meet || touch each one`, `Vertices: ${[...Array(g.vertices.length).keys()].map((i) => i + 1).join(', ')} || *${g.vertices.length}* vertices`], answer: `${g.sides.length} sides, ${g.vertices.length} vertices`, check: [`${facts[kind]} || ${kind === 'circle' ? 'round' : 'same number of sides as vertices'}`] })} />}
      tag="sides and vertices"
      scene="sky"
      prompt={
        <>
          Count the <b>sides</b> and the <b>vertices</b> of the {SHAPE_NAME[kind].one}.
        </>
      }
      status={sides === g.sides.length && verts === g.vertices.length ? <Bubble who="bolt">{facts[kind]}</Bubble> : <span className="lx-say">sides: <b>{sides}</b> · vertices: <b>{verts}</b></span>}
      tools={
        <>
          {kinds.map((k, i) => (
            <Btn key={k} tone={i === ki ? 'blue' : 'plain'} onClick={() => (setKi(i), setSides(0), setVerts(0))}>
              {SHAPE_NAME[k].one}
            </Btn>
          ))}
          <Btn tone="pink" disabled={sides >= g.sides.length} onClick={() => (setSides(sides + 1), sfx.tap(sides + 1))}>
            count a side
          </Btn>
          <Btn tone="go" disabled={verts >= g.vertices.length} onClick={() => (setVerts(verts + 1), sfx.tap(verts + 1))}>
            count a vertex
          </Btn>
        </>
      }
    >
      <div className="lx-anatomy">
        <ShapeSvg kind={kind} colour={kind === 'circle' ? COLOURS.red : kind === 'triangle' ? COLOURS.yellow : kind === 'square' ? COLOURS.green : COLOURS.blue} size={22} marks={{ sides, vertices: verts }} />
        <div className="lx-anatomy-key">
          <span>
            <i className="lx-key-side" /> side
          </span>
          <span>
            <i className="lx-key-vertex" /> vertex
          </span>
        </div>
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Grouping shapes (TB pp. 52–54): by shape, size or colour.
// ---------------------------------------------------------------------------

export type ShapeItem = { kind: ShapeKind; colour: ColourName; big: boolean; rot?: number }
type Rule = 'shape' | 'size' | 'colour'

const BINS: Record<Rule, { id: string; label: string }[]> = {
  shape: [
    { id: 'circle', label: 'circles' },
    { id: 'triangle', label: 'triangles' },
    { id: 'square', label: 'squares' },
    { id: 'rectangle', label: 'rectangles' },
  ],
  size: [
    { id: 'big', label: 'big' },
    { id: 'small', label: 'small' },
  ],
  colour: [
    { id: 'red', label: 'red' },
    { id: 'blue', label: 'blue' },
    { id: 'yellow', label: 'yellow' },
  ],
}

function binOf(rule: Rule, it: ShapeItem) {
  return rule === 'shape' ? it.kind : rule === 'size' ? (it.big ? 'big' : 'small') : it.colour
}

export function randomShapes(rule: Rule, n = 6): ShapeItem[] {
  const kinds: ShapeKind[] = ['circle', 'triangle', 'square', 'rectangle']
  const colours: ColourName[] = rule === 'colour' ? ['red', 'blue', 'yellow'] : ['red', 'blue', 'yellow', 'green', 'purple', 'orange']
  return [...Array(n)].map(() => ({ kind: kinds[rand(0, 3)], colour: colours[rand(0, colours.length - 1)], big: Math.random() < 0.5, rot: [0, 0, 15, 45, 90][rand(0, 4)] }))
}

export function ShapeSort({ rule, examples = [], items: items0, random = false }: { rule: Rule; examples?: ShapeItem[]; items?: ShapeItem[]; random?: boolean }) {
  const { report } = useSlide()
  const [items, setItems] = useState(() => items0 ?? randomShapes(rule))
  const [placed, setPlaced] = useState<Record<number, string>>({})
  const [flash, setFlash] = useFlash()
  const misses = useState({ n: 0 })[0]
  const done = items.every((_, i) => placed[i])

  function onDrop(id: string, zone: string | null) {
    if (!zone?.startsWith('bin-')) return
    const i = Number(id.slice(1))
    const want = binOf(rule, items[i])
    const bin = zone.slice(4)
    if (bin === want) {
      const next = { ...placed, [i]: bin }
      setPlaced(next)
      sfx.yes()
      if (items.every((_, k) => next[k])) report(Math.max(0.3, 1 - misses.n * 0.2))
    } else {
      misses.n++
      setFlash(zone)
      sfx.no()
    }
  }

  const draw = (it: ShapeItem, key: string | number) => <ShapeSvg key={key} kind={it.kind} colour={COLOURS[it.colour]} size={it.big ? 4.6 : 2.4} rot={it.rot} />

  return (
    <Act
      tag={`group by ${rule}`}
      more={<ActMore at={items.length} pages={() => taskPages({ task: <>Group the shapes by <b>{rule}</b>.</>, lines: [`Look only at the ${rule} || ignore everything else`, ...items.map((it) => `${it.big ? 'big' : 'small'} ${it.colour} ${it.kind} → ${binOf(rule, it)} || its ${rule} is ${binOf(rule, it)}`)], check: [`Each group: same ${rule} || ${[...new Set(items.map((it) => binOf(rule, it)))].join(', ')}`] })} />}
      scene="paper"
      prompt={
        <>
          Which group does each shape belong to? Group them by <b>{rule}</b>.
        </>
      }
      status={done ? <Bubble who="jessie">All grouped by {rule}!</Bubble> : null}
      tools={
        <>
          {random && (
            <Btn
              tone="pink"
              onClick={() => {
                setItems(randomShapes(rule))
                setPlaced({})
                misses.n = 0
              }}
            >
              new shapes
            </Btn>
          )}
          <Btn tone="warn" onClick={() => setPlaced({})}>
            reset
          </Btn>
        </>
      }
    >
      <div className="lx-ssort">
        <div className="lx-ssort-tray">
          {items.map((it, i) =>
            placed[i] ? null : (
              <Draggable key={i} id={`s${i}`} onDrop={onDrop}>
                <div className="lx-ssort-item">{draw(it, i)}</div>
              </Draggable>
            ),
          )}
          {done && <span className="lx-dim">all sorted</span>}
        </div>
        <div className="lx-ssort-bins" style={{ gridTemplateColumns: `repeat(${BINS[rule].length}, 1fr)` }}>
          {BINS[rule].map((b) => (
            <Zone key={b.id} id={`bin-${b.id}`} className={`lx-ssort-bin ${flash === `bin-${b.id}` ? 'is-wrong' : ''}`}>
              <span className="lx-ssort-label">{b.label}</span>
              <div className="lx-ssort-in">
                {examples.filter((e) => binOf(rule, e) === b.id).map((e, k) => draw(e, `e${k}`))}
                {items.map((it, i) => (placed[i] === b.id ? <span key={i} className="lx-ssort-new">{draw(it, i)}</span> : null))}
              </div>
            </Zone>
          ))}
        </div>
        {done && <Confetti />}
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Half circle and quarter circle (TB p. 55)
// ---------------------------------------------------------------------------

export function CircleCut() {
  const [cut, setCut] = useState<1 | 2 | 4>(1)
  const [apart, setApart] = useState(false)
  const pieces =
    cut === 1
      ? [{ d: 'M50,5 A45,45 0 1 1 49.99,5 Z', dx: 0, dy: 0 }]
      : cut === 2
        ? [
            { d: 'M5,50 A45,45 0 0 1 95,50 Z', dx: 0, dy: -8 },
            { d: 'M95,50 A45,45 0 0 1 5,50 Z', dx: 0, dy: 8 },
          ]
        : [
            { d: 'M50,50 L50,5 A45,45 0 0 1 95,50 Z', dx: 7, dy: -7 },
            { d: 'M50,50 L95,50 A45,45 0 0 1 50,95 Z', dx: 7, dy: 7 },
            { d: 'M50,50 L50,95 A45,45 0 0 1 5,50 Z', dx: -7, dy: 7 },
            { d: 'M50,50 L5,50 A45,45 0 0 1 50,5 Z', dx: -7, dy: -7 },
          ]
  const fills = ['#ffc23a', '#ff8a3d', '#e8423f', '#a57bc9']
  const said = cut === 1 ? 'One whole circle. Let’s cut it!' : cut === 2 ? '2 half circles make 1 circle.' : '4 quarter circles make 1 circle. 2 quarter circles make 1 half circle.'

  return (
    <Act more={<ActMore at={cut} pages={() => taskPages({ task: <>Cut the pizza. How many half circles? How many quarter circles?</>, lines: [`Cut once through the middle || 2 equal parts`, `Each part is a *half circle* || 2 half circles make 1 circle`, `Cut again the other way || 4 equal parts`, `Each part is a *quarter circle* || 4 quarter circles make 1 circle`, `2 quarter circles make 1 half circle || put two quarters side by side`], answer: cut === 1 ? '1 whole circle' : cut === 2 ? '2 half circles' : '4 quarter circles', check: [`The pieces fit back into 1 circle || nothing is missing`] })} />}
      tag="half and quarter"
      scene="kitchen"
      prompt={
        <>
          Cut the pizza. How many <b>half circles</b>? How many <b>quarter circles</b>?
        </>
      }
      status={<Bubble who="pip">{said}</Bubble>}
      tools={
        <>
          <Btn tone={cut === 1 ? 'blue' : 'plain'} onClick={() => (setCut(1), setApart(false), sfx.flip())}>
            whole
          </Btn>
          <Btn tone={cut === 2 ? 'blue' : 'plain'} onClick={() => (setCut(2), sfx.flip())}>
            cut in half
          </Btn>
          <Btn tone={cut === 4 ? 'blue' : 'plain'} onClick={() => (setCut(4), sfx.flip())}>
            cut in quarters
          </Btn>
          <Btn tone="pink" disabled={cut === 1} onClick={() => (setApart(!apart), sfx.whoosh())}>
            {apart ? 'put back' : 'pull apart'}
          </Btn>
        </>
      }
    >
      <div className="lx-cut">
        <svg viewBox="-20 -20 140 140" className="lx-cut-svg">
          {pieces.map((p, i) => (
            <path key={`${cut}-${i}`} d={p.d} fill={fills[i % fills.length]} stroke="#1d2238" strokeWidth={2.5} style={{ transform: apart ? `translate(${p.dx}px, ${p.dy}px)` : 'none', transition: 'transform 0.5s cubic-bezier(0.3, 1.4, 0.4, 1)' }} />
          ))}
        </svg>
        <div className="lx-cut-count">
          <span className="lx-plate-count">{cut}</span>
          <span className="lx-say">{cut === 1 ? 'circle' : cut === 2 ? 'half circles' : 'quarter circles'}</span>
        </div>
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Forming shapes (TB pp. 56–58, 61–62): which shapes make this figure?
// ---------------------------------------------------------------------------

export type Piece = { d: string; kind: ShapeKind | 'other'; fill: string }
export type Figure = { name: string; pieces: Piece[]; answer?: ShapeKind[]; /** The outer edge, drawn when the pieces' lines are hidden. */ outline?: string }

/** The middle of a piece: the average of its corner and arc-end points. */
function centre(d: string) {
  const tok = d.match(/[MLAZ]|-?\d+(\.\d+)?/g)!
  const pts: number[][] = []
  for (let i = 0; i < tok.length; i++) {
    if (tok[i] === 'M' || tok[i] === 'L') pts.push([Number(tok[i + 1]), Number(tok[i + 2])])
    else if (tok[i] === 'A') pts.push([Number(tok[i + 6]), Number(tok[i + 7])])
  }
  return [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length]
}

const PICKS: ShapeKind[] = ['triangle', 'square', 'rectangle', 'half', 'quarter']

export function FigureParts({ figures, ask = 'which', prompt }: { figures: Figure[]; ask?: 'which' | 'count' | 'explore'; prompt?: ReactNode }) {
  const [fi, setFi] = useState(0)
  const [apart, setApart] = useState(false)
  const [lines, setLines] = useState(false)
  const [picked, setPicked] = useState<Set<ShapeKind>>(new Set())
  const [n, setN] = useState<number | null>(null)
  const chk = useCheck()
  const fig = figures[fi]
  const all = fig.pieces.map((p) => centre(p.d))
  const cx = all.reduce((a, p) => a + p[0], 0) / all.length
  const cy = all.reduce((a, p) => a + p[1], 0) / all.length
  const want = fig.answer ?? ([...new Set(fig.pieces.map((p) => p.kind))].filter((k) => k !== 'other') as ShapeKind[])

  function check() {
    if (ask === 'count') chk.check(n === fig.pieces.length)
    else chk.check(picked.size === want.length && want.every((k) => picked.has(k)))
    setApart(true)
    setLines(true)
  }

  return (
    <Act
      tag="forming shapes"
      more={<ActMore at={fi} pages={() => taskPages({ task: <>Which shapes make <b>{fig.name}</b>? How many pieces?</>, lines: [...[...new Set(fig.pieces.map((p) => p.kind))].map((k) => `${fig.pieces.filter((p) => p.kind === k).length} × ${k} || count the ${k}s`), `${fig.pieces.length} pieces || ${fig.pieces.map((p) => p.kind).join(' + ')}`], answer: want.join(', '), check: ['Take the pieces apart || every piece is counted once'] })} />}
      scene="paper"
      prompt={prompt ?? (ask === 'count' ? <>How many pieces make <b>{fig.name}</b>?</> : ask === 'which' ? <>Which shapes are used to make <b>{fig.name}</b>?</> : <>{fig.name}</>)}
      status={ask === 'explore' ? null : <Feedback state={chk.v} right={ask === 'count' ? `Yes! ${fig.pieces.length} pieces.` : `Yes! ${want.map((k) => SHAPE_NAME[k].one).join(' and ')}.`} wrong="Pull it apart and look at each piece." />}
      tools={
        <>
          <Btn onClick={() => (setLines(!lines), sfx.flip())}>{lines ? 'hide lines' : 'show the pieces'}</Btn>
          <Btn tone="pink" onClick={() => (setApart(!apart), sfx.whoosh())}>
            {apart ? 'put together' : 'pull apart'}
          </Btn>
          {ask !== 'explore' && (
            <Btn tone="go" disabled={ask === 'count' ? n === null : picked.size === 0} onClick={check}>
              check
            </Btn>
          )}
          {figures.length > 1 && (
            <Btn
              tone="blue"
              onClick={() => {
                setFi((fi + 1) % figures.length)
                setApart(false)
                setLines(false)
                setPicked(new Set())
                setN(null)
                chk.reset()
              }}
            >
              next figure
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-fig">
        <svg viewBox="-15 -15 130 130" className="lx-fig-svg">
          {fig.pieces.map((p, i) => {
            const [px, py] = centre(p.d)
            const dx = apart ? (px - cx) * 0.35 : 0
            const dy = apart ? (py - cy) * 0.35 : 0
            return <path key={`${fi}-${i}`} d={p.d} fill={p.fill} stroke={lines || apart ? '#1d2238' : p.fill} strokeWidth={lines || apart ? 2.5 : 0.5} style={{ transform: `translate(${dx}px, ${dy}px)`, transition: 'transform 0.5s cubic-bezier(0.3, 1.4, 0.4, 1)' }} />
          })}
          {!lines && !apart && fig.outline && <path d={fig.outline} fill="none" stroke="#1d2238" strokeWidth={2.5} />}
        </svg>
        {ask === 'which' && (
          <div className="lx-fig-picks">
            {PICKS.map((k) => (
              <button
                type="button"
                key={k}
                className={`lx-fig-pick ${picked.has(k) ? 'is-on' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  const s = new Set(picked)
                  if (s.has(k)) s.delete(k)
                  else s.add(k)
                  setPicked(s)
                  chk.reset()
                  sfx.blip()
                }}
              >
                <ShapeSvg kind={k} colour="#fff" size={2.2} />
                {SHAPE_NAME[k].one}
              </button>
            ))}
          </div>
        )}
        {ask === 'count' && (
          <div className="lx-answer-col">
            <NumberPad value={n} onChange={(v) => (setN(v), chk.reset())} max={8} />
          </div>
        )}
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Copying figures (TB pp. 59–60): mark the vertices on the grid, then join them.
// ---------------------------------------------------------------------------

export type GridFigure = { name: string; points: [number, number][] }

export function GridCopy({ figures, cols = 6, rows = 5, dots = false }: { figures: GridFigure[]; cols?: number; rows?: number; dots?: boolean }) {
  const { report } = useSlide()
  const [fi, setFi] = useState(0)
  const [path, setPath] = useState<[number, number][]>([])
  const [closed, setClosed] = useState(false)
  const chk = useCheck()
  const fig = figures[fi]
  const S = 10
  const key = (p: [number, number]) => p.join(',')

  function tap(p: [number, number]) {
    if (closed) return
    if (path.length >= 3 && key(p) === key(path[0])) {
      setClosed(true)
      sfx.flip()
      const same = path.length === fig.points.length && fig.points.every((q) => path.some((r) => key(r) === key(q)))
      chk.check(same)
      if (same) report(1)
      return
    }
    if (path.some((q) => key(q) === key(p))) return
    setPath([...path, p])
    sfx.tap(path.length + 1)
  }

  const grid = (interactive: boolean) => (
    <svg viewBox={`-6 -6 ${cols * S + 12} ${rows * S + 12}`} className="lx-grid-svg">
      {!dots &&
        [...Array(cols + 1)].map((_, x) => <line key={`v${x}`} x1={x * S} y1={0} x2={x * S} y2={rows * S} className="lx-grid-line" />)}
      {!dots &&
        [...Array(rows + 1)].map((_, y) => <line key={`h${y}`} x1={0} y1={y * S} x2={cols * S} y2={y * S} className="lx-grid-line" />)}
      {interactive ? (
        <>
          {path.length > 1 && <polyline points={path.map(([x, y]) => `${x * S},${y * S}`).join(' ')} className="lx-grid-pen" />}
          {closed && <polygon points={path.map(([x, y]) => `${x * S},${y * S}`).join(' ')} className={`lx-grid-done ${chk.v === 'right' ? 'is-right' : ''}`} />}
        </>
      ) : (
        <polygon points={fig.points.map(([x, y]) => `${x * S},${y * S}`).join(' ')} className="lx-grid-fig" />
      )}
      {[...Array(cols + 1)].flatMap((_, x) =>
        [...Array(rows + 1)].map((_, y) => {
          const on = interactive && path.some((q) => q[0] === x && q[1] === y)
          return interactive ? (
            <circle key={`${x}-${y}`} cx={x * S} cy={y * S} r={on ? 2.6 : dots ? 1.6 : 1.4} className={`lx-grid-dot ${on ? 'is-on' : ''}`} onClick={(e) => (e.stopPropagation(), tap([x, y]))} />
          ) : dots ? (
            <circle key={`${x}-${y}`} cx={x * S} cy={y * S} r={1.4} className="lx-grid-dot" />
          ) : null
        }),
      )}
      {interactive && (
        <rect x={-6} y={-6} width={cols * S + 12} height={rows * S + 12} fill="transparent" pointerEvents="none" />
      )}
    </svg>
  )

  return (
    <Act more={<ActMore at={fi} pages={() => { const p = fig.points; const L = (a: [number, number], b: [number, number]) => { const dx = b[0] - a[0], dy = b[1] - a[1]; return [dx ? `${Math.abs(dx)} ${dx > 0 ? 'right' : 'left'}` : '', dy ? `${Math.abs(dy)} ${dy > 0 ? 'down' : 'up'}` : ''].filter(Boolean).join(', ') }; return taskPages({ task: <>Copy the {fig.name} onto the grid.</>, lines: [`Start at a corner: ${p[0][0]} across, ${p[0][1]} down || count the squares from the top-left of the grid`, ...p.slice(1).map((q, j) => `Vertex ${j + 2}: ${L(p[j], q)} || count the squares from the last vertex`), `Back to the start: ${L(p[p.length - 1], p[0])} || join up to close the ${fig.name}`], answer: `${p.length} vertices`, check: [`${p.length} vertices and ${p.length} sides || the same as the picture`] }) }} />}
      tag="copying figures"
      scene="paper"
      prompt={
        <>
          Copy the {fig.name} onto the {dots ? 'dot grid' : 'square grid'}. Tap the <b>vertices</b>, then tap the first one again to join them.
        </>
      }
      status={<Feedback state={chk.v} right="Yes! A perfect copy." wrong="Count the squares from a corner to each vertex." />}
      tools={
        <>
          <Btn tone="warn" onClick={() => (setPath([]), setClosed(false), chk.reset())}>
            start again
          </Btn>
          {figures.length > 1 && (
            <Btn
              tone="pink"
              onClick={() => {
                setFi((fi + 1) % figures.length)
                setPath([])
                setClosed(false)
                chk.reset()
              }}
            >
              next figure
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-gridcopy">
        <div className="lx-gridcopy-side">
          <span className="lx-pile-label">copy this</span>
          {grid(false)}
        </div>
        <span className="lx-bignum-inline">→</span>
        <div className="lx-gridcopy-side">
          <span className="lx-pile-label">your copy</span>
          {grid(true)}
        </div>
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Thinking aloud: who is correct? (any claims, one picture)
// ---------------------------------------------------------------------------

export function ClaimVote({ prompt, visual, claims, why }: { prompt: ReactNode; visual: ReactNode; claims: { who: CastId; text: string; right: boolean }[]; why: string }) {
  const [vote, setVote] = useState<CastId | null>(null)
  const chk = useCheck()
  return (
    <Act tag="thinking aloud" scene="class" prompt={prompt} more={<ActMore at={0} pages={() => claimPages({ prompt, visual, claims, why })} />} status={<Feedback state={chk.v} right={why} wrong="Explain your thinking. How can we check?" />} tools={<Btn tone="warn" onClick={() => (setVote(null), chk.reset())}>reset</Btn>}>
      <div className="lx-cons">
        <div className="lx-claim-visual">{withFracs(visual)}</div>
        <div className="lx-claims">
          {claims.map((c) => (
            <button
              type="button"
              key={c.who}
              className={`lx-claim ${vote === c.who ? (c.right ? 'is-right' : 'is-wrong') : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setVote(c.who)
                chk.check(c.right)
              }}
            >
              <Sprite name={CAST[c.who].sprite} size={4} />
              <Bubble who={c.who}>{c.text}</Bubble>
            </button>
          ))}
        </div>
      </div>
    </Act>
  )
}

/** Shuffle helper re-exported for deck files. */
export const mix = shuffle
