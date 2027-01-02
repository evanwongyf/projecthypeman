import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { MILS, degToMil, milToDeg, normMil, pad4, type Unit } from '../../lib/navigation/model'
import { POINTS } from '../../personal/lib/navigation/sheet'
import { height } from '../../personal/lib/navigation/terrain'
import { bandPath, horizon } from './panorama'

/** How much of the horizon the lid frames — about 43°, wider than a real sighting window so the drill is about reading rather than hunting. */
const FOV_MILS = 760

export type Standing = { id: string; label: string; at: [number, number] }

/**
 * The element's own width in CSS pixels. The instruments draw at 1:1 into a
 * viewBox of that width, so the frame fills its column instead of being
 * letterboxed, and a mil maps to the same number of pixels whatever the
 * window is doing.
 */
function useWidth(ref: { current: HTMLElement | null }, fallback: number) {
  const [w, setW] = useState(fallback)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => setW(Math.max(240, Math.round(el.clientWidth))))
    ro.observe(el)
    setW(Math.max(240, Math.round(el.clientWidth)))
    return () => ro.disconnect()
  }, [ref])
  return w
}

/** A feature the horizon can be sighted on, with where it falls in the view. */
type Mark = { id: string; label: string; azMils: number; km: number; up: number }

function marksFrom(oe: number, on: number): Mark[] {
  const eye = height(oe, on) + 1.7
  return POINTS.filter((p) => p.label).map((p) => {
    const dE = p.at[0] - oe
    const dN = p.at[1] - on
    const km = Math.hypot(dE, dN)
    const top = height(p.at[0], p.at[1]) + (p.symbol === 'wireless-mast' ? 60 : p.symbol === 'lighthouse' ? 25 : p.symbol === 'trig' ? 4 : 2)
    return {
      id: p.id,
      label: p.label!,
      azMils: normMil(degToMil((Math.atan2(dE, dN) * 180) / Math.PI)),
      km,
      up: (Math.atan2((top - eye) / 1000, km) * 180) / Math.PI,
    }
  })
}

/**
 * A prismatic compass you can turn. The view is the horizon computed from the
 * same height field the map's contours are drawn from, so a bearing sighted
 * here and a bearing measured on the sheet are the same number — which is the
 * one thing a photograph paired with a map can never be.
 */
export function PrismaticCompass({
  at,
  bearing,
  onBearing,
  errorMils = 0,
  unit = 'mils',
  labels = true,
  height: px = 300,
}: {
  /** Where you are standing, as a grid easting and northing in kilometres. */
  at: [number, number]
  /** Where the lid is pointed: a magnetic azimuth in mils. */
  bearing: number
  onBearing: (mils: number) => void
  /** What this compass reads when it should read zero. Added to the card, taken off by the reader. */
  errorMils?: number
  unit?: Unit
  /** Name the features in view. Off for a drill that asks what you are looking at. */
  labels?: boolean
  height?: number
}) {
  const view = useMemo(() => horizon(at[0], at[1]), [at])
  const marks = useMemo(() => marksFrom(at[0], at[1]), [at])
  const frameRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; from: number } | null>(null)
  const [turning, setTurning] = useState(false)

  const W = useWidth(frameRef, 600)
  const H = px
  const fovDeg = milToDeg(FOV_MILS)
  const centre = milToDeg(bearing)
  /** Where an azimuth falls across the frame, 0 at the left edge and W at the right. */
  const xOf = (mils: number) => {
    const rel = ((normMil(mils) - normMil(bearing) + MILS * 1.5) % MILS) - MILS / 2
    return W / 2 + (rel / FOV_MILS) * W
  }
  /**
   * The vertical window is fitted to the standing point, not to the bearing, so
   * the frame is filled wherever you are and the relief does not breathe as you
   * turn. A flat coast and the foot of a hill are not the same view and should
   * not be drawn at the same scale.
   */
  const TOP = useMemo(() => {
    const highest = Math.max(...view.bands.map((b) => Math.max(...b)))
    return Math.min(14, Math.max(2.4, highest * 1.5))
  }, [view])
  const BOTTOM = -TOP * 0.45
  const yOf = (up: number) => ((TOP - up) / (TOP - BOTTOM)) * H

  // Dragging the view turns you, the way putting a shoulder round does.
  useEffect(() => {
    if (!turning) return
    const move = (e: PointerEvent) => {
      const d = drag.current
      if (!d) return
      const w = frameRef.current?.clientWidth || 600
      onBearing(normMil(d.from - ((e.clientX - d.x) / w) * FOV_MILS))
    }
    const up = () => {
      drag.current = null
      setTurning(false)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [turning, onBearing])

  const reading = normMil(bearing + errorMils)
  // Labels are stacked rather than overlapped: two features on nearly the same
  // bearing is the interesting case, not one to hide.
  const inFrame = marks
    .filter((m) => Math.abs(xOf(m.azMils) - W / 2) < W / 2 + 40 && m.up > BOTTOM)
    .sort((a, b) => xOf(a.azMils) - xOf(b.azMils))
  const rows: number[] = []
  const lifted = inFrame.map((m) => {
    const x = xOf(m.azMils)
    let row = 0
    while (rows[row] !== undefined && x - rows[row] < 90) row += 1
    rows[row] = x
    return { m, x, row }
  })

  return (
    <div className="nav-compass">
      <div
        ref={frameRef}
        className="nav-view"
        data-turning={turning}
        role="application"
        aria-label={`Sighting view, facing ${pad4(reading)} mils`}
        tabIndex={0}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, from: bearing }
          setTurning(true)
        }}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
          e.preventDefault()
          const step = (e.shiftKey ? 1 : 10) * (e.key === 'ArrowLeft' ? -1 : 1)
          onBearing(normMil(bearing + step))
        }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" style={{ height: px }} aria-hidden="true">
          <defs>
            <linearGradient id="nav-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#bcd4e8" />
              <stop offset="100%" stopColor="#e7e2d4" />
            </linearGradient>
            <clipPath id="nav-frame">
              <rect x={0} y={0} width={W} height={H} />
            </clipPath>
          </defs>
          <g clipPath="url(#nav-frame)">
            <rect x={0} y={0} width={W} height={H} fill="url(#nav-sky)" />
            <path d={bandPath(view.bands[2], centre, fovDeg, W, H, TOP, BOTTOM)} fill="#9aa9a4" opacity={0.75} />
            <path d={bandPath(view.bands[1], centre, fovDeg, W, H, TOP, BOTTOM)} fill="#7b8a72" opacity={0.88} />
            <path d={bandPath(view.bands[0], centre, fovDeg, W, H, TOP, BOTTOM)} fill="#55624c" />
            {lifted.map(({ m, x, row }) => {
              const y = Math.max(20, yOf(m.up))
              const ly = Math.max(13, y - 10 - row * 15)
              return (
                <g key={m.id} opacity={0.95}>
                  <line x1={x} y1={ly + 3} x2={x} y2={y} stroke="#1d2b1d" strokeWidth={1} opacity={0.5} />
                  <circle cx={x} cy={y} r={3.5} fill="#fff" stroke="#1d2b1d" strokeWidth={1.5} />
                  {labels && (
                    <text x={x} y={ly} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1d2b1d" stroke="#fff" strokeWidth={3} paintOrder="stroke">
                      {m.label}
                    </text>
                  )}
                </g>
              )
            })}
            {/* The lid's sighting wire, and the frame the lid makes. */}
            <line x1={W / 2} y1={0} x2={W / 2} y2={H} stroke="#1a1a1a" strokeWidth={1.5} />
            <line x1={W / 2} y1={0} x2={W / 2} y2={H} stroke="#fff" strokeWidth={0.5} opacity={0.6} />
            <path d={`M${W / 2 - 9} 10 L${W / 2} 22 L${W / 2 + 9} 10`} fill="none" stroke="#1a1a1a" strokeWidth={2} />
          </g>
          <rect x={0.5} y={0.5} width={W - 1} height={H - 1} fill="none" stroke="var(--line)" />
        </svg>
      </div>

      <CardStrip reading={reading} unit={unit} />

      <p className="nav-hint">
        Drag the view to turn, or use the arrow keys — hold shift for single mils. The wire down the middle is the lid’s sighting wire; the figures below it are the card, seen through the prism. The frame is {Math.round(FOV_MILS)} mils wide and {(TOP - BOTTOM).toFixed(1)}° tall, fitted to the ground you are standing on.
      </p>
    </div>
  )
}

/**
 * The compass card as the prism shows it: graduated every 20 mils, figured
 * every 200, and magnified under the hairline. The card stays with magnetic
 * north while the body turns around it, which is why the figures run the way
 * they do — turn right and the numbers under the hairline go up.
 */
export function CardStrip({ reading, unit }: { reading: number; unit: Unit }) {
  const box = useRef<HTMLDivElement>(null)
  const W = useWidth(box, 600)
  const H = 58
  /** Mils either side of the hairline that the prism shows. */
  const SPAN = 320
  const x = (mils: number) => W / 2 + (((mils - reading + MILS * 1.5) % MILS) - MILS / 2) * (W / 2 / SPAN)
  const ticks: number[] = []
  const first = Math.ceil((reading - SPAN) / 20) * 20
  for (let m = first; m <= reading + SPAN; m += 20) ticks.push(m)

  return (
    <div className="nav-prism" ref={box}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" style={{ height: 58 }} role="img" aria-label={`Card reading ${pad4(reading)} mils`}>
        <rect x={0} y={0} width={W} height={H} fill="#11130f" />
        {ticks.map((m) => {
          const tx = x(m)
          if (tx < -30 || tx > W + 30) return null
          const hundred = normMil(m) % 100 === 0
          const figured = normMil(m) % 200 === 0
          return (
            <g key={m}>
              <line x1={tx} y1={H - 2} x2={tx} y2={H - (hundred ? 18 : 10)} stroke="#e9e4d4" strokeWidth={hundred ? 1.8 : 1} opacity={hundred ? 0.95 : 0.6} />
              {figured && (
                <text x={tx} y={H - 24} textAnchor="middle" fontSize={17} fontWeight={700} fill="#e9e4d4" fontFamily="var(--font-mono, monospace)">
                  {String(normMil(m) / 100).padStart(2, '0')}
                </text>
              )}
            </g>
          )
        })}
        {/* The hairline, and the reading it cuts. */}
        <line x1={W / 2} y1={0} x2={W / 2} y2={H} stroke="#d94f3d" strokeWidth={1.5} />
        <text x={W / 2} y={16} textAnchor="middle" fontSize={15} fontWeight={700} fill="#fff" fontFamily="var(--font-mono, monospace)">
          {unit === 'mils' ? pad4(reading) : `${milToDeg(reading).toFixed(1)}°`}
        </text>
      </svg>
      <p className="nav-prism-note">
        Figures are hundreds of mils: <b>{String(Math.floor(normMil(reading) / 100)).padStart(2, '0')}</b> under the hairline is {pad4(Math.floor(normMil(reading) / 100) * 100)}, and the 20-mil graduations carry the rest.
      </p>
    </div>
  )
}
