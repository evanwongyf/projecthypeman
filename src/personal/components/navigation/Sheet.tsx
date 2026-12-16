import { Fragment, useId, type ReactNode } from 'react'
import { E0, E1, N0, N1, H, LEVELS, SUBMARINE, INDEX_EVERY, W, contour, height, toX, toY } from '../../lib/navigation/terrain'
import { AREAS, LINES, POINTS } from '../../lib/navigation/sheet'
import { MapDefs, areaFill, glyph } from './Glyphs'
import { FAMILY_COLOR } from '../../lib/navigation/symbols'

export const BROWN = '#9a6b2f'
export const BLUE = FAMILY_COLOR.water
export const RED = '#c0392b'

export type Layers = {
  relief?: boolean
  water?: boolean
  vegetation?: boolean
  cultural?: boolean
  grid?: boolean
  labels?: boolean
  heights?: boolean
}

export const ALL_LAYERS: Layers = { relief: true, water: true, vegetation: true, cultural: true, grid: true, labels: true, heights: true }

export function path(pts: [number, number][], close = false) {
  return pts.map(([e, n], i) => `${i ? 'L' : 'M'}${toX(e).toFixed(1)} ${toY(n).toFixed(1)}`).join(' ') + (close ? ' Z' : '')
}

/** A smooth path through the points, so rivers and roads do not read as polylines. */
export function curve(pts: [number, number][]) {
  if (pts.length < 3) return path(pts)
  const p = pts.map(([e, n]) => [toX(e), toY(n)] as const)
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i]
    const b = p[i + 1]
    const mx = (a[0] + b[0]) / 2
    const my = (a[1] + b[1]) / 2
    d += ` Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`
  }
  const last = p[p.length - 1]
  d += ` L${last[0].toFixed(1)} ${last[1].toFixed(1)}`
  return d
}

const LINE_STYLE: Record<string, { stroke: string; width: number; dash?: string; casing?: number; inner?: string }> = {
  expressway: { stroke: RED, width: 9, casing: 13, inner: '#fff' },
  'main-road': { stroke: RED, width: 7, casing: 10 },
  'secondary-1': { stroke: 'var(--ink)', width: 4, casing: 6 },
  'secondary-2': { stroke: 'var(--ink)', width: 3 },
  track: { stroke: 'var(--ink)', width: 2, dash: '14 7' },
  footpath: { stroke: 'var(--ink)', width: 1.6, dash: '6 6' },
  canal: { stroke: BLUE, width: 5, casing: 7 },
  river: { stroke: BLUE, width: 7, casing: 9 },
  stream: { stroke: BLUE, width: 2.6 },
  'boundary-dist': { stroke: 'var(--ink)', width: 2.2, dash: '18 5 3 5' },
  breakwater: { stroke: 'var(--ink)', width: 5 },
}

const FAMILY_OF_LINE: Record<string, keyof Layers> = {
  expressway: 'cultural', 'main-road': 'cultural', 'secondary-1': 'cultural', 'secondary-2': 'cultural',
  track: 'cultural', footpath: 'cultural', railway: 'cultural', 'boundary-dist': 'cultural', breakwater: 'cultural',
  canal: 'water', river: 'water', stream: 'water', cliff: 'relief',
}

const VEG = new Set(['primary-forest', 'secondary-forest', 'mangrove', 'scrub', 'grassfield', 'rubber', 'oil-palm', 'park', 'coconut'])

export type Sheet2Props = {
  /** Visible window in grid kilometres: [east0, north0, east1, north1]. Defaults to the whole sheet. */
  window?: [number, number, number, number]
  layers?: Layers
  /** Drawn on top of the map, inside the same coordinate space. */
  children?: ReactNode
  className?: string
  height?: number
  /** Dim everything but the children, for drills that want one thing to stand out. */
  dim?: boolean
  onPick?: (e: number, n: number) => void
  ariaLabel?: string
}

export function MapSheet({ window: win, layers = ALL_LAYERS, children, className, height: px, dim, onPick, ariaLabel }: Sheet2Props) {
  const ns = useId().replace(/:/g, '')
  const [we0, wn0, we1, wn1] = win ?? [E0, N0, E1, N1]
  const vb = `${toX(we0)} ${toY(wn1)} ${toX(we1) - toX(we0)} ${toY(wn0) - toY(wn1)}`
  const gridLines: ReactNode[] = []
  if (layers.grid) {
    for (let e = Math.ceil(we0); e <= Math.floor(we1); e++) {
      gridLines.push(<line key={`e${e}`} x1={toX(e)} y1={toY(wn0)} x2={toX(e)} y2={toY(wn1)} stroke={BLUE} strokeWidth={1.2} opacity={0.55} />)
    }
    for (let n = Math.ceil(wn0); n <= Math.floor(wn1); n++) {
      gridLines.push(<line key={`n${n}`} x1={toX(we0)} y1={toY(n)} x2={toX(we1)} y2={toY(n)} stroke={BLUE} strokeWidth={1.2} opacity={0.55} />)
    }
  }

  function pick(ev: React.MouseEvent<SVGSVGElement>) {
    if (!onPick) return
    const svg = ev.currentTarget
    const r = svg.getBoundingClientRect()
    const fx = (ev.clientX - r.left) / r.width
    const fy = (ev.clientY - r.top) / r.height
    onPick(we0 + fx * (we1 - we0), wn1 - fy * (wn1 - wn0))
  }

  return (
    <svg
      viewBox={vb}
      className={className ?? 'w-full'}
      style={{ height: px, background: 'var(--paper-2)', borderRadius: 'var(--radius)', cursor: onPick ? 'crosshair' : undefined }}
      role="img"
      aria-label={ariaLabel ?? 'Topographic map extract'}
      onClick={onPick ? pick : undefined}
    >
      <MapDefs ns={ns} />
      <defs>
        <clipPath id={`${ns}-view`}>
          <rect x={toX(we0)} y={toY(wn1)} width={toX(we1) - toX(we0)} height={toY(wn0) - toY(wn1)} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${ns}-view)`} opacity={dim ? 0.3 : 1}>
        <rect x={toX(we0)} y={toY(wn1)} width={toX(we1) - toX(we0)} height={toY(wn0) - toY(wn1)} fill="#cfe3f2" />
        {/* Land: the zero contour of the height field, filled. */}
        <g>
          <Landfill />
          <LandMass ns={ns} />
        </g>

        {layers.vegetation && AREAS.filter((a) => VEG.has(a.symbol)).map((a) => (
          <path key={a.id} d={path(a.pts, true)} fill={areaFill(ns, a.symbol)} stroke="#3f8a4a" strokeWidth={1} opacity={0.9} />
        ))}
        {layers.cultural && AREAS.filter((a) => a.symbol === 'built-up' || a.symbol === 'cemetery' || a.symbol === 'sand').map((a) => (
          <path key={a.id} d={path(a.pts, true)} fill={areaFill(ns, a.symbol)} stroke="var(--ink)" strokeWidth={1} />
        ))}
        {layers.water && AREAS.filter((a) => a.symbol === 'reservoir' || a.symbol === 'swamp-fresh').map((a) => (
          <path key={a.id} d={path(a.pts, true)} fill={a.symbol === 'reservoir' ? '#bcd9ef' : areaFill(ns, a.symbol)} stroke={BLUE} strokeWidth={1.4} />
        ))}

        {layers.relief && (
          <g fill="none" stroke={BROWN} strokeLinecap="round">
            {LEVELS.map((lv) => (
              <g key={lv} strokeWidth={lv % INDEX_EVERY === 0 ? 2.4 : 1.2} opacity={lv % INDEX_EVERY === 0 ? 0.95 : 0.7}>
                {contour(lv).map((s, i) => (
                  <line key={i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />
                ))}
              </g>
            ))}
          </g>
        )}
        {layers.water && (
          <g fill="none" stroke={BLUE} strokeWidth={1} opacity={0.5} strokeDasharray="5 5">
            {SUBMARINE.map((lv) => contour(lv).map((s, i) => <line key={`${lv}-${i}`} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />))}
          </g>
        )}
        {/* Coastline on top of everything that touches it. */}
        <g fill="none" stroke={BLUE} strokeWidth={2.6}>
          {contour(0).map((s, i) => (
            <line key={i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />
          ))}
        </g>

        {LINES.filter((l) => layers[FAMILY_OF_LINE[l.symbol] ?? 'cultural']).map((l) => {
          if (l.symbol === 'railway') {
            return (
              <g key={l.id}>
                <path d={curve(l.pts)} fill="none" stroke="var(--ink)" strokeWidth={4} />
                <path d={curve(l.pts)} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="10 10" />
              </g>
            )
          }
          if (l.symbol === 'cliff') {
            return (
              <g key={l.id}>
                <path d={curve(l.pts)} fill="none" stroke={BROWN} strokeWidth={2.6} />
                <path d={curve(l.pts)} fill="none" stroke={BROWN} strokeWidth={9} strokeDasharray="1.5 7" opacity={0.85} transform="translate(0,5)" />
              </g>
            )
          }
          const st = LINE_STYLE[l.symbol]
          if (!st) return null
          const d = curve(l.pts)
          return (
            <g key={l.id}>
              {st.casing && <path d={d} fill="none" stroke={l.symbol === 'river' || l.symbol === 'canal' ? '#bcd9ef' : 'var(--ink)'} strokeWidth={st.casing} strokeLinecap="round" strokeLinejoin="round" />}
              <path d={d} fill="none" stroke={st.stroke} strokeWidth={st.width} strokeDasharray={st.dash} strokeLinecap={st.dash ? 'butt' : 'round'} strokeLinejoin="round" />
              {st.inner && <path d={d} fill="none" stroke={st.inner} strokeWidth={1.6} />}
            </g>
          )
        })}

        {gridLines}

        {layers.cultural && POINTS.map((p) => {
          const fam = p.symbol === 'trig' || p.symbol === 'spot-height' || p.symbol === 'bench-mark' ? 'heights' : p.symbol === 'pier' || p.symbol === 'dam' || p.symbol === 'well' || p.symbol === 'water-tank' || p.symbol === 'rock-awash' ? 'water' : 'cultural'
          if (!layers[fam as keyof Layers]) return null
          return (
            <g key={p.id} transform={`translate(${toX(p.at[0]) - 22} ${toY(p.at[1]) - 13})`}>
              {glyph(p.symbol, ns)}
            </g>
          )
        })}
        {layers.heights && POINTS.filter((p) => p.h != null).map((p) => (
          <text key={`h-${p.id}`} x={toX(p.at[0]) + 16} y={toY(p.at[1]) + 4} fontSize={13} fill={BROWN} fontWeight={700}>
            {p.h}
          </text>
        ))}

        {layers.labels && (
          <g fontSize={13} fontWeight={700}>
            {AREAS.filter((a) => a.label).map((a) => {
              const cx = a.pts.reduce((s, p) => s + p[0], 0) / a.pts.length
              const cy = a.pts.reduce((s, p) => s + p[1], 0) / a.pts.length
              const col = a.symbol === 'reservoir' ? BLUE : VEG.has(a.symbol) ? '#2d6b38' : 'var(--ink)'
              return (
                <text key={a.id} x={toX(cx)} y={toY(cy)} textAnchor="middle" fill={col} stroke="#f3eddf" strokeWidth={3} paintOrder="stroke" letterSpacing={1}>
                  {a.label}
                </text>
              )
            })}
            {POINTS.filter((p) => p.label).map((p) => (
              <text key={`l-${p.id}`} x={toX(p.at[0])} y={toY(p.at[1]) - 18} textAnchor="middle" fill="var(--ink)" stroke="#f3eddf" strokeWidth={3} paintOrder="stroke" fontSize={12}>
                {p.label}
              </text>
            ))}
            {LINES.filter((l) => l.label).map((l) => {
              const mid = l.pts[Math.floor(l.pts.length / 2)]
              return (
                <text key={`r-${l.id}`} x={toX(mid[0])} y={toY(mid[1]) - 10} textAnchor="middle" fill={l.symbol === 'river' ? BLUE : RED} stroke="#f3eddf" strokeWidth={3} paintOrder="stroke" fontSize={11} letterSpacing={0.8}>
                  {l.label}
                </text>
              )
            })}
          </g>
        )}

        {layers.grid && (
          <g fontSize={14} fontWeight={700} fill={BLUE}>
            {Array.from({ length: Math.floor(we1) - Math.ceil(we0) + 1 }, (_, i) => Math.ceil(we0) + i).map((e) => (
              <Fragment key={`le${e}`}>
                <text x={toX(e) + 4} y={toY(wn1) + 16}>{String(e).padStart(2, '0')}</text>
                <text x={toX(e) + 4} y={toY(wn0) - 6}>{String(e).padStart(2, '0')}</text>
              </Fragment>
            ))}
            {Array.from({ length: Math.floor(wn1) - Math.ceil(wn0) + 1 }, (_, i) => Math.ceil(wn0) + i)
              .filter((n) => n - wn0 > 0.25 && wn1 - n > 0.25)
              .map((n) => (
              <Fragment key={`ln${n}`}>
                <text x={toX(we0) + 4} y={toY(n) - 5}>{String(n).padStart(2, '0')}</text>
                <text x={toX(we1) - 26} y={toY(n) - 5}>{String(n).padStart(2, '0')}</text>
              </Fragment>
              ))}
          </g>
        )}
      </g>
      <g clipPath={`url(#${ns}-view)`}>{children}</g>
    </svg>
  )
}

/** The coast, as a clip path built from the zero contour, plus a soft hillshade. */
function LandMass({ ns }: { ns: string }) {
  const shade: ReactNode[] = []
  const step = 0.25
  for (let n = N0; n < N1; n += step) {
    for (let e = E0; e < E1; e += step) {
      const h = height(e + step / 2, n + step / 2)
      if (h <= 0) continue
      // Light from the north-west, as every topographic sheet assumes.
      const dz = height(e + step, n) - height(e, n + step)
      const t = Math.max(-1, Math.min(1, dz / 40))
      if (Math.abs(t) < 0.06) continue
      shade.push(
        <rect
          key={`${e}-${n}`}
          x={toX(e)}
          y={toY(n + step)}
          width={step * 100}
          height={step * 100}
          fill={t > 0 ? '#8a6a3a' : '#fff'}
          opacity={Math.abs(t) * 0.22}
        />,
      )
    }
  }
  return (
    <>
      <defs>
        <clipPath id={`${ns}-land`}>
          <rect x={toX(E0)} y={toY(N1)} width={W} height={H} />
        </clipPath>
      </defs>
      <g shapeRendering="crispEdges">{shade}</g>
    </>
  )
}

/** The sea is the background; land is painted where the field is positive. */
export function Landfill() {
  const cells: ReactNode[] = []
  const step = 0.1
  for (let n = N0; n < N1 + step; n += step) {
    for (let e = E0; e < E1 + step; e += step) {
      if (height(e, n) <= 0) continue
      cells.push(<rect key={`${e}-${n}`} x={toX(e)} y={toY(n + step)} width={step * 100 + 1} height={step * 100 + 1} fill="#f3eddf" />)
    }
  }
  return <g shapeRendering="crispEdges">{cells}</g>
}
