import type { ReactNode } from 'react'
import { FAMILY_COLOR } from '../../lib/navigation/symbols'

// Every map symbol, drawn. The same definitions serve the legend, the sheet and the
// quiz, so a symbol can never look like one thing in the key and another on the map.
// Area symbols are SVG patterns; point and line symbols are small drawings.

const INK = FAMILY_COLOR.cultural
const BROWN = FAMILY_COLOR.relief
const BLUE = FAMILY_COLOR.water
const GREEN = FAMILY_COLOR.vegetation
const RED = '#c0392b'

/**
 * The pattern and marker definitions. Rendered once per SVG that needs them; `ns`
 * namespaces the ids so several diagrams can sit on one page without colliding.
 */
export function MapDefs({ ns }: { ns: string }) {
  return (
    <defs>
      {/* vegetation */}
      <pattern id={`${ns}-primary-forest`} width={14} height={14} patternUnits="userSpaceOnUse">
        <rect width={14} height={14} fill={GREEN} opacity={0.34} />
        <g fill="none" stroke={GREEN} strokeWidth={1.1} opacity={0.95}>
          <path d="M2 10 a2.6 2.6 0 1 1 5 0 a2.4 2.4 0 1 1 -5 0z" />
          <path d="M8 4.5 a2.2 2.2 0 1 1 4.4 0 a2 2 0 1 1 -4.4 0z" />
        </g>
      </pattern>
      <pattern id={`${ns}-secondary-forest`} width={14} height={14} patternUnits="userSpaceOnUse">
        <rect width={14} height={14} fill={GREEN} opacity={0.17} />
        <g fill="none" stroke={GREEN} strokeWidth={0.9} opacity={0.75}>
          <path d="M3 9 a2.2 2.2 0 1 1 4.4 0 a2 2 0 1 1 -4.4 0z" />
        </g>
      </pattern>
      <pattern id={`${ns}-mangrove`} width={13} height={13} patternUnits="userSpaceOnUse">
        <rect width={13} height={13} fill={GREEN} opacity={0.2} />
        <rect width={13} height={13} fill={BLUE} opacity={0.1} />
        <g fill="none" stroke={GREEN} strokeWidth={1} opacity={0.9}>
          <path d="M2 9 q2.5 -5 5 0 M7 5 q2.5 -4.5 4.5 0" />
        </g>
      </pattern>
      <pattern id={`${ns}-scrub`} width={12} height={12} patternUnits="userSpaceOnUse">
        <rect width={12} height={12} fill={GREEN} opacity={0.12} />
        <g stroke={GREEN} strokeWidth={0.9} opacity={0.85} strokeLinecap="round">
          <path d="M2 9 v-3 M4 9 v-2 M8 5 v-3 M10 5 v-2" />
        </g>
      </pattern>
      <pattern id={`${ns}-grassfield`} width={12} height={12} patternUnits="userSpaceOnUse">
        <rect width={12} height={12} fill={GREEN} opacity={0.09} />
        <g stroke={GREEN} strokeWidth={0.7} opacity={0.7} strokeLinecap="round">
          <path d="M3 8.5 l0 -2 M4.4 8.5 l0.8 -1.8 M1.6 8.5 l-0.7 -1.8 M9 4.5 l0 -2" />
        </g>
      </pattern>
      <pattern id={`${ns}-park`} width={14} height={14} patternUnits="userSpaceOnUse">
        <rect width={14} height={14} fill={GREEN} opacity={0.14} />
        <circle cx={5} cy={8} r={2} fill="none" stroke={GREEN} strokeWidth={0.9} opacity={0.8} />
      </pattern>
      <pattern id={`${ns}-rubber`} width={12} height={12} patternUnits="userSpaceOnUse">
        <rect width={12} height={12} fill={GREEN} opacity={0.1} />
        <g stroke={GREEN} strokeWidth={0.9} opacity={0.9} strokeLinecap="round">
          <path d="M3 8 v-3 M1.6 5.4 h2.8 M9 8 v-3 M7.6 5.4 h2.8" />
        </g>
      </pattern>
      <pattern id={`${ns}-coconut`} width={12} height={12} patternUnits="userSpaceOnUse">
        <rect width={12} height={12} fill={GREEN} opacity={0.1} />
        <g stroke={GREEN} strokeWidth={0.85} opacity={0.9} fill="none" strokeLinecap="round">
          <path d="M4 9 v-3.4 M4 5.6 q-2 -1.4 -2.8 0.4 M4 5.6 q2 -1.4 2.8 0.4" />
        </g>
      </pattern>
      <pattern id={`${ns}-oil-palm`} width={12} height={12} patternUnits="userSpaceOnUse">
        <rect width={12} height={12} fill={GREEN} opacity={0.11} />
        <g stroke={GREEN} strokeWidth={0.9} opacity={0.9} strokeLinecap="round">
          <path d="M4 9 v-3.6 M2.2 5.4 h3.6" />
        </g>
      </pattern>
      {/* water */}
      <pattern id={`${ns}-swamp-fresh`} width={14} height={14} patternUnits="userSpaceOnUse">
        <rect width={14} height={14} fill={BLUE} opacity={0.1} />
        <g stroke={BLUE} strokeWidth={0.85} opacity={0.9} strokeLinecap="round">
          <path d="M3 9 v-3 M4.4 9 v-2.4 M1.6 9 v-2.4 M2 10.2 h4" />
          <path d="M9 5 v-2.6 M10.2 5 v-2 M8 6.2 h3.4" />
        </g>
      </pattern>
      <pattern id={`${ns}-sand`} width={10} height={10} patternUnits="userSpaceOnUse">
        <rect width={10} height={10} fill="#d8c48a" opacity={0.3} />
        <g fill={BROWN} opacity={0.6}>
          <circle cx={2} cy={3} r={0.6} />
          <circle cx={6.5} cy={6} r={0.6} />
          <circle cx={8.5} cy={2} r={0.5} />
          <circle cx={4} cy={8} r={0.5} />
        </g>
      </pattern>
      <pattern id={`${ns}-mud`} width={10} height={10} patternUnits="userSpaceOnUse">
        <rect width={10} height={10} fill="#8e8a76" opacity={0.3} />
        <g stroke={INK} strokeWidth={0.6} opacity={0.4} strokeLinecap="round">
          <path d="M1.5 3 h2 M5.5 6.5 h2.4 M3 8 h1.6 M7 1.8 h1.8" />
        </g>
      </pattern>
      {/* cultural */}
      <pattern id={`${ns}-built-up`} width={9} height={9} patternUnits="userSpaceOnUse">
        <rect width={9} height={9} fill={INK} opacity={0.12} />
        <rect x={1.5} y={1.5} width={3} height={3} fill={INK} opacity={0.45} />
      </pattern>
      <pattern id={`${ns}-cemetery`} width={12} height={12} patternUnits="userSpaceOnUse">
        <rect width={12} height={12} fill={INK} opacity={0.05} />
        <g stroke={INK} strokeWidth={0.8} opacity={0.6}>
          <path d="M4 9 v-4 M2.6 6.4 h2.8" />
        </g>
      </pattern>
      <marker id={`${ns}-arrow`} viewBox="0 0 10 10" refX={9} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
      </marker>
    </defs>
  )
}

export function areaFill(ns: string, id: string) {
  return `url(#${ns}-${id})`
}

/**
 * One symbol drawn into a 44 × 26 box, for the legend, the quiz and inline in prose.
 */
export function SymbolGlyph({ id, ns = 'g', title }: { id: string; ns?: string; title?: string }) {
  return (
    <svg viewBox="0 0 44 26" className="h-[26px] w-[44px] shrink-0" role="img" aria-label={title ?? id}>
      <MapDefs ns={`${ns}-${id}`} />
      {glyph(id, `${ns}-${id}`)}
    </svg>
  )
}

function area(ns: string, id: string) {
  return (
    <>
      <rect x={2} y={3} width={40} height={20} fill={areaFill(ns, id)} />
      <rect x={2} y={3} width={40} height={20} fill="none" stroke={GREEN} strokeWidth={0.7} opacity={0.5} />
    </>
  )
}

export function glyph(id: string, ns: string): ReactNode {
  const mid = 13
  switch (id) {
    // ── roads and routes ────────────────────────────────────────────────
    case 'expressway':
      return (
        <g>
          <path d={`M2 ${mid} H42`} stroke={RED} strokeWidth={5} strokeLinecap="round" />
          <path d={`M2 ${mid} H42`} stroke="#fff" strokeWidth={1} opacity={0.5} />
        </g>
      )
    case 'main-road':
      return <path d={`M2 ${mid} H42`} stroke={RED} strokeWidth={3.2} strokeLinecap="round" />
    case 'secondary-1':
      return <path d={`M2 ${mid} H42`} stroke="#e0803a" strokeWidth={2.2} strokeLinecap="round" />
    case 'secondary-2':
      return <path d={`M2 ${mid} H42`} stroke="#e0a070" strokeWidth={1.5} strokeLinecap="round" />
    case 'track':
      return (
        <g stroke={INK} strokeWidth={0.9} opacity={0.75}>
          <path d={`M2 ${mid - 1.6} H42`} />
          <path d={`M2 ${mid + 1.6} H42`} />
        </g>
      )
    case 'footpath':
      return <path d={`M2 ${mid} H42`} stroke={INK} strokeWidth={1.1} strokeDasharray="4 3" opacity={0.8} />
    case 'tunnel':
      return <path d={`M2 ${mid} H42`} stroke="#8a4b3a" strokeWidth={2.6} strokeDasharray="6 4" />
    case 'railway':
      return (
        <g>
          <path d={`M2 ${mid} H42`} stroke={INK} strokeWidth={1.6} />
          <g stroke={INK} strokeWidth={1.1}>
            {[6, 12, 18, 24, 30, 36].map((x) => (
              <path key={x} d={`M${x} ${mid - 4} V${mid + 4}`} />
            ))}
          </g>
        </g>
      )
    case 'bridge':
      return (
        <g stroke={INK} strokeWidth={1.4} fill="none">
          <path d={`M2 ${mid} H16`} />
          <path d={`M28 ${mid} H42`} />
          <path d={`M16 ${mid - 4} L19 ${mid} L16 ${mid + 4}`} />
          <path d={`M28 ${mid - 4} L25 ${mid} L28 ${mid + 4}`} />
        </g>
      )
    case 'fence':
      return (
        <g stroke={INK} strokeWidth={1} opacity={0.85}>
          <path d={`M2 ${mid} H42`} />
          {[8, 16, 24, 32, 40].map((x) => (
            <path key={x} d={`M${x} ${mid - 3} V${mid}`} />
          ))}
        </g>
      )
    case 'boundary-intl':
      return (
        <g>
          <path d={`M2 ${mid} H42`} stroke="#d98f8f" strokeWidth={5} opacity={0.55} />
          <g stroke={INK} strokeWidth={1.2}>
            {[8, 18, 28, 38].map((x) => (
              <g key={x}>
                <path d={`M${x - 2.5} ${mid} h5`} />
                <path d={`M${x} ${mid - 2.5} v5`} />
              </g>
            ))}
          </g>
        </g>
      )
    case 'boundary-dist':
      return <path d={`M2 ${mid} H42`} stroke={INK} strokeWidth={1.2} strokeDasharray="7 3 1.5 3" />

    // ── relief ──────────────────────────────────────────────────────────
    case 'contour':
      return (
        <g fill="none" stroke={BROWN} strokeWidth={1}>
          <path d={`M2 ${mid + 6} q10 -8 20 -4 t20 -3`} />
          <path d={`M2 ${mid - 1} q10 -8 20 -4 t20 -3`} />
        </g>
      )
    case 'index-contour':
      return (
        <g fill="none" stroke={BROWN}>
          <path d={`M2 ${mid + 5} q8 -7 14 -4`} strokeWidth={2} />
          <path d={`M28 ${mid - 2} q8 -3 14 -5`} strokeWidth={2} />
          <text x={22} y={mid + 2} fontSize={8} fontWeight={700} fill={BROWN} textAnchor="middle">
            100
          </text>
        </g>
      )
    case 'supp-contour':
      return <path d={`M2 ${mid + 2} q10 -8 20 -4 t20 -3`} fill="none" stroke={BROWN} strokeWidth={1} strokeDasharray="4 3" />
    case 'cliff':
      return (
        <g stroke={BROWN} strokeWidth={1.2} fill="none">
          <path d={`M3 ${mid - 3} H41`} />
          {[6, 11, 16, 21, 26, 31, 36].map((x) => (
            <path key={x} d={`M${x} ${mid - 3} v5`} strokeWidth={0.9} />
          ))}
        </g>
      )
    case 'trig':
      return (
        <g>
          <path d={`M22 ${mid - 6} L28 ${mid + 4} H16 Z`} fill="none" stroke={BROWN} strokeWidth={1.4} />
          <circle cx={22} cy={mid + 0.5} r={1.3} fill={BROWN} />
          <text x={32} y={mid + 4} fontSize={8} fontWeight={700} fill={BROWN}>
            53
          </text>
        </g>
      )
    case 'spot-height':
      return (
        <g>
          <circle cx={16} cy={mid} r={1.4} fill={BROWN} />
          <text x={21} y={mid + 3} fontSize={9} fontWeight={700} fill={BROWN}>
            48
          </text>
        </g>
      )
    case 'bench-mark':
      return (
        <g>
          <path d={`M14 ${mid + 4} L17 ${mid - 2} L20 ${mid + 4} Z`} fill={BROWN} />
          <path d={`M17 ${mid + 4} v2`} stroke={BROWN} strokeWidth={1.2} />
          <text x={23} y={mid + 3} fontSize={8} fontWeight={700} fill={BROWN}>
            4.36
          </text>
        </g>
      )

    // ── water ───────────────────────────────────────────────────────────
    case 'stream':
      return <path d={`M2 ${mid - 4} q8 6 14 2 t12 4 t14 -3`} fill="none" stroke={BLUE} strokeWidth={1.1} />
    case 'river':
      return (
        <g>
          <path d={`M2 ${mid} q10 6 20 0 t20 -2`} fill="none" stroke={BLUE} strokeWidth={6} opacity={0.3} />
          <path d={`M2 ${mid - 3} q10 6 20 0 t20 -2`} fill="none" stroke={BLUE} strokeWidth={1} />
          <path d={`M2 ${mid + 3} q10 6 20 0 t20 -2`} fill="none" stroke={BLUE} strokeWidth={1} />
        </g>
      )
    case 'coastline':
      return (
        <g>
          <path d={`M2 ${mid + 8} q10 -10 20 -4 t20 -5 V24 H2 Z`} fill={BLUE} opacity={0.18} />
          <path d={`M2 ${mid + 8} q10 -10 20 -4 t20 -5`} fill="none" stroke={BLUE} strokeWidth={1.3} />
        </g>
      )
    case 'canal':
      return (
        <g stroke={BLUE} strokeWidth={1} fill="none">
          <path d={`M2 ${mid - 2.5} H42`} />
          <path d={`M2 ${mid + 2.5} H42`} />
        </g>
      )
    case 'pier':
      return (
        <g>
          <path d={`M2 ${mid + 7} H42`} stroke={BLUE} strokeWidth={1.3} />
          <path d={`M22 ${mid + 7} V${mid - 4}`} stroke={INK} strokeWidth={2} />
          <path d={`M19 ${mid - 4} H25`} stroke={INK} strokeWidth={2} />
        </g>
      )
    case 'breakwater':
      return <path d={`M6 ${mid + 5} q8 -10 18 -6 t12 -4`} fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" opacity={0.8} />
    case 'reservoir':
      return (
        <g>
          <path d="M6 6 q12 -3 20 2 q12 5 10 12 q-14 4 -24 -2 q-9 -5 -6 -12z" fill={BLUE} opacity={0.35} stroke={BLUE} strokeWidth={1.1} />
        </g>
      )
    case 'pond':
      return <ellipse cx={22} cy={mid} rx={10} ry={6} fill={BLUE} opacity={0.35} stroke={BLUE} strokeWidth={1} />
    case 'dam':
      return (
        <g>
          <path d="M8 4 q6 9 0 18" fill="none" stroke={BLUE} strokeWidth={1} />
          <path d={`M14 ${mid - 7} V${mid + 7}`} stroke={INK} strokeWidth={2.6} />
          <path d="M14 10 q12 3 24 0" fill="none" stroke={BLUE} strokeWidth={1} />
        </g>
      )
    case 'water-tank':
      return <rect x={17} y={mid - 4} width={10} height={8} fill="none" stroke={BLUE} strokeWidth={1.4} />
    case 'well':
      return <circle cx={22} cy={mid} r={3.4} fill="none" stroke={BLUE} strokeWidth={1.4} />
    case 'rock-awash':
      return (
        <g fill={BLUE}>
          <circle cx={22} cy={mid} r={1.1} />
          <circle cx={17} cy={mid} r={1.1} />
          <circle cx={27} cy={mid} r={1.1} />
          <circle cx={22} cy={mid - 5} r={1.1} />
          <circle cx={22} cy={mid + 5} r={1.1} />
        </g>
      )

    // ── buildings and points ────────────────────────────────────────────
    case 'building':
      return <rect x={18} y={mid - 4} width={9} height={8} fill={INK} opacity={0.75} />
    case 'mrt':
      return (
        <g>
          <ellipse cx={22} cy={mid} rx={8} ry={5} fill="none" stroke={RED} strokeWidth={1.6} />
          <path d={`M13 ${mid + 4} L31 ${mid - 4}`} stroke={RED} strokeWidth={1.6} />
        </g>
      )
    case 'church':
      return (
        <g stroke={RED} strokeWidth={1.4} fill="none">
          <path d={`M22 ${mid + 6} V${mid - 7}`} />
          <path d={`M18.5 ${mid - 4} H25.5`} />
          <rect x={19} y={mid + 1} width={6} height={5} fill={RED} opacity={0.3} />
        </g>
      )
    case 'mosque':
      return (
        <g stroke={RED} strokeWidth={1.4} fill="none">
          <path d={`M22 ${mid + 6} V${mid - 3}`} />
          <path d={`M19.5 ${mid - 5.5} a3 3 0 1 0 3.4 3.6 a2.4 2.4 0 1 1 -3.4 -3.6z`} fill={RED} />
          <rect x={19} y={mid + 1} width={6} height={5} fill={RED} opacity={0.3} />
        </g>
      )
    case 'temple-ch':
      return (
        <g stroke={RED} strokeWidth={1.3} fill="none">
          <path d={`M22 ${mid + 6} V${mid - 4}`} />
          <path d={`M17.5 ${mid - 4} H26.5`} />
          <path d={`M19 ${mid - 6.5} H25`} />
          <rect x={19} y={mid + 1} width={6} height={5} fill={RED} opacity={0.3} />
        </g>
      )
    case 'temple-hin':
      return (
        <g stroke={RED} strokeWidth={1.3} fill="none">
          <path d={`M22 ${mid + 6} V${mid - 7}`} />
          <path d={`M18.5 ${mid - 4} V${mid - 7} M25.5 ${mid - 4} V${mid - 7} M18.5 ${mid - 4} H25.5`} />
          <rect x={19} y={mid + 1} width={6} height={5} fill={RED} opacity={0.3} />
        </g>
      )
    case 'lighthouse':
      return (
        <g stroke={INK} strokeWidth={1.3} fill="none">
          <path d={`M19 ${mid + 6} L20.5 ${mid - 3} H23.5 L25 ${mid + 6} Z`} />
          <circle cx={22} cy={mid - 5} r={1.6} fill={INK} />
          <g strokeWidth={1}>
            <path d={`M16 ${mid - 8} L19 ${mid - 6}`} />
            <path d={`M28 ${mid - 8} L25 ${mid - 6}`} />
          </g>
        </g>
      )
    case 'wireless-mast':
      return (
        <g stroke={INK} strokeWidth={1.2} fill="none">
          <path d={`M22 ${mid + 6} V${mid - 4}`} />
          <path d={`M18.5 ${mid + 6} L22 ${mid - 1} L25.5 ${mid + 6}`} />
          <circle cx={22} cy={mid - 6} r={1.4} fill={INK} />
        </g>
      )
    case 'beacon':
      return (
        <g stroke={INK} strokeWidth={1.2} fill="none">
          <path d={`M18 ${mid + 6} L22 ${mid - 5} L26 ${mid + 6} Z`} />
          <path d={`M19.5 ${mid + 2} H24.5`} />
        </g>
      )
    case 'buoy':
      return (
        <g stroke={INK} strokeWidth={1.2} fill="none">
          <path d={`M19 ${mid + 5} q3 -9 6 0 z`} />
          <path d={`M15 ${mid + 5} h14`} stroke={BLUE} />
        </g>
      )
    case 'quarry':
      return (
        <g stroke={INK} strokeWidth={1.1} fill="none">
          <path d={`M13 ${mid + 4} a9 6 0 0 1 18 0`} />
          {[-6, -3, 0, 3, 6].map((d) => (
            <path key={d} d={`M${22 + d} ${mid + 4} l0 -${5 - Math.abs(d) * 0.4}`} strokeWidth={0.9} />
          ))}
        </g>
      )
    case 'rifle-range':
      return (
        <g stroke={INK} strokeWidth={1.1} fill="none">
          <rect x={10} y={mid - 4} width={24} height={8} />
          <path d={`M10 ${mid} H34`} strokeWidth={0.8} />
          <path d={`M16 ${mid - 4} V${mid + 4} M28 ${mid - 4} V${mid + 4}`} strokeWidth={0.8} />
        </g>
      )
    case 'cemetery':
      return (
        <g>
          <rect x={6} y={5} width={32} height={16} fill={areaFill(ns, 'cemetery')} stroke={INK} strokeWidth={0.8} strokeDasharray="3 2" />
        </g>
      )
    case 'built-up':
      return <rect x={4} y={4} width={36} height={18} fill={areaFill(ns, 'built-up')} stroke={INK} strokeWidth={0.7} opacity={0.9} />

    // ── area patterns ───────────────────────────────────────────────────
    case 'primary-forest':
    case 'secondary-forest':
    case 'mangrove':
    case 'scrub':
    case 'grassfield':
    case 'park':
    case 'rubber':
    case 'coconut':
    case 'oil-palm':
      return area(ns, id)
    case 'swamp-fresh':
    case 'sand':
    case 'mud':
      return (
        <>
          <rect x={2} y={3} width={40} height={20} fill={areaFill(ns, id)} />
          <rect x={2} y={3} width={40} height={20} fill="none" stroke={BLUE} strokeWidth={0.7} opacity={0.4} />
        </>
      )
    default:
      return null
  }
}
