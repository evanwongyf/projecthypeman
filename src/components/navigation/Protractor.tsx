import { useCallback, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { MILS, bearingBetween, milToDeg, normMil } from '../../lib/navigation/model'
import { E0, N1, U, toX, toY } from '../../personal/lib/navigation/terrain'

/** Where the instrument is, how it is lying, and where the thread is swung to. */
export type ProtractorState = {
  /** The centre hole, as a grid easting and northing in kilometres. */
  e: number
  n: number
  /** How far the plate is turned off the grid, in mils. Zero is squared up. */
  rotation: number
  /** The thread's direction as a grid bearing in mils, and its length in kilometres. */
  threadMils: number
  threadKm: number
}

export const newProtractor = (e: number, n: number): ProtractorState => ({ e, n, rotation: 0, threadMils: 1600, threadKm: 1.6 })

/** The plate is 3.4 km across on this sheet — sized to the extract, not to a real 180 mm square. */
const SIDE = 340
const RING = 132
const HOLE = 5

/**
 * What the card says, which is not the same as the grid bearing unless the
 * plate is squared to the grid. The gap between the two is the mistake this
 * instrument exists to make visible.
 */
export const cardReading = (s: ProtractorState): number => normMil(s.threadMils - s.rotation)

/** Grid position of the thread's far end. */
export const threadEnd = (s: ProtractorState): [number, number] => [
  s.e + Math.sin((milToDeg(s.threadMils) * Math.PI) / 180) * s.threadKm,
  s.n + Math.cos((milToDeg(s.threadMils) * Math.PI) / 180) * s.threadKm,
]

/** Pointer position in the map's own coordinates, as a grid easting and northing. */
function gridAt(el: SVGGraphicsElement | null, e: { clientX: number; clientY: number }): [number, number] | null {
  const svg = el?.ownerSVGElement
  const ctm = svg?.getScreenCTM()
  if (!svg || !ctm) return null
  const p = svg.createSVGPoint()
  p.x = e.clientX
  p.y = e.clientY
  const local = p.matrixTransform(ctm.inverse())
  return [E0 + local.x / U, N1 - local.y / U]
}

/**
 * The square protractor, drawn over the map inside the map's own coordinate
 * space. Drag the plate to move the centre hole, the knob to turn it, and the
 * bead to swing the thread.
 */
export function SquareProtractor({
  state,
  onChange,
  locked,
}: {
  state: ProtractorState
  onChange: (next: ProtractorState) => void
  /** Show the instrument but let nothing move, for a drill that has already set it. */
  locked?: boolean
}) {
  const ref = useRef<SVGGElement>(null)
  const grab = useRef<{ kind: 'plate' | 'turn' | 'thread'; offE: number; offN: number } | null>(null)

  const start = useCallback(
    (kind: 'plate' | 'turn' | 'thread') => (ev: ReactPointerEvent) => {
      if (locked) return
      ev.stopPropagation()
      ev.preventDefault()
      const at = gridAt(ref.current, ev)
      if (!at) return
      grab.current = { kind, offE: at[0] - state.e, offN: at[1] - state.n }
      ;(ev.target as Element).setPointerCapture?.(ev.pointerId)
    },
    [locked, state.e, state.n]
  )

  const move = (ev: ReactPointerEvent) => {
    const g = grab.current
    if (!g || locked) return
    const at = gridAt(ref.current, ev)
    if (!at) return
    if (g.kind === 'plate') {
      onChange({ ...state, e: at[0] - g.offE, n: at[1] - g.offN })
      return
    }
    const mils = bearingBetween(state.e, state.n, at[0], at[1])
    if (g.kind === 'thread') {
      const km = Math.max(0.12, Math.hypot(at[0] - state.e, at[1] - state.n))
      onChange({ ...state, threadMils: mils, threadKm: km })
    } else {
      // The knob sits on the plate's top-right corner, 45° round from its zero.
      onChange({ ...state, rotation: normMil(mils - 800) })
    }
  }

  const end = () => void (grab.current = null)

  const cx = toX(state.e)
  const cy = toY(state.n)
  const rot = milToDeg(state.rotation)
  const threadLen = state.threadKm * U
  const threadDeg = milToDeg(state.threadMils)
  const tx = cx + Math.sin((threadDeg * Math.PI) / 180) * threadLen
  const ty = cy - Math.cos((threadDeg * Math.PI) / 180) * threadLen
  const knob = SIDE / 2 - 14

  const ticks = []
  for (let m = 0; m < MILS; m += 50) {
    const long = m % 200 === 0
    const figured = m % 400 === 0
    const a = ((milToDeg(m) - 90) * Math.PI) / 180
    const r1 = RING
    const r2 = RING - (long ? 12 : 6)
    ticks.push(
      <g key={m}>
        <line x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} stroke="var(--ink)" strokeWidth={long ? 1.3 : 0.7} opacity={long ? 0.85 : 0.5} />
        {figured && (
          <text
            x={Math.cos(a) * (RING - 22)}
            y={Math.sin(a) * (RING - 22) + 4}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill="var(--ink)"
            opacity={0.9}
            transform={`rotate(${-rot} ${Math.cos(a) * (RING - 22)} ${Math.sin(a) * (RING - 22)})`}
          >
            {String(m / 100).padStart(2, '0')}
          </text>
        )}
      </g>
    )
  }

  // Edge scale: metres along the lower edge, at the sheet's 1:50,000.
  const edge = []
  for (let km = -1.5; km <= 1.5001; km += 0.1) {
    const half = Math.abs(km * 10) % 5 < 0.01
    edge.push(<line key={km.toFixed(1)} x1={km * U} y1={SIDE / 2} x2={km * U} y2={SIDE / 2 - (half ? 12 : 6)} stroke="var(--ink)" strokeWidth={half ? 1.2 : 0.7} opacity={0.75} />)
  }

  return (
    <g ref={ref} onPointerMove={move} onPointerUp={end} onPointerCancel={end} className="nav-protractor" data-locked={locked || undefined}>
      <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
        {/* The plate. Translucent, because a protractor you cannot see the map through is no use. */}
        <rect
          x={-SIDE / 2}
          y={-SIDE / 2}
          width={SIDE}
          height={SIDE}
          fill="var(--panel)"
          fillOpacity={0.26}
          stroke="var(--ink)"
          strokeWidth={1.6}
          onPointerDown={start('plate')}
          style={{ cursor: locked ? 'default' : 'move' }}
        />
        {/* The index lines: these are what go along the grid lines, not the edges of the plate. */}
        <line x1={-SIDE / 2} y1={0} x2={SIDE / 2} y2={0} stroke="var(--ink)" strokeWidth={0.9} opacity={0.6} pointerEvents="none" />
        <line x1={0} y1={-SIDE / 2} x2={0} y2={SIDE / 2} stroke="var(--ink)" strokeWidth={0.9} opacity={0.6} pointerEvents="none" />
        <g pointerEvents="none">
          <circle cx={0} cy={0} r={RING} fill="none" stroke="var(--ink)" strokeWidth={1.2} opacity={0.8} />
          <circle cx={0} cy={0} r={RING - 34} fill="none" stroke="var(--ink)" strokeWidth={0.7} opacity={0.4} />
          {ticks}
          {edge}
          <text x={0} y={SIDE / 2 - 18} textAnchor="middle" fontSize={10} fill="var(--ink)" opacity={0.7} transform={`rotate(${-rot} 0 ${SIDE / 2 - 18})`}>
            metres 1:50 000 · 100 m divisions
          </text>
          {/* Zero, at the top of the plate. */}
          <path d="M0 -140 l-6 14 12 0 Z" fill="#c0392b" />
        </g>
        {/* The turning knob, on the top-right corner. */}
        <circle
          cx={knob}
          cy={-knob}
          r={11}
          fill="var(--panel)"
          stroke="var(--ink)"
          strokeWidth={1.6}
          onPointerDown={start('turn')}
          style={{ cursor: locked ? 'default' : 'grab' }}
        />
        <path d={`M${knob - 5} ${-knob} a5 5 0 1 1 3 4.6`} fill="none" stroke="var(--ink)" strokeWidth={1.4} pointerEvents="none" />
      </g>

      {/* The thread, anchored in the centre hole and lying over everything. */}
      <g pointerEvents="none">
        <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="#fff" strokeWidth={3.4} opacity={0.9} />
        <line x1={cx} y1={cy} x2={tx} y2={ty} stroke="#c0392b" strokeWidth={1.6} />
        <circle cx={cx} cy={cy} r={HOLE} fill="none" stroke="var(--ink)" strokeWidth={1.6} />
        <circle cx={cx} cy={cy} r={1.6} fill="var(--ink)" />
      </g>
      <circle cx={tx} cy={ty} r={9} fill="#c0392b" stroke="#fff" strokeWidth={2.5} onPointerDown={start('thread')} style={{ cursor: locked ? 'default' : 'grab' }} />
    </g>
  )
}

/** The squared-up check the drill and the page both need. */
export const isSquare = (s: ProtractorState): boolean => Math.min(normMil(s.rotation), MILS - normMil(s.rotation)) <= 10

export const protractorReadout = (s: ProtractorState) => ({
  card: cardReading(s),
  grid: normMil(s.threadMils),
  metres: s.threadKm * 1000,
  square: isSquare(s),
})
