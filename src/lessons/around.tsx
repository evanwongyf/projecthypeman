import { useMemo, useState, type ReactNode } from 'react'
import './around.css'
import { Act, Btn, Confetti, Feedback, useCheck, type Scene } from './kit'
import { AskAbout, type AskQ } from './b1b'
import { sfx } from './sfx'
import { withFracs } from './math-text'
import { taskPages } from './teach-scaffold'
import { ActMore } from './act-more'

/**
 * Mathematics Around Us: the artefacts the maths really lives on.
 *
 * Every component here draws a thing a child could point at outside the
 * classroom — a street map, a block's floor plan, a park notice board, a till
 * receipt, a shelf label, a station departure board, a sports-day scoreboard,
 * a recipe card, a road signpost, a printed timetable, a lift panel, a row of
 * drink bottles — and lets the slide ask questions about it. Nothing here is
 * copied from a textbook: the places, prices, names and numbers are our own.
 *
 * The maps are the heart of it. `StreetMap` draws real roads with casings,
 * junctions, parks, water, blocks and labels; `MapAsk` asks questions with the
 * relevant roads traced in red; `MapPairHunt` lets a child tap two roads and
 * marks them // or ⊥ on the map itself.
 */

// ---------------------------------------------------------------------------
// Frames
// ---------------------------------------------------------------------------

/** A photo-like frame: a title bar, the artefact, and a caption underneath. */
export function Snap({ title, kicker, caption, children, plain, width = 30 }: { title?: string; kicker?: string; caption?: ReactNode; children: ReactNode; plain?: boolean; width?: number }) {
  return (
    <figure className={`lx-snap ${plain ? 'is-plain' : ''}`} style={{ width: `min(${width}em, 92vw)` }}>
      {(title || kicker) && (
        <div className="lx-snap-bar">
          <b>{title}</b>
          {kicker && <span>{kicker}</span>}
        </div>
      )}
      <div className="lx-snap-body">{children}</div>
      {caption && <figcaption className="lx-snap-cap">{caption}</figcaption>}
    </figure>
  )
}

const row = (children: ReactNode, gap = 1) => (
  <div style={{ display: 'flex', gap: `${gap}em`, alignItems: 'flex-end', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
)
export const around = (children: ReactNode) => row(children)

// ---------------------------------------------------------------------------
// Map and plan geometry
// ---------------------------------------------------------------------------

export type Pt = [number, number]

export type RoadKind = 'main' | 'street' | 'lane' | 'path' | 'rail' | 'canal'

export type Road = {
  id: string
  /** The name on the map: "Mango Road", "Platform 2". */
  name: string
  pts: Pt[]
  kind?: RoadKind
  /** Where along the road the name is written, 0 to 1. Default the middle. */
  labelAt?: number
  /** Nudge the name across the road, in map units. */
  labelOff?: number
  /** Leave the name off the map. */
  quiet?: boolean
}

export type Patch = {
  kind: 'park' | 'water' | 'block' | 'school' | 'field' | 'sand' | 'carpark' | 'roof'
  pts: Pt[]
  name?: string
  /** Put the name at this point instead of the middle of the patch. */
  nameAt?: Pt
}

export type Pin = { at: Pt; name: string; tone?: string }

export type MapSpec = {
  w?: number
  h?: number
  patches?: Patch[]
  roads: Road[]
  pins?: Pin[]
  /** What one grid square on the map stands for, e.g. "50 m". */
  scale?: string
  /** Show a compass rose. */
  compass?: boolean
}

const PATCH_FILL: Record<Patch['kind'], [string, string]> = {
  park: ['#cfe8b6', '#a9ce8c'],
  water: ['#a9d6f0', '#7cb7da'],
  block: ['#e2dbca', '#c3b9a2'],
  school: ['#f7dfbe', '#d8b887'],
  field: ['#bfe3a8', '#95c87c'],
  sand: ['#f3e6c0', '#d9c694'],
  carpark: ['#d9d9d9', '#b4b4b4'],
  roof: ['#e9c3b0', '#c89683'],
}

const ROAD_W: Record<RoadKind, number> = { main: 4.4, street: 3.2, lane: 2.1, path: 1.1, rail: 1.8, canal: 5 }
const ROAD_FILL: Record<RoadKind, string> = { main: '#ffe9a8', street: '#ffffff', lane: '#f6f3ea', path: '#e4d7b8', rail: '#8b93a6', canal: '#a9d6f0' }
const ROAD_EDGE: Record<RoadKind, string> = { main: '#b9a271', street: '#b4ac98', lane: '#c0b8a4', path: '#bda981', rail: '#5a6274', canal: '#7cb7da' }

const path = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')

/** The longest straight piece of a road: what we measure its direction from. */
function spine(r: Road): [Pt, Pt] {
  let best: [Pt, Pt] = [r.pts[0], r.pts[r.pts.length - 1]]
  let len = -1
  for (let i = 1; i < r.pts.length; i++) {
    const d = Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1])
    if (d > len) {
      len = d
      best = [r.pts[i - 1], r.pts[i]]
    }
  }
  return best
}

const dirOf = (r: Road): Pt => {
  const [[ax, ay], [bx, by]] = spine(r)
  const len = Math.hypot(bx - ax, by - ay) || 1
  return [(bx - ax) / len, (by - ay) / len]
}

/** Perpendicular, parallel or neither — worked out from the drawing, never typed in. */
export function roadRelation(a: Road, b: Road): 'parallel' | 'perpendicular' | 'neither' {
  const [ax, ay] = dirOf(a)
  const [bx, by] = dirOf(b)
  const cross = Math.abs(ax * by - ay * bx)
  const dot = Math.abs(ax * bx + ay * by)
  if (cross < 0.06) return 'parallel'
  if (dot < 0.06) return 'perpendicular'
  return 'neither'
}

/** Where two roads cross, treating their spines as long straight lines. */
function crossing(a: Road, b: Road): Pt | null {
  const [[ax, ay]] = spine(a)
  const [[bx, by]] = spine(b)
  const [ux, uy] = dirOf(a)
  const [vx, vy] = dirOf(b)
  const det = ux * -vy - uy * -vx
  if (Math.abs(det) < 1e-6) return null
  const t = ((bx - ax) * -vy - (by - ay) * -vx) / det
  return [ax + ux * t, ay + uy * t]
}

/** The point and angle at which to write a road's name. */
function nameSpot(r: Road): { x: number; y: number; deg: number } {
  const [[ax, ay], [bx, by]] = spine(r)
  const t = r.labelAt ?? 0.5
  let deg = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI
  if (deg > 90 || deg < -90) deg += 180
  const [ux, uy] = dirOf(r)
  const off = r.labelOff ?? 0
  return { x: ax + (bx - ax) * t - uy * off, y: ay + (by - ay) * t + ux * off, deg }
}

export const MARK_COLOURS = ['#e8423f', '#1f6fd0', '#2f8a42', '#a03fc0']

// ---------------------------------------------------------------------------
// The street map
// ---------------------------------------------------------------------------

export type MapMarks = {
  /** Roads to trace, in order: the first is red, then blue, green, purple. */
  trace?: string[]
  /** Pairs of road ids to mark with // chevrons. */
  parallel?: [string, string][]
  /** Pairs of road ids to mark with a right-angle square where they cross. */
  perpendicular?: [string, string][]
}

export function StreetMap({
  spec,
  marks,
  onPick,
  picked = [],
  grid,
}: {
  spec: MapSpec
  marks?: MapMarks
  onPick?: (id: string) => void
  picked?: string[]
  grid?: boolean
}) {
  const w = spec.w ?? 100
  const h = spec.h ?? 66
  const byId = useMemo(() => Object.fromEntries(spec.roads.map((r) => [r.id, r])), [spec.roads])
  const traced = marks?.trace ?? picked
  const colourOf = (id: string) => MARK_COLOURS[traced.indexOf(id) % MARK_COLOURS.length]

  // Chevrons along a road, the map-maker's way of saying "these two are parallel".
  const chevrons = (r: Road, n: number, colour: string) => {
    const [[ax, ay], [bx, by]] = spine(r)
    const [ux, uy] = dirOf(r)
    const out: ReactNode[] = []
    for (let k = 0; k < n; k++) {
      const t = 0.42 + k * 0.1
      const cx = ax + (bx - ax) * t
      const cy = ay + (by - ay) * t
      out.push(
        <path
          key={`c${r.id}${k}`}
          d={`M${cx - ux * 1.6 - uy * 1.5} ${cy - uy * 1.6 + ux * 1.5} L${cx + ux * 1.1} ${cy + uy * 1.1} L${cx - ux * 1.6 + uy * 1.5} ${cy - uy * 1.6 - ux * 1.5}`}
          fill="none"
          stroke={colour}
          strokeWidth={1}
          strokeLinecap="round"
        />
      )
    }
    return out
  }

  return (
    <svg className="lx-map" viewBox={`0 0 ${w} ${h}`} role="img">
      <rect x={0} y={0} width={w} height={h} fill="#f4efe2" />
      {grid && (
        <g opacity={0.5}>
          {[...Array(Math.floor(w / 10) + 1).keys()].map((i) => (
            <line key={`gv${i}`} x1={i * 10} y1={0} x2={i * 10} y2={h} stroke="#d8d1be" strokeWidth={0.25} />
          ))}
          {[...Array(Math.floor(h / 10) + 1).keys()].map((i) => (
            <line key={`gh${i}`} x1={0} y1={i * 10} x2={w} y2={i * 10} stroke="#d8d1be" strokeWidth={0.25} />
          ))}
        </g>
      )}

      {/* land uses: parks, water, blocks of flats, school grounds */}
      {spec.patches?.map((p, i) => {
        const [fill, edge] = PATCH_FILL[p.kind]
        const cx = p.nameAt ? p.nameAt[0] : p.pts.reduce((s, q) => s + q[0], 0) / p.pts.length
        const cy = p.nameAt ? p.nameAt[1] : p.pts.reduce((s, q) => s + q[1], 0) / p.pts.length
        return (
          <g key={`p${i}`}>
            <path d={`${path(p.pts)} Z`} fill={fill} stroke={edge} strokeWidth={0.4} />
            {p.name && (
              <text className="lx-map-area-name" x={cx} y={cy} textAnchor="middle">
                {p.name}
              </text>
            )}
          </g>
        )
      })}

      {/* roads: a dark casing, then the carriageway on top, so junctions join up */}
      {spec.roads.map((r) => {
        const k = r.kind ?? 'street'
        return <path key={`e${r.id}`} d={path(r.pts)} fill="none" stroke={ROAD_EDGE[k]} strokeWidth={ROAD_W[k] + 1.1} strokeLinecap="round" strokeLinejoin="round" />
      })}
      {spec.roads.map((r) => {
        const k = r.kind ?? 'street'
        return (
          <path
            key={`f${r.id}`}
            d={path(r.pts)}
            fill="none"
            stroke={ROAD_FILL[k]}
            strokeWidth={ROAD_W[k]}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={k === 'path' ? '1.6 1.2' : undefined}
          />
        )
      })}
      {/* sleepers on the railway, centre lines on the main roads */}
      {spec.roads
        .filter((r) => r.kind === 'rail')
        .map((r) => (
          <path key={`s${r.id}`} d={path(r.pts)} fill="none" stroke="#3f4659" strokeWidth={ROAD_W.rail} strokeDasharray="0.5 1.6" />
        ))}
      {spec.roads
        .filter((r) => (r.kind ?? 'street') === 'main')
        .map((r) => (
          <path key={`m${r.id}`} d={path(r.pts)} fill="none" stroke="#e6b93f" strokeWidth={0.35} strokeDasharray="2.4 2" />
        ))}

      {/* red route markings over the roads being talked about */}
      {traced.map((id) => {
        const r = byId[id]
        if (!r) return null
        const k = r.kind ?? 'street'
        return (
          <g key={`t${id}`}>
            <path d={path(r.pts)} fill="none" stroke={colourOf(id)} strokeWidth={ROAD_W[k] + 0.9} strokeOpacity={0.22} strokeLinecap="round" />
            <path d={path(r.pts)} fill="none" stroke={colourOf(id)} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
            {r.pts.length > 0 && <circle cx={r.pts[0][0]} cy={r.pts[0][1]} r={1.1} fill={colourOf(id)} />}
            {r.pts.length > 1 && <circle cx={r.pts[r.pts.length - 1][0]} cy={r.pts[r.pts.length - 1][1]} r={1.1} fill={colourOf(id)} />}
          </g>
        )
      })}

      {/* // chevrons on parallel pairs, a right-angle square on perpendicular ones */}
      {marks?.parallel?.map(([a, b], i) =>
        byId[a] && byId[b] ? (
          <g key={`par${i}`}>
            {chevrons(byId[a], i + 1, colourOf(a))}
            {chevrons(byId[b], i + 1, colourOf(b))}
          </g>
        ) : null
      )}
      {marks?.perpendicular?.map(([a, b], i) => {
        const ra = byId[a]
        const rb = byId[b]
        if (!ra || !rb) return null
        const c = crossing(ra, rb)
        if (!c) return null
        const [ux, uy] = dirOf(ra)
        const [vx, vy] = dirOf(rb)
        const s = 4.2
        const p1: Pt = [c[0] + ux * s, c[1] + uy * s]
        const p2: Pt = [c[0] + ux * s + vx * s, c[1] + uy * s + vy * s]
        const p3: Pt = [c[0] + vx * s, c[1] + vy * s]
        return (
          <g key={`per${i}`}>
            <path d={`M${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]} L${p3[0]} ${p3[1]}`} fill="rgb(232 66 63 / 0.26)" stroke="#e8423f" strokeWidth={1.1} strokeLinejoin="round" />
            <circle cx={c[0]} cy={c[1]} r={1.1} fill="#e8423f" stroke="#fff" strokeWidth={0.4} />
          </g>
        )
      })}

      {/* the names, written along the road the way a map does */}
      {spec.roads
        .filter((r) => !r.quiet)
        .map((r) => {
          const s = nameSpot(r)
          return (
            <text key={`n${r.id}`} className="lx-map-road-name" x={s.x} y={s.y} textAnchor="middle" transform={`rotate(${s.deg} ${s.x} ${s.y})`} fill={traced.includes(r.id) ? colourOf(r.id) : undefined}>
              {r.name}
            </text>
          )
        })}

      {spec.pins?.map((p) => (
        <g key={p.name}>
          <path d={`M${p.at[0]} ${p.at[1]} l-1.7 -3.1 a2 2 0 1 1 3.4 0 Z`} fill={p.tone ?? '#e8423f'} stroke="#1d2238" strokeWidth={0.35} />
          <circle cx={p.at[0]} cy={p.at[1] - 3.3} r={0.75} fill="#fff" />
          <text className="lx-map-pin-name" x={p.at[0]} y={p.at[1] + 3} textAnchor="middle">
            {p.name}
          </text>
        </g>
      ))}

      {/* the chrome a real map has: a compass and a scale bar */}
      {spec.compass !== false && (
        <g transform={`translate(${w - 7} 7)`}>
          <circle r={4.6} fill="#fffdf2" stroke="#1d2238" strokeWidth={0.4} />
          <path d="M0 -3.6 L1.5 0.6 L0 -0.4 L-1.5 0.6 Z" fill="#e8423f" stroke="#1d2238" strokeWidth={0.25} />
          <text x={0} y={-5.2} textAnchor="middle" fontSize={2.4} fontWeight={800} fill="#1d2238">
            N
          </text>
        </g>
      )}
      {spec.scale && (
        <g transform={`translate(4 ${h - 4})`}>
          <rect x={0} y={-1.6} width={5} height={1.6} fill="#1d2238" />
          <rect x={5} y={-1.6} width={5} height={1.6} fill="#fffdf2" stroke="#1d2238" strokeWidth={0.3} />
          <text x={11.5} y={0} fontSize={2.3} fontWeight={800} fill="#1d2238">
            {spec.scale}
          </text>
        </g>
      )}

      {/* tap targets, when the slide lets a child pick roads */}
      {onPick &&
        spec.roads.map((r) => (
          <path
            key={`h${r.id}`}
            className="lx-map-hit"
            d={path(r.pts)}
            fill="none"
            stroke="transparent"
            strokeWidth={ROAD_W[r.kind ?? 'street'] + 3}
            strokeLinecap="round"
            onClick={(e) => {
              e.stopPropagation()
              onPick(r.id)
            }}
          >
            <title>{r.name}</title>
          </path>
        ))}
    </svg>
  )
}

/** The key under a map: what each colour or line style means. */
export function MapKey({ items }: { items: { swatch: string; dash?: boolean; text: string }[] }) {
  return (
    <div className="lx-maplegend">
      {items.map((it) => (
        <span key={it.text}>
          <i className={it.dash ? 'is-dash' : ''} style={{ background: it.dash ? 'transparent' : it.swatch, borderColor: it.swatch }} />
          {it.text}
        </span>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Asking about a map
// ---------------------------------------------------------------------------

export type MapQ = AskQ & {
  /** Roads to trace in red (then blue, green) while this question is on screen. */
  trace?: string[]
  /** Marks to draw once the question has been answered. */
  marks?: MapMarks
}

/**
 * A map with questions under it. Each question traces the roads it is about,
 * and once it is answered the map puts the // and ⊥ marks on, so a child sees
 * the answer on the map rather than only in words.
 */
export function MapAsk({
  spec,
  qs,
  intro,
  title,
  kicker,
  caption,
  keyItems,
  tag = 'mathematics around us',
  scene = 'rail',
  grid,
  width = 34,
}: {
  spec: MapSpec
  qs: MapQ[]
  intro?: ReactNode
  title?: string
  kicker?: string
  caption?: ReactNode
  keyItems?: { swatch: string; dash?: boolean; text: string }[]
  tag?: string
  scene?: Scene
  grid?: boolean
  width?: number
}) {
  return (
    <AskAbout
      tag={tag}
      scene={scene}
      intro={intro}
      qs={qs}
      visual={(qi, done) => {
        const q = qs[Math.min(qi, qs.length - 1)]
        const shown: MapMarks = done ? { trace: q.trace, ...q.marks } : { trace: q.trace }
        return (
          <Snap title={title} kicker={kicker} caption={caption} width={width}>
            <StreetMap spec={spec} marks={shown} grid={grid} />
            {keyItems && <MapKey items={keyItems} />}
          </Snap>
        )
      }}
    />
  )
}

/**
 * Tap two roads on the map. The map tells you whether they are parallel,
 * perpendicular or neither, and marks them: red and blue traces, chevrons for
 * a parallel pair, a right-angle square where a perpendicular pair crosses.
 * The goal list says how many of each still have to be found.
 */
export function MapPairHunt({
  spec,
  want = { parallel: 2, perpendicular: 2 },
  title,
  kicker,
  caption,
  prompt,
  width = 34,
}: {
  spec: MapSpec
  want?: { parallel?: number; perpendicular?: number; neither?: number }
  title?: string
  kicker?: string
  caption?: ReactNode
  prompt?: ReactNode
  width?: number
}) {
  const [pick, setPick] = useState<string[]>([])
  const [found, setFound] = useState<Record<string, string[]>>({ parallel: [], perpendicular: [], neither: [] })
  const chk = useCheck()
  const byId = Object.fromEntries(spec.roads.map((r) => [r.id, r]))
  const pair = pick.length === 2 ? ([byId[pick[0]], byId[pick[1]]] as const) : null
  const rel = pair ? roadRelation(pair[0], pair[1]) : null
  const kinds = ['parallel', 'perpendicular', 'neither'] as const
  const goal = (k: (typeof kinds)[number]) => want[k] ?? 0
  const done = kinds.every((k) => found[k].length >= goal(k))

  function tap(id: string) {
    if (pick.includes(id)) {
      setPick(pick.filter((x) => x !== id))
      return
    }
    const next = pick.length === 2 ? [id] : [...pick, id]
    setPick(next)
    if (next.length < 2) {
      sfx.blip()
      return
    }
    const r = roadRelation(byId[next[0]], byId[next[1]])
    const key = [...next].sort().join('+')
    if (goal(r) > 0 && found[r].length < goal(r) && !found[r].includes(key)) {
      const nf = { ...found, [r]: [...found[r], key] }
      setFound(nf)
      const all = kinds.every((k) => nf[k].length >= goal(k))
      if (all) chk.check(true)
      else sfx.yes()
    } else sfx.blip()
  }

  const marks: MapMarks = {
    trace: pick,
    parallel: rel === 'parallel' && pair ? [[pick[0], pick[1]]] : undefined,
    perpendicular: rel === 'perpendicular' && pair ? [[pick[0], pick[1]]] : undefined,
  }

  return (
    <Act more={<ActMore at={pick.length} pages={() => { const rs = spec.roads; const ps = rs.flatMap((a, i) => rs.slice(i + 1).map((b) => [a, b, roadRelation(a, b)] as const)); return taskPages({ task: <>Find {kinds.filter((k) => goal(k)).map((k) => `${goal(k)} ${k} pairs`).join(' and ')} on the map.</>, lines: [`Parallel: two roads that never meet, always the same distance apart || like the two rails of a track`, `Perpendicular: two roads that meet at a right angle || a square corner`, ...ps.filter(([, , r]) => r !== 'neither').map(([a, b, r]) => `${a.name} and ${b.name}: *${r}* || ${r === 'parallel' ? 'they run the same way and never meet' : 'they cross at a square corner'}`)], check: [`Put a set square on the corner || a right angle fits exactly when the roads are perpendicular`] }) }} />}
      tag="mathematics around us"
      scene="rail"
      prompt={prompt ?? <>Tap <b>two roads</b> on the map. Find the pairs on the list.</>}
      status={<Feedback state={chk.v} right="Every pair found. You can read a map like a mathematician!" />}
      tools={
        <>
          <Btn tone="warn" onClick={() => setPick([])}>
            clear picks
          </Btn>
          <Btn
            tone="pink"
            onClick={() => {
              setPick([])
              setFound({ parallel: [], perpendicular: [], neither: [] })
              chk.reset()
            }}
          >
            start again
          </Btn>
        </>
      }
    >
      <div className="lx-pairhunt">
        <Snap title={title} kicker={kicker} caption={caption} width={width}>
          <StreetMap spec={spec} marks={marks} onPick={tap} picked={pick} />
          <MapKey
            items={[
              { swatch: MARK_COLOURS[0], text: 'first road you tapped' },
              { swatch: MARK_COLOURS[1], text: 'second road' },
              { swatch: '#e8423f', dash: true, text: '⌐ right angle where they cross' },
            ]}
          />
        </Snap>
        <div className="lx-pairhunt-row">
          {[0, 1].map((i) => (
            <span key={i} className={`lx-pick ${pick[i] ? '' : 'is-empty'}`}>
              <i style={{ background: pick[i] ? MARK_COLOURS[i] : 'transparent' }} />
              {pick[i] ? byId[pick[i]].name : `tap road ${i + 1}`}
            </span>
          ))}
          {rel && (
            <span className={`lx-pairhunt-verdict is-${rel}`}>
              {rel === 'parallel' ? '// parallel' : rel === 'perpendicular' ? '⊥ perpendicular' : 'neither'}
            </span>
          )}
        </div>
        <ul className="lx-pairhunt-found">
          {kinds
            .filter((k) => goal(k) > 0)
            .map((k) => (
              <li key={k} className={found[k].length >= goal(k) ? 'is-on' : ''}>
                {found[k].length} of {goal(k)} {k === 'neither' ? 'pairs that are neither' : `${k} pairs`}
              </li>
            ))}
        </ul>
        {done && <Confetti />}
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Floor plans: the same geometry, drawn the way an architect draws it
// ---------------------------------------------------------------------------

export type PlanRoom = { name: string; pts: Pt[]; tone?: 'room' | 'wet' | 'out' | 'core' }
export type PlanWall = { id: string; a: Pt; b: Pt; name?: string; quiet?: boolean; labelAt?: number }
export type PlanDoor = { at: Pt; along: 'x' | 'y'; size?: number; flip?: boolean }

const ROOM_FILL: Record<NonNullable<PlanRoom['tone']>, string> = { room: '#fdf4e3', wet: '#dceff7', out: '#dfeccd', core: '#e4e0d6' }

/** A flat, a classroom or a hall drawn as a plan, with its walls lettered. */
export function FloorPlan({
  w = 100,
  h = 66,
  rooms,
  walls,
  doors,
  marks,
  onPick,
  picked = [],
  dims,
}: {
  w?: number
  h?: number
  rooms?: PlanRoom[]
  walls: PlanWall[]
  doors?: PlanDoor[]
  marks?: MapMarks
  onPick?: (id: string) => void
  picked?: string[]
  dims?: { a: Pt; b: Pt; text: string }[]
}) {
  const asRoad = (x: PlanWall): Road => ({ id: x.id, name: x.name ?? x.id, pts: [x.a, x.b], labelAt: x.labelAt })
  const roads = walls.map(asRoad)
  const byId = Object.fromEntries(roads.map((r) => [r.id, r]))
  const traced = marks?.trace ?? picked
  const colourOf = (id: string) => MARK_COLOURS[traced.indexOf(id) % MARK_COLOURS.length]
  return (
    <svg className="lx-map" viewBox={`0 0 ${w} ${h}`} role="img" style={{ background: '#f7f4ec' }}>
      {rooms?.map((r, i) => {
        const cx = r.pts.reduce((s, q) => s + q[0], 0) / r.pts.length
        const cy = r.pts.reduce((s, q) => s + q[1], 0) / r.pts.length
        return (
          <g key={i}>
            <path d={`${path(r.pts)} Z`} fill={ROOM_FILL[r.tone ?? 'room']} stroke="#cfc8b8" strokeWidth={0.3} />
            <text className="lx-map-area-name" x={cx} y={cy} textAnchor="middle" fill="#6b6450">
              {r.name}
            </text>
          </g>
        )
      })}
      {walls.map((x) => (
        <line key={`w${x.id}`} x1={x.a[0]} y1={x.a[1]} x2={x.b[0]} y2={x.b[1]} stroke="#3a4158" strokeWidth={2} strokeLinecap="square" />
      ))}
      {doors?.map((d, i) => {
        const s = d.size ?? 6
        const [x, y] = d.at
        const end: Pt = d.along === 'x' ? [x + s, y] : [x, y + s]
        const sweep: Pt = d.along === 'x' ? [x + s, y + (d.flip ? -s : s)] : [x + (d.flip ? -s : s), y + s]
        return (
          <g key={`d${i}`}>
            <line x1={x} y1={y} x2={end[0]} y2={end[1]} stroke="#f7f4ec" strokeWidth={2.6} strokeLinecap="butt" />
            <path d={`M${end[0]} ${end[1]} A${s} ${s} 0 0 ${d.flip ? 0 : 1} ${sweep[0]} ${sweep[1]}`} fill="none" stroke="#9aa3b5" strokeWidth={0.4} />
            <line x1={x} y1={y} x2={sweep[0]} y2={sweep[1]} stroke="#6b7285" strokeWidth={0.7} />
          </g>
        )
      })}
      {traced.map((id) => {
        const r = byId[id]
        if (!r) return null
        return <line key={`t${id}`} x1={r.pts[0][0]} y1={r.pts[0][1]} x2={r.pts[1][0]} y2={r.pts[1][1]} stroke={colourOf(id)} strokeWidth={1.6} strokeLinecap="round" />
      })}
      {marks?.perpendicular?.map(([a, b], i) => {
        const ra = byId[a]
        const rb = byId[b]
        if (!ra || !rb) return null
        const c = crossing(ra, rb)
        if (!c) return null
        const [ux, uy] = dirOf(ra)
        const [vx, vy] = dirOf(rb)
        const s = 3
        return (
          <path
            key={`pp${i}`}
            d={`M${c[0] + ux * s} ${c[1] + uy * s} L${c[0] + ux * s + vx * s} ${c[1] + uy * s + vy * s} L${c[0] + vx * s} ${c[1] + vy * s}`}
            fill="rgb(232 66 63 / 0.18)"
            stroke="#e8423f"
            strokeWidth={0.8}
          />
        )
      })}
      {dims?.map((d, i) => {
        const mx = (d.a[0] + d.b[0]) / 2
        const my = (d.a[1] + d.b[1]) / 2
        return (
          <g key={`dim${i}`}>
            <line x1={d.a[0]} y1={d.a[1]} x2={d.b[0]} y2={d.b[1]} stroke="#8b93a6" strokeWidth={0.3} />
            <text className="lx-map-road-name" x={mx} y={my - 0.8} textAnchor="middle">
              {d.text}
            </text>
          </g>
        )
      })}
      {walls
        .filter((x) => !x.quiet && x.name)
        .map((x) => {
          const s = nameSpot(asRoad(x))
          return (
            <text key={`n${x.id}`} className="lx-map-road-name" x={s.x} y={s.y} textAnchor="middle" transform={`rotate(${s.deg} ${s.x} ${s.y})`} fill={traced.includes(x.id) ? colourOf(x.id) : '#1d2238'}>
              {x.name}
            </text>
          )
        })}
      {onPick &&
        walls.map((x) => (
          <line
            key={`h${x.id}`}
            className="lx-map-hit"
            x1={x.a[0]}
            y1={x.a[1]}
            x2={x.b[0]}
            y2={x.b[1]}
            stroke="transparent"
            strokeWidth={5}
            onClick={(e) => {
              e.stopPropagation()
              onPick(x.id)
            }}
          >
            <title>{x.name ?? x.id}</title>
          </line>
        ))}
    </svg>
  )
}

/** A floor plan with questions under it, the walls traced as each one comes up. */
export function PlanAsk({
  plan,
  qs,
  intro,
  title,
  kicker,
  caption,
  tag = 'mathematics around us',
  scene = 'class',
  width = 32,
}: {
  plan: Omit<Parameters<typeof FloorPlan>[0], 'marks' | 'onPick' | 'picked'>
  qs: MapQ[]
  intro?: ReactNode
  title?: string
  kicker?: string
  caption?: ReactNode
  tag?: string
  scene?: Scene
  width?: number
}) {
  return (
    <AskAbout
      tag={tag}
      scene={scene}
      intro={intro}
      qs={qs}
      visual={(qi, done) => {
        const q = qs[Math.min(qi, qs.length - 1)]
        return (
          <Snap title={title} kicker={kicker} caption={caption} width={width}>
            <FloorPlan {...plan} marks={done ? { trace: q.trace, ...q.marks } : { trace: q.trace }} />
          </Snap>
        )
      }}
    />
  )
}

// ---------------------------------------------------------------------------
// Printed and posted things: signs, receipts, labels, boards
// ---------------------------------------------------------------------------

/** A park, zoo or community-centre notice board on two posts. */
export function InfoSign({
  title,
  sub,
  rows,
  note,
  tone = 'green',
  posts = true,
}: {
  title: string
  sub?: string
  rows: { label: ReactNode; value: ReactNode }[]
  note?: ReactNode
  tone?: 'green' | 'blue' | 'red' | 'brown'
  posts?: boolean
}) {
  return (
    <div style={{ display: 'grid', justifyItems: 'center' }}>
      <div className={`lx-sign is-${tone}`}>
        <span className="lx-sign-bolt" style={{ left: '0.5em', top: '0.5em' }} />
        <span className="lx-sign-bolt" style={{ right: '0.5em', top: '0.5em' }} />
        <div className="lx-sign-head">
          <b>{title}</b>
          {sub && <small>{sub}</small>}
        </div>
        <div className="lx-sign-rows">
          {rows.map((r, i) => (
            <div className="lx-sign-row" key={i}>
              <span>{r.label}</span>
              <b>{r.value}</b>
            </div>
          ))}
        </div>
        {note && <div className="lx-sign-note">{note}</div>}
      </div>
      {posts && (
        <div className="lx-sign-posts">
          <i />
          <i />
        </div>
      )}
    </div>
  )
}

export type TillLine = { qty?: number; item: string; each?: string; amount: string; note?: string }

/** A till receipt, torn off at the bottom. */
export function Receipt({ shop, addr, lines, total, paid, change, note }: { shop: string; addr?: string; lines: TillLine[]; total?: string; paid?: string; change?: string; note?: ReactNode }) {
  return (
    <div className="lx-receipt">
      <h4>{shop}</h4>
      {addr && <p className="lx-r-addr">{withFracs(addr)}</p>}
      <hr />
      {lines.map((l, i) => (
        <div className="lx-r-line" key={i}>
          <span>{withFracs(l.qty ?? '')}</span>
          <span>{withFracs(l.item)}</span>
          <span>{withFracs(l.amount)}</span>
          {(l.each || l.note) && <small>{l.each ? `${l.qty} × ${l.each}` : l.note}</small>}
        </div>
      ))}
      <hr />
      {total && (
        <div className="lx-r-tot is-big">
          <span>TOTAL</span>
          <span>{total}</span>
        </div>
      )}
      {paid && (
        <div className="lx-r-tot">
          <span>CASH</span>
          <span>{paid}</span>
        </div>
      )}
      {change && (
        <div className="lx-r-tot">
          <span>CHANGE</span>
          <span>{change}</span>
        </div>
      )}
      {note && <p className="lx-r-addr">{withFracs(note)}</p>}
      <svg className="lx-r-zig" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden>
        <path d="M0 0 L100 0 L100 2 L96 6 L92 2 L88 6 L84 2 L80 6 L76 2 L72 6 L68 2 L64 6 L60 2 L56 6 L52 2 L48 6 L44 2 L40 6 L36 2 L32 6 L28 2 L24 6 L20 2 L16 6 L12 2 L8 6 L4 2 L0 6 Z" fill="#fffdf5" />
      </svg>
    </div>
  )
}

/** A supermarket shelf-edge label: name, size, big price, unit price, barcode. */
export function ShelfLabel({ item, size, price, unit, offer, was }: { item: string; size?: string; price: string; unit?: string; offer?: string; was?: string }) {
  const bars = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2]
  const [dollars, cents] = price.replace('$', '').split('.')
  return (
    <div className={`lx-label ${offer ? 'is-offer' : ''}`}>
      <div className="lx-label-top">
        {withFracs(offer ?? item)}
        <small>{withFracs(offer ? item : size)}</small>
      </div>
      <div className="lx-label-price">
        <i>$</i>
        <b>{dollars}</b>
        <i>.{cents ?? '00'}</i>
      </div>
      <div className="lx-label-unit">
        {was && <s>was {was} · </s>}
        {unit ?? size}
      </div>
      <div className="lx-label-bar" aria-hidden>
        {bars.map((b, i) => (
          <i key={i} style={{ flexGrow: b, height: `${70 + (i % 3) * 10}%` }} />
        ))}
      </div>
    </div>
  )
}

export const ShelfRow = ({ children }: { children: ReactNode }) => <div className="lx-shelf">{children}</div>

/** A station or bus-interchange departure board. */
export function DepartureBoard({
  title,
  now,
  cols,
  rows,
  foot,
}: {
  title: string
  now?: string
  cols: string[]
  rows: (string | number)[][]
  foot?: ReactNode
}) {
  const hiRow = (r: (string | number)[]) => String(r[r.length - 1]).toLowerCase().includes('now')
  return (
    <div className="lx-depboard">
      <div className="lx-depboard-head">
        <b>{title}</b>
        {now && <span>time now {now}</span>}
      </div>
      <div className="lx-depboard-grid" style={{ gridTemplateColumns: `repeat(${cols.length}, auto)` }}>
        {cols.map((c, i) => (
          <span key={`h${i}`} className={`is-head ${i > 0 ? 'is-num' : ''}`}>
            {withFracs(c)}
          </span>
        ))}
        {rows.flatMap((r, ri) =>
          r.map((cell, ci) => (
            <span key={`${ri}-${ci}`} className={`${ci > 0 ? 'is-num' : ''} ${hiRow(r) ? 'is-hi' : ''}`}>
              {withFracs(cell)}
            </span>
          ))
        )}
      </div>
      {foot && <div className="lx-depboard-foot">{foot}</div>}
    </div>
  )
}

/** A sports-day scoreboard. */
export function Scoreboard({ title, rows, foot }: { title: string; rows: { team: string; score: ReactNode; colour: string }[]; foot?: ReactNode }) {
  return (
    <div className="lx-score">
      <div className="lx-score-head">{title}</div>
      {rows.map((r) => (
        <div className="lx-score-row" key={r.team}>
          <i style={{ background: r.colour }} />
          <span>{r.team}</span>
          <b>{r.score}</b>
        </div>
      ))}
      {foot && <div className="lx-score-foot">{foot}</div>}
    </div>
  )
}

/** A recipe card: the amounts are where the fractions live. */
export function RecipeCard({ title, serves, items, steps }: { title: string; serves?: string; items: { amount: ReactNode; what: string }[]; steps?: ReactNode[] }) {
  return (
    <div className="lx-recipe">
      <div className="lx-recipe-head">
        <b>{title}</b>
        {serves && <small>{serves}</small>}
      </div>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            <em>{withFracs(it.amount)}</em>
            <span>{it.what}</span>
          </li>
        ))}
      </ul>
      {steps && (
        <ol>
          {steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      )}
    </div>
  )
}

/** A road signpost: places and how far away they are. */
export function Signpost({ arms }: { arms: { place: string; dist: string; dir?: 'left' | 'right'; tone?: 'green' | 'blue' }[] }) {
  return (
    <div className="lx-signpost">
      <div className="lx-signpost-arms">
        {arms.map((a, i) => (
          <div key={i} className={`lx-signpost-arm is-${a.dir ?? 'right'} ${a.tone === 'blue' ? 'is-blue' : ''}`}>
            <span>{a.place}</span>
            <b>{a.dist}</b>
          </div>
        ))}
      </div>
      <div className="lx-signpost-post" />
    </div>
  )
}

/** A printed board: a timetable, a fare chart, a price list, a class tally. */
export function DataBoard({
  title,
  sub,
  head,
  rows,
  foot,
  hiRow,
  hiCell,
}: {
  title: string
  sub?: string
  head: ReactNode[]
  rows: ReactNode[][]
  foot?: ReactNode
  hiRow?: number
  hiCell?: [number, number]
}) {
  const numeric = (i: number) => i > 0
  return (
    <div className="lx-dboard">
      <div className="lx-dboard-head">
        {title}
        {sub && <small>{sub}</small>}
      </div>
      <table>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className={numeric(i) ? 'is-num' : ''}>
                {withFracs(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={hiRow === ri ? 'is-hi' : ''}>
              {r.map((c, ci) => (
                <td key={ci} className={`${numeric(ci) ? 'is-num' : ''} ${hiCell && hiCell[0] === ri && hiCell[1] === ci ? 'is-hi' : ''}`}>
                  {withFracs(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {foot && <div className="lx-dboard-foot">{foot}</div>}
    </div>
  )
}

/** The button panel inside a lift: which floor are we on? */
export function LiftPanel({ floors, at, lit = [] }: { floors: (string | number)[]; at: string | number; lit?: (string | number)[] }) {
  return (
    <div className="lx-liftpanel">
      <div className="lx-liftpanel-read">{at}</div>
      <div className="lx-liftpanel-keys">
        {[...floors].reverse().map((f) => (
          <span key={String(f)} className={`lx-liftpanel-key ${lit.includes(f) || f === at ? 'is-on' : ''}`}>
            {f}
          </span>
        ))}
      </div>
    </div>
  )
}

/** Drink bottles and cartons on a shelf, each with what it holds printed on it. */
export function Bottles({ items }: { items: { label: string; ml: number; of: number; tone?: string; shape?: 'bottle' | 'carton' | 'can' }[] }) {
  return (
    <div className="lx-bottles">
      {items.map((it, i) => {
        const h = 42 + Math.round((it.ml / Math.max(...items.map((x) => x.ml))) * 48)
        const fill = Math.max(2, Math.round((it.of / it.ml) * (h - 6)))
        const tone = it.tone ?? '#ff9a2e'
        return (
          <div className="lx-bottle" key={i}>
            <svg viewBox={`0 0 26 ${h + 10}`} style={{ height: `${(h + 10) / 11}em`, width: 'auto' }}>
              {it.shape === 'carton' ? (
                <path d={`M3 8 L13 2 L23 8 L23 ${h + 8} L3 ${h + 8} Z`} fill="#fff" stroke="#1d2238" strokeWidth={1.4} />
              ) : it.shape === 'can' ? (
                <rect x={4} y={6} width={18} height={h + 2} rx={2.5} fill="#fff" stroke="#1d2238" strokeWidth={1.4} />
              ) : (
                <path d={`M10 2 L16 2 L16 7 Q23 10 23 18 L23 ${h + 8} L3 ${h + 8} L3 18 Q3 10 10 7 Z`} fill="#fff" stroke="#1d2238" strokeWidth={1.4} />
              )}
              <rect x={5} y={h + 7 - fill} width={16} height={fill} fill={tone} opacity={0.85} />
              <rect x={2} y={h * 0.5} width={22} height={10} fill="#fffdf2" stroke="#1d2238" strokeWidth={0.8} />
              <text x={13} y={h * 0.5 + 7.4} textAnchor="middle" fontSize={6.2} fontWeight={800} fill="#1d2238">
                {it.ml >= 1000 ? `${it.ml / 1000} l` : `${it.ml} ml`}
              </text>
            </svg>
            <span>{it.label}</span>
          </div>
        )
      })}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Hunting for angles in a real place
// ---------------------------------------------------------------------------

export type AngleSpot = {
  id: string
  /** The corner itself. */
  at: Pt
  /** A point along each arm of the angle. */
  arms: [Pt, Pt]
  /** What the child is looking at: "the top of the slide". */
  what: string
}

const degOf = (s: AngleSpot) => {
  const v1 = [s.arms[0][0] - s.at[0], s.arms[0][1] - s.at[1]]
  const v2 = [s.arms[1][0] - s.at[0], s.arms[1][1] - s.at[1]]
  const cos = (v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(v1[0], v1[1]) * Math.hypot(v2[0], v2[1]))
  return (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI
}

export const angleKindOf = (deg: number) => (Math.abs(deg - 90) < 4 ? 'right angle' : deg < 90 ? 'acute angle' : 'obtuse angle')

/**
 * A real place, drawn, with the angles in it ringed. Tap a ring, say what kind
 * of angle it is, and the arms and the arc are drawn on top of the picture.
 */
export function AngleHunt({ art, spots, caption, title, w = 160, h = 100, width = 34 }: { art: ReactNode; spots: AngleSpot[]; caption?: ReactNode; title?: string; w?: number; h?: number; width?: number }) {
  const [now, setNow] = useState<string | null>(null)
  const [done, setDone] = useState<Record<string, boolean>>({})
  const chk = useCheck()
  const spot = spots.find((s) => s.id === now) ?? null
  const all = spots.every((s) => done[s.id])

  function answer(kind: string) {
    if (!spot) return
    const ok = kind === angleKindOf(degOf(spot))
    if (ok) {
      const nd = { ...done, [spot.id]: true }
      setDone(nd)
      setNow(null)
      if (spots.every((s) => nd[s.id])) chk.check(true)
      else sfx.yes()
    } else sfx.no()
  }

  const arc = (s: AngleSpot) => {
    const r = 9
    const p = (arm: Pt): Pt => {
      const d = Math.hypot(arm[0] - s.at[0], arm[1] - s.at[1]) || 1
      return [s.at[0] + ((arm[0] - s.at[0]) / d) * r, s.at[1] + ((arm[1] - s.at[1]) / d) * r]
    }
    const [p1, p2] = [p(s.arms[0]), p(s.arms[1])]
    const big = degOf(s) > 180 ? 1 : 0
    const sweep = (s.arms[0][0] - s.at[0]) * (s.arms[1][1] - s.at[1]) - (s.arms[0][1] - s.at[1]) * (s.arms[1][0] - s.at[0]) > 0 ? 1 : 0
    return (
      <g>
        <line x1={s.at[0]} y1={s.at[1]} x2={s.arms[0][0]} y2={s.arms[0][1]} stroke="#e8423f" strokeWidth={1.2} strokeLinecap="round" />
        <line x1={s.at[0]} y1={s.at[1]} x2={s.arms[1][0]} y2={s.arms[1][1]} stroke="#e8423f" strokeWidth={1.2} strokeLinecap="round" />
        <path d={`M${p1[0]} ${p1[1]} A${r} ${r} 0 ${big} ${sweep} ${p2[0]} ${p2[1]}`} fill="none" stroke="#1d2238" strokeWidth={0.9} />
      </g>
    )
  }

  return (
    <Act more={<ActMore at={Object.keys(done).length} pages={() => taskPages({ task: <>What kind of angle is each ringed corner?</>, visual: art, lines: [`Compare each angle with a square corner (90°) || hold a set square or a folded paper corner against it`, ...spots.map((s) => { const d = degOf(s); const k = Math.abs(d - 90) < 6 ? 'right angle' : d < 90 ? 'smaller than a right angle' : 'bigger than a right angle'; return `${s.what}: *${k}* || about ${Math.round(d / 5) * 5}°` })], check: [`Square corners fit the set square exactly || the others are narrower or wider`] })} />}
      tag="angles around us"
      scene="park"
      prompt={
        all ? (
          <>Every angle found. Now hunt for angles in your own classroom!</>
        ) : spot ? (
          <>
            {spot.what}: <b>what kind of angle is this?</b>
          </>
        ) : (
          <>Tap a ringed corner in the picture. <b>{spots.length - Object.keys(done).length} to go.</b></>
        )
      }
      status={<Feedback state={chk.v} right="All of them! Right angles, acute angles and obtuse angles are everywhere." />}
      tools={
        spot ? (
          <>
            {['acute angle', 'right angle', 'obtuse angle'].map((k) => (
              <Btn key={k} tone={k === 'right angle' ? 'go' : k === 'acute angle' ? 'blue' : 'pink'} onClick={() => answer(k)}>
                {k}
              </Btn>
            ))}
            <Btn tone="warn" onClick={() => setNow(null)}>
              back
            </Btn>
          </>
        ) : (
          <Btn
            tone="warn"
            onClick={() => {
              setDone({})
              setNow(null)
              chk.reset()
            }}
          >
            start again
          </Btn>
        )
      }
    >
      <div className="lx-ahunt">
        <Snap title={title} caption={caption} width={width}>
          <svg viewBox={`0 0 ${w} ${h}`} role="img">
            {art}
            {spots.map((s) => (
              <g
                key={s.id}
                className={`lx-ahunt-spot ${done[s.id] ? 'is-done' : ''} ${now === s.id ? 'is-now' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  if (!done[s.id]) {
                    setNow(s.id)
                    sfx.blip()
                  }
                }}
              >
                <circle cx={s.at[0]} cy={s.at[1]} r={6} />
                {(done[s.id] || now === s.id) && arc(s)}
                {done[s.id] && (
                  <text x={s.at[0]} y={s.at[1] - 8} textAnchor="middle" fontSize={4.4} fontWeight={800} fill="#1f6b33" stroke="#fff" strokeWidth={1.4} paintOrder="stroke">
                    {angleKindOf(degOf(s)).split(' ')[0]}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </Snap>
        <div className="lx-ahunt-tally">
          {(['acute angle', 'right angle', 'obtuse angle'] as const).map((k) => (
            <span key={k}>
              {k}: {spots.filter((s) => done[s.id] && angleKindOf(degOf(s)) === k).length} of {spots.filter((s) => angleKindOf(degOf(s)) === k).length}
            </span>
          ))}
        </div>
        {all && <Confetti />}
      </div>
    </Act>
  )
}

// ---------------------------------------------------------------------------
// Drawn places. Plain SVG, no sprites: the point is that they look real.
// ---------------------------------------------------------------------------

/** A corner of a neighbourhood playground: slide, ladder, see-saw, lamp, bench. */
export const PLAYGROUND_ART = (
  <>
    <rect x={0} y={0} width={160} height={70} fill="#cfe9fb" />
    <circle cx={132} cy={14} r={8} fill="#ffe9a8" />
    <rect x={0} y={70} width={160} height={30} fill="#b6d78f" />
    <rect x={0} y={70} width={160} height={2.4} fill="#8fb86a" />
    {/* block of flats behind */}
    <rect x={6} y={26} width={34} height={44} fill="#e4ddcc" stroke="#9aa3b5" strokeWidth={1} />
    {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={11 + c * 9} y={31 + r * 10} width={6} height={6} fill="#9cc6e8" stroke="#6b7285" strokeWidth={0.5} />))}
    {/* tree */}
    <rect x={150} y={50} width={3.4} height={22} fill="#8a6338" />
    <circle cx={151.8} cy={46} r={11} fill="#7fbf63" />
    {/* the slide: a frame, a ladder, a sloping chute */}
    <rect x={64} y={34} width={22} height={3} fill="#e07a3f" stroke="#1d2238" strokeWidth={0.8} />
    <rect x={64} y={36} width={2.6} height={34} fill="#8b93a6" stroke="#1d2238" strokeWidth={0.6} />
    <rect x={83} y={36} width={2.6} height={34} fill="#8b93a6" stroke="#1d2238" strokeWidth={0.6} />
    <path d="M86 36 L110 70 L105 70 L81.5 37 Z" fill="#f2b23c" stroke="#1d2238" strokeWidth={0.9} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={54} y={41 + i * 7.5} width={12} height={2} fill="#8b93a6" stroke="#1d2238" strokeWidth={0.5} />
    ))}
    <line x1={53} y1={38} x2={53} y2={70} stroke="#6b7285" strokeWidth={2.2} />
    {/* see-saw */}
    <path d="M118 70 L126 56 L134 70 Z" fill="#9aa3b5" stroke="#1d2238" strokeWidth={0.8} />
    <rect x={110} y={48} width={32} height={2.6} fill="#e8423f" stroke="#1d2238" strokeWidth={0.7} transform="rotate(-14 126 49)" />
    {/* lamp post, standing square on the path */}
    <rect x={88} y={18} width={2.6} height={52} fill="#4a5470" />
    <rect x={84} y={14} width={11} height={4.4} rx={1.6} fill="#ffd23f" stroke="#1d2238" strokeWidth={0.7} />
    {/* bench */}
    <rect x={18} y={62} width={22} height={2.4} fill="#c08a4a" stroke="#1d2238" strokeWidth={0.6} />
    <rect x={18} y={55} width={22} height={2.2} fill="#c08a4a" stroke="#1d2238" strokeWidth={0.6} transform="rotate(-8 29 56)" />
    <rect x={20} y={64} width={2} height={6} fill="#6b7285" />
    <rect x={36} y={64} width={2} height={6} fill="#6b7285" />
    {/* kite in the sky */}
    <path d="M124 30 L132 24 L140 30 L132 42 Z" fill="#ff8fb8" stroke="#1d2238" strokeWidth={0.8} />
    <line x1={132} y1={42} x2={126} y2={60} stroke="#1d2238" strokeWidth={0.5} />
  </>
)

export const PLAYGROUND_ANGLES: AngleSpot[] = [
  { id: 'slide-top', at: [85, 36], arms: [[65, 36], [109, 69]], what: 'The chute meets the top bar of the slide' },
  { id: 'slide-ground', at: [109, 70], arms: [[86, 37], [146, 70]], what: 'The bottom of the chute meets the ground' },
  { id: 'lamp', at: [89, 70], arms: [[89, 20], [116, 70]], what: 'The lamp post meets the ground' },
  { id: 'seesaw', at: [126, 49], arms: [[111, 53], [126, 70]], what: 'The see-saw plank and its post' },
  { id: 'bench', at: [29, 62], arms: [[18, 62], [23, 52]], what: 'The seat of the bench and its back' },
  { id: 'kite', at: [132, 24], arms: [[124, 30], [140, 30]], what: 'The top tip of the kite' },
  { id: 'ladder', at: [53, 70], arms: [[53, 38], [24, 70]], what: 'The ladder of the slide meets the ground' },
]

/** A street corner: a crossing, a shophouse facade, railings and a zebra crossing. */
export const STREET_ART = (
  <>
    <rect x={0} y={0} width={160} height={48} fill="#dceefb" />
    <rect x={0} y={48} width={160} height={52} fill="#d8d4c8" />
    {/* shophouse row */}
    <rect x={4} y={12} width={52} height={36} fill="#f0e3cd" stroke="#8b7f66" strokeWidth={1} />
    <path d="M2 12 L30 2 L58 12 Z" fill="#c8705a" stroke="#1d2238" strokeWidth={0.9} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={9 + i * 16} y={18} width={11} height={12} fill="#9cc6e8" stroke="#6b7285" strokeWidth={0.7} />
    ))}
    <rect x={22} y={34} width={14} height={14} fill="#8a6338" stroke="#1d2238" strokeWidth={0.8} />
    <rect x={92} y={6} width={44} height={42} fill="#e6e2d6" stroke="#8b7f66" strokeWidth={1} />
    {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={97 + c * 14} y={11 + r * 10} width={9} height={6.4} fill="#a8cde8" stroke="#6b7285" strokeWidth={0.5} />))}
    {/* road, kerbs and a zebra crossing */}
    <rect x={0} y={56} width={160} height={30} fill="#5f6475" />
    <rect x={0} y={54} width={160} height={2.6} fill="#eceadf" />
    <rect x={0} y={86} width={160} height={2.6} fill="#eceadf" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={62 + i * 9} y={56} width={5.4} height={30} fill="#f4f2e8" />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <rect key={`d${i}`} x={6 + i * 13} y={70} width={8} height={1.8} fill="#ffe24a" />
    ))}
    {/* railings along the pavement */}
    <line x1={2} y1={52} x2={56} y2={52} stroke="#4a5470" strokeWidth={1.4} />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={`r${i}`} x1={6 + i * 12} y1={44} x2={6 + i * 12} y2={53} stroke="#4a5470" strokeWidth={1.1} />
    ))}
    {/* a leaning ladder and a traffic light */}
    <line x1={150} y1={48} x2={136} y2={16} stroke="#c08a4a" strokeWidth={1.8} />
    <rect x={76} y={20} width={2.6} height={34} fill="#4a5470" />
    <rect x={72} y={10} width={11} height={12} rx={1.6} fill="#2b3148" stroke="#1d2238" strokeWidth={0.8} />
    <circle cx={77.5} cy={13.6} r={2} fill="#e8423f" />
    <circle cx={77.5} cy={18.4} r={2} fill="#4fc35a" />
  </>
)

export const STREET_ANGLES: AngleSpot[] = [
  { id: 'roof-left', at: [30, 2], arms: [[2, 12], [58, 12]], what: 'The tip of the shophouse roof' },
  { id: 'roof-foot', at: [58, 12], arms: [[30, 2], [56, 12]], what: 'Where the roof meets the wall' },
  { id: 'light', at: [77, 54], arms: [[77, 20], [130, 54]], what: 'The traffic-light post meets the pavement' },
  { id: 'ladder', at: [150, 48], arms: [[136, 16], [120, 48]], what: 'The ladder leaning on the pavement' },
  { id: 'window', at: [97, 11], arms: [[106, 11], [97, 17.4]], what: 'The corner of a window' },
  { id: 'rail', at: [30, 52], arms: [[30, 44], [56, 52]], what: 'A railing bar meets the handrail' },
]

// ---------------------------------------------------------------------------
// Ready-made places, so a deck can just point at one
// ---------------------------------------------------------------------------

/**
 * Nutmeg Rise: an ordinary housing estate. Two long roads run across it and
 * two run up and down, so most of the streets are parallel or perpendicular —
 * and Kopi Lane cuts the corner off, so some are neither.
 */
export const ESTATE_MAP: MapSpec = {
  w: 100,
  h: 66,
  scale: '100 m',
  patches: [
    { kind: 'school', pts: [[3, 19], [21, 19], [21, 37], [3, 37]], name: 'school' },
    { kind: 'field', pts: [[3, 38], [21, 38], [21, 46], [3, 46]], name: 'school field' },
    { kind: 'park', pts: [[29, 45], [62, 45], [62, 53], [29, 53]], name: 'Rise Park', nameAt: [33, 52.2] },
    { kind: 'water', pts: [[40, 47], [52, 47], [55, 51], [38, 51]] },
    { kind: 'block', pts: [[29, 18], [44, 18], [44, 37], [29, 37]], name: 'Blk 101' },
    { kind: 'block', pts: [[48, 18], [62, 18], [62, 37], [48, 37]], name: 'Blk 102' },
    { kind: 'block', pts: [[70, 18], [86, 18], [86, 30], [70, 30]], name: 'Blk 110' },
    { kind: 'carpark', pts: [[70, 33], [86, 33], [86, 37], [70, 37]], name: 'car park' },
    { kind: 'block', pts: [[6, 1], [20, 1], [20, 9], [6, 9]], name: 'market' },
    { kind: 'block', pts: [[68, 45], [80, 45], [80, 53], [68, 53]], name: 'library' },
    { kind: 'roof', pts: [[29, 1], [48, 1], [48, 9], [29, 9]], name: 'Rise MRT' },
  ],
  roads: [
    { id: 'mango', name: 'Mango Road', kind: 'main', pts: [[0, 13], [100, 13]], labelAt: 0.14 },
    { id: 'clove', name: 'Clove Road', kind: 'main', pts: [[0, 41], [100, 41]], labelAt: 0.72 },
    { id: 'nutmeg', name: 'Nutmeg Walk', kind: 'lane', pts: [[8, 57], [92, 57]], labelAt: 0.22 },
    { id: 'fig', name: 'Fig Street', kind: 'street', pts: [[24, 0], [24, 66]], labelAt: 0.24 },
    { id: 'durian', name: 'Durian Avenue', kind: 'street', pts: [[66, 0], [66, 66]], labelAt: 0.78 },
    { id: 'kopi', name: 'Kopi Lane', kind: 'lane', pts: [[66, 66], [100, 30]], labelAt: 0.5 },
    { id: 'parkpath', name: 'park path', kind: 'path', pts: [[29, 49], [62, 49]], quiet: true },
  ],
}

/**
 * Riverside: a town centre. The railway and Station Road run side by side, the
 * river wanders through, and Old Mill Road is on the slant.
 */
export const TOWN_MAP: MapSpec = {
  w: 100,
  h: 66,
  scale: '200 m',
  patches: [
    { kind: 'water', pts: [[0, 52], [30, 49], [62, 57], [100, 51], [100, 62], [62, 66], [30, 58], [0, 62]], name: 'River Pandan', nameAt: [16, 58] },
    { kind: 'park', pts: [[4, 26], [30, 26], [30, 42], [4, 42]], name: 'Riverside Park', nameAt: [17, 39] },
    { kind: 'block', pts: [[38, 24], [58, 24], [58, 41], [38, 41]], name: 'Town Hall' },
    { kind: 'block', pts: [[64, 26], [78, 26], [78, 41], [64, 41]], name: 'shops' },
    { kind: 'block', pts: [[86, 26], [98, 26], [98, 41], [86, 41]], name: 'hawker', nameAt: [92, 31] },
    { kind: 'roof', pts: [[30, 6], [62, 6], [62, 13], [30, 13]], name: 'Riverside Station' },
    { kind: 'carpark', pts: [[64, 7], [78, 7], [78, 13], [64, 13]], name: 'car park', nameAt: [71, 11] },
  ],
  roads: [
    { id: 'rail', name: 'railway line', kind: 'rail', pts: [[0, 3], [100, 3]], labelAt: 0.2 },
    { id: 'station', name: 'Station Road', kind: 'main', pts: [[0, 19], [100, 19]], labelAt: 0.14 },
    { id: 'market', name: 'Market Street', kind: 'street', pts: [[4, 45], [96, 45]], labelAt: 0.62 },
    { id: 'bridge', name: 'Bridge Road', kind: 'main', pts: [[34, 0], [34, 66]], labelAt: 0.26 },
    { id: 'temple', name: 'Temple Street', kind: 'street', pts: [[81, 3], [81, 45]], labelAt: 0.62 },
    { id: 'mill', name: 'Old Mill Road', kind: 'street', pts: [[0, 40], [34, 19]], labelAt: 0.5 },
    { id: 'towpath', name: 'river towpath', kind: 'path', pts: [[4, 54], [30, 51], [62, 59], [96, 53]], quiet: true },
  ],
}

/** A flat on the fifth floor: the walls are lettered so we can talk about them. */
export const FLAT_PLAN = {
  w: 100,
  h: 66,
  rooms: [
    { name: 'living room', pts: [[14, 10], [54, 10], [54, 38], [14, 38]] as Pt[] },
    { name: 'kitchen', pts: [[54, 10], [86, 10], [86, 30], [54, 30]] as Pt[], tone: 'wet' as const },
    { name: 'bedroom', pts: [[14, 38], [48, 38], [48, 58], [14, 58]] as Pt[] },
    { name: 'bathroom', pts: [[54, 30], [72, 30], [72, 44], [54, 44]] as Pt[], tone: 'wet' as const },
    { name: 'balcony', pts: [[72, 44], [86, 44], [86, 58], [72, 58]] as Pt[], tone: 'out' as const },
    { name: 'store', pts: [[72, 30], [86, 30], [86, 44], [72, 44]] as Pt[], tone: 'core' as const },
    { name: 'dining', pts: [[54, 44], [72, 44], [72, 58], [54, 58]] as Pt[] },
    { name: 'hall', pts: [[48, 38], [54, 38], [54, 58], [48, 58]] as Pt[], tone: 'core' as const },
  ],
  walls: [
    { id: 'AB', name: 'AB', a: [14, 10] as Pt, b: [86, 10] as Pt },
    { id: 'BC', name: 'BC', a: [86, 10] as Pt, b: [86, 58] as Pt },
    { id: 'CD', name: 'CD', a: [86, 58] as Pt, b: [14, 58] as Pt },
    { id: 'DA', name: 'DA', a: [14, 58] as Pt, b: [14, 10] as Pt },
    { id: 'PQ', name: 'PQ', a: [54, 10] as Pt, b: [54, 58] as Pt },
    { id: 'RS', name: 'RS', a: [14, 38] as Pt, b: [54, 38] as Pt },
    { id: 'TU', name: 'TU', a: [54, 30] as Pt, b: [86, 30] as Pt },
  ],
  doors: [
    { at: [50, 38] as Pt, along: 'x' as const, size: 4 },
    { at: [54, 46] as Pt, along: 'y' as const, size: 4 },
  ],
  dims: [
    { a: [14, 62] as Pt, b: [86, 62] as Pt, text: '12 m' },
    { a: [90, 10] as Pt, b: [90, 58] as Pt, text: '8 m' },
  ],
}

/** A classroom block: a long corridor with rooms off it. */
export const SCHOOL_PLAN = {
  w: 100,
  h: 58,
  rooms: [
    { name: 'corridor', pts: [[6, 34], [94, 34], [94, 42], [6, 42]] as Pt[], tone: 'core' as const },
    { name: '3 Resilience', pts: [[6, 8], [34, 8], [34, 34], [6, 34]] as Pt[] },
    { name: '3 Respect', pts: [[34, 8], [62, 8], [62, 34], [34, 34]] as Pt[] },
    { name: 'art room', pts: [[62, 8], [94, 8], [94, 34], [62, 34]] as Pt[] },
    { name: 'courtyard', pts: [[6, 42], [94, 42], [94, 52], [6, 52]] as Pt[], tone: 'out' as const },
  ],
  walls: [
    { id: 'AB', name: 'AB', a: [6, 8] as Pt, b: [94, 8] as Pt },
    { id: 'CD', name: 'CD', a: [6, 34] as Pt, b: [94, 34] as Pt, labelAt: 0.85 },
    { id: 'EF', name: 'EF', a: [6, 42] as Pt, b: [94, 42] as Pt },
    { id: 'GH', name: 'GH', a: [34, 8] as Pt, b: [34, 34] as Pt },
    { id: 'JK', name: 'JK', a: [62, 8] as Pt, b: [62, 34] as Pt },
    { id: 'LM', name: 'LM', a: [6, 8] as Pt, b: [6, 42] as Pt },
  ],
  doors: [
    { at: [18, 34] as Pt, along: 'x' as const, size: 5, flip: true },
    { at: [46, 34] as Pt, along: 'x' as const, size: 5, flip: true },
    { at: [74, 34] as Pt, along: 'x' as const, size: 5, flip: true },
  ],
}
