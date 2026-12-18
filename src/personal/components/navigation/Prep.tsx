import { useState } from 'react'
import { Btn, Card, Pills, Stat, soft } from '../military/shared'
import { MARGIN, SHEET } from '../../lib/navigation/sheet'
import { MapSheet } from './Sheet'
import { BarScale } from './Measure'
import { toX, toY } from '../../lib/navigation/terrain'

/** Every lettered item round the sheet, as a hotspot you can click. */
export function MarginTour({ color }: { color: string }) {
  const [key, setKey] = useState<string | null>('b')
  const item = MARGIN.find((m) => m.key === key) ?? null
  const W = 420
  const H = 300
  const M = 46
  function pos(m: typeof MARGIN[number]) {
    if (m.side === 'top') return { x: M + m.at * (W - 2 * M), y: M / 2 }
    if (m.side === 'bottom') return { x: M + m.at * (W - 2 * M), y: H - M / 2 }
    if (m.side === 'left') return { x: M / 2, y: M + m.at * (H - 2 * M) }
    return { x: W - M / 2, y: M + m.at * (H - 2 * M) }
  }
  return (
    <Card
      title="Marginal information"
      color={color}
      note="The margin is not decoration and it is not a title block. It is sixteen answers to questions you will ask in the dark, and every one of them is printed because somebody once got it wrong without it."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxHeight: 340 }} role="img" aria-label="Diagram of a map sheet with its margin items lettered">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" stroke="var(--line)" />
        <rect x={M} y={M} width={W - 2 * M} height={H - 2 * M} fill="#f3eddf" stroke="var(--ink)" strokeWidth={1.5} />
        <text x={W / 2} y={M + (H - 2 * M) / 2} textAnchor="middle" fontSize={12} fill="var(--ink-soft)" letterSpacing={2}>
          THE MAP ITSELF
        </text>
        {/* Border ticks: blue grid, red geographic. */}
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <line x1={M + (i * (W - 2 * M)) / 8} y1={M} x2={M + (i * (W - 2 * M)) / 8} y2={M - 7} stroke="#2f6fb5" strokeWidth={2} />
            <line x1={M + (i * (W - 2 * M)) / 8} y1={M - 9} x2={M + (i * (W - 2 * M)) / 8} y2={M - 14} stroke="#c0392b" strokeWidth={2} />
          </g>
        ))}
        {MARGIN.map((m) => {
          const p = pos(m)
          const on = key === m.key
          return (
            <g key={m.key} onClick={() => setKey(m.key)} style={{ cursor: 'pointer' }}>
              <circle cx={p.x} cy={p.y} r={on ? 13 : 11} fill={on ? color : 'var(--surface)'} stroke="var(--ink)" strokeWidth={on ? 2.5 : 1.4} />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={on ? 'var(--surface)' : 'var(--ink)'}>
                {m.key}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="flex flex-wrap gap-1.5">
        {MARGIN.map((m) => (
          <Btn key={m.key} onClick={() => setKey(m.key)} active={key === m.key}>
            {m.key} · {m.title}
          </Btn>
        ))}
      </div>
      {item && (
        <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: color, borderLeftWidth: 5, background: 'var(--paper-2)' }}>
          <p className="eyebrow">{item.side} margin</p>
          <p className="text-sm font-bold">
            {item.key}. {item.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed">{item.body}</p>
          {item.printed && (
            <pre className="mt-2 overflow-x-auto rounded-[var(--radius)] border p-2 font-mono text-[11px] leading-relaxed" style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}>
              {item.printed.join('\n')}
            </pre>
          )}
          <p className="mt-2 text-xs font-bold" style={{ color }}>
            Answers: {item.answers}
          </p>
        </div>
      )}
    </Card>
  )
}

/** The margin as a quiz: here is the question, which letter answers it? */
export function MarginDrill({ color }: { color: string }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState({ right: 0, asked: 0 })
  const q = MARGIN[i % MARGIN.length]
  const options = [q, ...MARGIN.filter((m) => m.key !== q.key)].slice(0, 4).sort((a, b) => (a.key + i).localeCompare(b.key + (i % 3)))
  return (
    <Card title="Which part of the margin answers this?" color={color} note="If you can route a question to a letter, you never read the whole margin again — you go straight to the one box that holds the answer.">
      <div className="flex flex-wrap gap-2">
        <Stat label="Correct" value={`${score.right} / ${score.asked}`} tone={color} />
        <Btn onClick={() => { setI(i + 1); setPicked(null) }}>Next question</Btn>
      </div>
      <p className="rounded-[var(--radius)] border p-3 text-sm font-bold" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
        “{q.answers}”
      </p>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {options.map((m) => {
          const state = picked == null ? 'idle' : m.key === q.key ? 'right' : m.key === picked ? 'wrong' : 'idle'
          return (
            <button
              key={m.key}
              type="button"
              disabled={picked != null}
              onClick={() => { setPicked(m.key); setScore({ right: score.right + (m.key === q.key ? 1 : 0), asked: score.asked + 1 }) }}
              className="rounded-[var(--radius)] border p-2 text-left text-xs font-bold disabled:opacity-100 pointer-coarse:min-h-10"
              style={{
                borderColor: state === 'right' ? '#2f9e6e' : state === 'wrong' ? '#d9534f' : 'var(--line)',
                borderWidth: state === 'idle' ? 1 : 2,
                background: state === 'right' ? 'color-mix(in srgb, #2f9e6e 14%, var(--surface))' : state === 'wrong' ? 'color-mix(in srgb, #d9534f 14%, var(--surface))' : 'var(--surface)',
              }}
            >
              {m.key}. {m.title}
            </button>
          )
        })}
      </div>
      {picked && (
        <p className="text-xs leading-relaxed" style={soft}>
          {q.body}
        </p>
      )}
    </Card>
  )
}

/** Folding, proofing, and the order the sheets go down in. */
const PREP = [
  { t: 'Fold to the area of operations', d: 'Fold so the ground you are working on, and a margin around it, sits face up in one panel. You should be able to read your whole route without opening the sheet, because opening a map in wind, at night, or under contact is how maps get lost.' },
  { t: 'Keep the margin reachable', d: 'Fold so the bar scale and the declination diagram are still accessible — either on the back of the same panel, or copied onto the overlay. A folded map with its scale buried is a map you will guess distances on.' },
  { t: 'Waterproof it', d: 'Map case, or laminate, or a clear bag taped shut. Paper that has been wet once never folds the same way again, and a soaked contour line is a contour line you cannot count.' },
  { t: 'Mark the anchor points', d: 'Before any overlay goes down, mark at least two points on the base map whose full grid reference you write out in figures — easting and northing both. Every overlay will carry these same two points.' },
  { t: 'Lay the overlays in order', d: 'Control measures first, route second, working sheet third, blank cover on top. Lifting one sheet must never disturb the one below it.' },
  { t: 'Secure the stack', d: 'Tape or bulldog clips along one edge only, so sheets hinge rather than slide. Taping two edges locks the stack and you lose the ability to lift a single overlay.' },
]

export function MapPrep({ color }: { color: string }) {
  const [i, setI] = useState(0)
  return (
    <Card title="Preparing the map" color={color} note="Preparation is the part nobody watches and everybody notices the absence of. A map prepared badly fails at the exact moment it matters, which is the first time you need it in a hurry.">
      <div className="flex flex-wrap items-center gap-2">
        <Btn onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>Back</Btn>
        <span className="font-mono text-xs" style={soft}>{i + 1} / {PREP.length}</span>
        <Btn onClick={() => setI(Math.min(PREP.length - 1, i + 1))} disabled={i === PREP.length - 1}>Next</Btn>
      </div>
      <svg viewBox="0 0 300 150" className="w-full" style={{ maxHeight: 170, background: 'var(--paper-2)', borderRadius: 'var(--radius)' }} role="img" aria-label="A map being folded and sleeved">
        {Array.from({ length: 4 }, (_, k) => (
          <rect
            key={k}
            x={30 + k * 60}
            y={30}
            width={60}
            height={90}
            fill={k === 1 ? '#f3eddf' : 'var(--surface)'}
            stroke="var(--ink)"
            strokeWidth={1.4}
            style={{ transition: 'all 0.4s', transformOrigin: `${30 + k * 60}px 75px`, transform: i >= 1 && k !== 1 ? 'scaleX(0.18)' : 'none' }}
          />
        ))}
        {i >= 2 && <rect x={24} y={24} width={i >= 1 ? 90 : 252} height={102} fill="none" stroke="#2f6fb5" strokeWidth={2.5} strokeDasharray="6 4" style={{ transition: 'all 0.4s' }} />}
        {i >= 3 && (
          <g>
            <circle cx={52} cy={48} r={5} fill="#c0392b" />
            <circle cx={86} cy={104} r={5} fill="#c0392b" />
          </g>
        )}
        {i >= 5 && Array.from({ length: 3 }, (_, k) => <rect key={k} x={36 + k * 26} y={18} width={18} height={10} fill="var(--ink)" opacity={0.6} />)}
      </svg>
      <ol className="flex flex-col gap-1">
        {PREP.map((p, k) => (
          <li
            key={p.t}
            className="rounded-[var(--radius)] border px-2.5 py-1.5 text-xs leading-relaxed"
            style={{ borderColor: k === i ? color : 'var(--line)', borderWidth: k === i ? 2 : 1, background: k === i ? 'var(--surface)' : 'var(--paper-2)', opacity: k > i ? 0.55 : 1 }}
          >
            <strong>{k + 1}. {p.t}.</strong> {k === i ? p.d : ''}
          </li>
        ))}
      </ol>
    </Card>
  )
}

/** The overlay stack, with the anchor points visible through every sheet. */
const ANCHORS: [number, number][] = [[61.0, 31.0], [67.0, 37.0]]
const CONTROL: { at: [number, number]; name: string }[] = [
  { at: [62.2, 34.1], name: 'CTRL 1' },
  { at: [64.6, 34.2], name: 'CTRL 2' },
  { at: [65.7, 34.6], name: 'CTRL 3' },
]
const OOB: [number, number][][] = [
  [[60.4, 35.3], [62.6, 34.4], [62.4, 35.6], [61.2, 36.0]],
  [[66.2, 31.4], [67.6, 31.5], [67.6, 32.8], [66.3, 32.7]],
]
const ROUTE: [number, number][] = [[61.2, 31.4], [62.6, 33.1], [63.3, 33.9], [64.6, 34.2], [65.7, 34.6], [66.4, 36.0]]
const CPS: { at: [number, number]; name: string }[] = [
  { at: [62.6, 33.1], name: 'CP1' },
  { at: [64.6, 34.2], name: 'CP2' },
  { at: [66.4, 36.0], name: 'CP3' },
]

const SHEETS = [
  { id: 'base', name: 'Base map', what: 'The printed sheet. Nothing is drawn on it — not one mark. The anchor points are pricked through, nothing more.' },
  { id: 'one', name: '1st overlay · control', what: 'Anchor points, control points, out of bounds. The boundaries of the problem: what is fixed and where you may not go.' },
  { id: 'two', name: '2nd overlay · route', what: 'Anchor points, route of advance in blue, checkpoints in black. The plan, and only the plan.' },
  { id: 'three', name: '3rd overlay · working', what: 'Anchor points and nothing else. This is the sheet you draw on during the exercise: positions, contacts, changes. It starts blank so it can be thrown away.' },
  { id: 'four', name: '4th overlay · cover', what: 'Blank. It protects the stack and takes the scuffs, and it means a careless pencil does not land on the working sheet.' },
]

export function OverlayLab({ color }: { color: string }) {
  const [on, setOn] = useState<Record<string, boolean>>({ base: true, one: true, two: false, three: false, four: false })
  const [offset, setOffset] = useState(false)
  const [focus, setFocus] = useState('one')
  const f = SHEETS.find((s) => s.id === focus)!
  const shift = offset ? 26 : 0
  return (
    <Card
      title="The overlay stack"
      color={color}
      note="Four sheets of acetate and one rule: the anchor points go on every single one. Lift a sheet, put it back, and the anchor points tell you whether it went back in register. The source draws them on every slide and never says why."
    >
      <div className="flex flex-wrap gap-1.5">
        {SHEETS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => { setOn({ ...on, [s.id]: !on[s.id] }); setFocus(s.id) }}
            className="rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10"
            style={{ borderColor: focus === s.id ? color : 'var(--line)', borderWidth: focus === s.id ? 2 : 1, background: on[s.id] ? 'var(--ink)' : 'var(--surface)', color: on[s.id] ? 'var(--surface)' : 'var(--ink)' }}
          >
            {s.name.split(' · ')[0]}
          </button>
        ))}
        <Btn onClick={() => setOffset(!offset)} active={offset}>{offset ? 'Stacked apart' : 'Explode the stack'}</Btn>
      </div>
      <div className="relative" style={{ background: 'var(--paper-2)', borderRadius: 'var(--radius)' }}>
        <MapSheet
          height={340}
          layers={{ relief: on.base, water: on.base, vegetation: on.base, cultural: on.base, grid: on.base, labels: false, heights: false }}
          dim={focus !== 'base'}
          ariaLabel="Base map with overlays"
        >
          {on.one && (
            <g transform={`translate(${shift} ${-shift})`} style={{ transition: 'transform 0.4s' }} opacity={focus === 'one' || !offset ? 1 : 0.5}>
              {OOB.map((poly, k) => (
                <path key={k} d={poly.map(([e, n], j) => `${j ? 'L' : 'M'}${toX(e)} ${toY(n)}`).join(' ') + ' Z'} fill="#3f8a4a" fillOpacity={0.22} stroke="#3f8a4a" strokeWidth={3} />
              ))}
              {CONTROL.map((c) => (
                <g key={c.name}>
                  <rect x={toX(c.at[0]) - 9} y={toY(c.at[1]) - 9} width={18} height={18} fill="none" stroke="var(--ink)" strokeWidth={3} />
                  <text x={toX(c.at[0])} y={toY(c.at[1]) - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--ink)">{c.name}</text>
                </g>
              ))}
            </g>
          )}
          {on.two && (
            <g transform={`translate(${shift * 2} ${-shift * 2})`} style={{ transition: 'transform 0.4s' }} opacity={focus === 'two' || !offset ? 1 : 0.5}>
              <path d={ROUTE.map(([e, n], j) => `${j ? 'L' : 'M'}${toX(e)} ${toY(n)}`).join(' ')} fill="none" stroke="#2f6fb5" strokeWidth={5} strokeLinejoin="round" />
              {CPS.map((c) => (
                <g key={c.name}>
                  <circle cx={toX(c.at[0])} cy={toY(c.at[1])} r={9} fill="var(--surface)" stroke="var(--ink)" strokeWidth={3} />
                  <text x={toX(c.at[0]) + 14} y={toY(c.at[1]) + 5} fontSize={12} fontWeight={700} fill="var(--ink)">{c.name}</text>
                </g>
              ))}
            </g>
          )}
          {on.three && (
            <g transform={`translate(${shift * 3} ${-shift * 3})`} style={{ transition: 'transform 0.4s' }} opacity={focus === 'three' || !offset ? 1 : 0.5}>
              <rect x={toX(60)} y={toY(38)} width={800} height={800} fill="#fff" fillOpacity={offset ? 0.12 : 0} stroke="var(--ink)" strokeDasharray="10 8" strokeWidth={2} />
              <text x={toX(63.8)} y={toY(37.5)} fontSize={16} fontWeight={700} fill="var(--ink)" opacity={0.5}>working sheet · blank</text>
            </g>
          )}
          {on.four && (
            <g transform={`translate(${shift * 4} ${-shift * 4})`} style={{ transition: 'transform 0.4s' }} opacity={0.4}>
              <rect x={toX(60)} y={toY(38)} width={800} height={800} fill="#fff" fillOpacity={0.35} stroke="var(--ink)" strokeWidth={2} />
            </g>
          )}
          {/* The anchor points, repeated on every live sheet. */}
          {SHEETS.filter((s) => on[s.id]).map((s, k) =>
            ANCHORS.map(([e, n], j) => (
              <g key={`${s.id}-${j}`} transform={`translate(${shift * k} ${-shift * k})`} style={{ transition: 'transform 0.4s' }}>
                <circle cx={toX(e)} cy={toY(n)} r={8} fill="none" stroke="#c0392b" strokeWidth={3} />
                <line x1={toX(e) - 14} y1={toY(n)} x2={toX(e) + 14} y2={toY(n)} stroke="#c0392b" strokeWidth={2} />
                <line x1={toX(e)} y1={toY(n) - 14} x2={toX(e)} y2={toY(n) + 14} stroke="#c0392b" strokeWidth={2} />
              </g>
            )),
          )}
        </MapSheet>
      </div>
      <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: color, borderLeftWidth: 5, background: 'var(--paper-2)' }}>
        <p className="text-sm font-bold">{f.name}</p>
        <p className="text-xs leading-relaxed">{f.what}</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-[var(--radius)] border p-2" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
          <p className="eyebrow">Anchor points</p>
          <p className="text-xs leading-relaxed" style={soft}>
            Two or more, each with its full grid reference written out in figures on the sheet itself. They are what lets a sheet be lifted off and put back exactly, and what lets someone else register your overlay on <em>their</em> copy of the map.
          </p>
          <p className="mt-1 font-mono text-[11px]">
            {ANCHORS.map(([e, n]) => `WR ${String(Math.floor(e)).padStart(2, '0')}0 ${String(Math.floor(n)).padStart(2, '0')}0`).join('   ')}
          </p>
        </div>
        <div className="rounded-[var(--radius)] border p-2" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
          <p className="eyebrow">Colour code</p>
          <ul className="text-xs leading-relaxed" style={soft}>
            <li><span className="font-bold" style={{ color: '#2f6fb5' }}>Blue</span> — route of advance</li>
            <li><span className="font-bold" style={{ color: '#3f8a4a' }}>Green</span> — out of bounds</li>
            <li><span className="font-bold">Black</span> — checkpoints, control points, anchor points, boundaries</li>
            <li><span className="font-bold" style={{ color: '#c0392b' }}>Red</span> — reserved; on a tactical overlay, the enemy</li>
          </ul>
        </div>
      </div>
    </Card>
  )
}

/** The sheet's own margin, rendered from the data, so the abstraction has a worked example. */
export function SheetCard({ color }: { color: string }) {
  const [show, setShow] = useState<'front' | 'figures'>('front')
  return (
    <Card title="This sheet, in full" color={color} note="Every diagram on this shelf draws the same invented sheet. These are its margin figures — read them once and the rest of the shelf stops needing captions.">
      <Pills value={show} options={[['front', 'The sheet'], ['figures', 'The figures']]} onChange={setShow} label="View" />
      {show === 'front' ? (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-bold" style={{ fontFamily: 'var(--font-hero)', fontSize: '1.4rem', letterSpacing: '0.04em' }}>{SHEET.name}</p>
            <p className="font-mono text-xs" style={soft}>{SHEET.series} · Sheet {SHEET.sheetNo} · Edition {SHEET.edition}</p>
          </div>
          <MapSheet height={420} ariaLabel="The whole invented sheet" />
          <BarScale />
        </>
      ) : (
        <dl className="grid gap-x-4 gap-y-1 text-xs sm:grid-cols-2">
          {([
            ['Sheet name', SHEET.name],
            ['Series', SHEET.series],
            ['Sheet number', SHEET.sheetNo],
            ['Edition', SHEET.edition],
            ['Scale', `1:${SHEET.scale.toLocaleString('en-GB')}`],
            ['Grid square', `${SHEET.square} m`],
            ['Contour interval', `${SHEET.contourInterval} m`],
            ['Supplementary contours', `${SHEET.supplementary.join(' and ')} m`],
            ['Vertical datum', SHEET.verticalDatum],
            ['Grid', SHEET.grid],
            ['Datum', SHEET.datum],
            ['Projection', SHEET.projection],
            ['Spheroid', SHEET.spheroid],
            ['Origin', SHEET.origin],
            ['False co-ordinates', SHEET.falseCoords],
            ['Grid magnetic angle', `${SHEET.gridMagneticAngle}′ East`],
            ['Grid convergence', `${SHEET.gridConvergence}′`],
            ['100,000 m square', 'WR'],
          ] as [string, string][]).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 border-b py-1" style={{ borderColor: 'var(--line)' }}>
              <dt className="font-bold">{k}</dt>
              <dd className="text-right font-mono" style={soft}>{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </Card>
  )
}
