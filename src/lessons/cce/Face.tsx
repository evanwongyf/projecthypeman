import { memo } from 'react'
import { CAST } from './cast'
import type { CastId, Emotion } from './types'

/**
 * A cartoon portrait drawn from parameters, so any character can hold any
 * expression without a library of images. The expression table below is the
 * whole emotional range of the episodes: brows, eyes, mouth and a few extras
 * (tears, sweat, blush) are enough, and keeping it small keeps the faces
 * consistent with each other.
 *
 * Drawn in a 100 x 118 box: head, then shoulders, so a figure can be placed in
 * a panel as a bust or, with `full`, as a standing figure.
 */

const INK = '#15213b'

type Look = {
  /** Eyebrow height (lower number is higher on the face) and tilt in degrees. */
  brow: number
  tilt: number
  eye: 'open' | 'wide' | 'narrow' | 'closed' | 'down' | 'up' | 'squeezed'
  mouth: string
  /** Extra marks that carry most of the feeling. */
  marks?: ('tear' | 'sweat' | 'blush' | 'anger' | 'shine' | 'shade')[]
  /** Head tilt in degrees; small amounts read as mood. */
  head?: number
  /** How the arms hang, when the figure is drawn full length. */
  arms?: ArmPose
}

/**
 * Arms are two mirrored strokes from the shoulder. A pose is how far they
 * drop and where the hands end up, which is enough to read across a room:
 * held in and low when someone has made themselves small, further out and
 * higher when they are sure of themselves.
 */
type ArmPose = 'rest' | 'tight' | 'open' | 'down'

const ARMS: Record<ArmPose, { cx: number; cy: number; ex: number; ey: number }> = {
  rest: { cx: 14, cy: 14, ex: 14, ey: 134 },
  tight: { cx: 9, cy: 13, ex: 18, ey: 129 },
  open: { cx: 19, cy: 11, ex: 9, ey: 127 },
  down: { cx: 11, cy: 17, ex: 16, ey: 141 },
}

/** The left arm of a pose, and its mirror, as a path and a hand position. */
function armPaths(a: (typeof ARMS)[ArmPose]) {
  return [
    { d: `M30 104Q${30 - a.cx} ${104 + a.cy} ${a.ex} ${a.ey}`, hx: a.ex, hy: a.ey },
    { d: `M70 104Q${70 + a.cx} ${104 + a.cy} ${100 - a.ex} ${a.ey}`, hx: 100 - a.ex, hy: a.ey },
  ]
}

const LOOKS: Record<Emotion, Look> = {
  calm: { brow: 34, tilt: 0, eye: 'open', mouth: 'M38 70q12 7 24 0', arms: 'rest' },
  happy: { brow: 31, tilt: -3, eye: 'closed', mouth: 'M34 66q16 16 32 0', marks: ['blush', 'shine'], arms: 'open' },
  proud: { brow: 30, tilt: -6, eye: 'narrow', mouth: 'M36 67q14 11 28 -1', marks: ['shine'], head: -4, arms: 'open' },
  worried: { brow: 32, tilt: 10, eye: 'open', mouth: 'M38 72q12 -5 24 1', marks: ['sweat'], arms: 'tight' },
  sad: { brow: 33, tilt: 14, eye: 'down', mouth: 'M38 74q12 -8 24 0', marks: ['tear'], head: 5, arms: 'down' },
  hurt: { brow: 32, tilt: 16, eye: 'squeezed', mouth: 'M38 75q12 -10 24 1', marks: ['tear', 'blush'], head: 7, arms: 'tight' },
  angry: { brow: 36, tilt: -18, eye: 'narrow', mouth: 'M37 74q13 -7 26 0', marks: ['anger'], arms: 'open' },
  ashamed: { brow: 34, tilt: 12, eye: 'down', mouth: 'M40 73q10 -3 20 0', marks: ['blush', 'shade'], head: 9, arms: 'tight' },
  surprised: { brow: 25, tilt: 0, eye: 'wide', mouth: 'M50 71a7 8 0 1 0 0.1 0', arms: 'open' },
  relieved: { brow: 33, tilt: 4, eye: 'closed', mouth: 'M38 68q12 9 24 0', marks: ['sweat'], arms: 'rest' },
  thinking: { brow: 31, tilt: -8, eye: 'up', mouth: 'M40 71q10 2 20 -2', head: -6, arms: 'tight' },
  determined: { brow: 35, tilt: -12, eye: 'narrow', mouth: 'M37 70h26', arms: 'open' },
  smug: { brow: 30, tilt: -10, eye: 'narrow', mouth: 'M38 68q12 10 24 -3', head: -5, arms: 'open' },
  scared: { brow: 27, tilt: 14, eye: 'wide', mouth: 'M42 72q8 9 16 0q-8 5 -16 0', marks: ['sweat'], arms: 'tight' },
}

function Eye({ x, kind }: { x: number; kind: Look['eye'] }) {
  const y = 50
  if (kind === 'closed') return <path d={`M${x - 7} ${y}q7 7 14 0`} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
  if (kind === 'squeezed') return <path d={`M${x - 7} ${y + 2}q7 -8 14 0`} fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
  const rx = kind === 'wide' ? 7.4 : kind === 'narrow' ? 6.4 : 6.8
  const ry = kind === 'wide' ? 8.6 : kind === 'narrow' ? 3.6 : 7.2
  const px = x + (kind === 'up' ? 0 : 0.4)
  const py = kind === 'down' ? y + 2.4 : kind === 'up' ? y - 2.6 : y + 0.4
  const pr = kind === 'wide' ? 3.6 : 3.2
  return (
    <>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#ffffff" stroke={INK} strokeWidth={1.6} />
      <circle cx={px} cy={py} r={pr} fill={INK} />
      <circle cx={px - 1.2} cy={py - 1.4} r={1.1} fill="#ffffff" />
    </>
  )
}

function Hair({ style, hair, hair2 }: { style: string; hair: string; hair2: string }) {
  switch (style) {
    case 'bob':
      return (
        <>
          <path d="M18 46c0-18 13-30 32-30s32 12 32 30v26c-5 2-9-2-9-10 0-14-10-20-23-20s-23 6-23 20c0 8-4 12-9 10z" fill={hair} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M26 36c6-9 16-13 24-13" fill="none" stroke={hair2} strokeWidth={3} strokeLinecap="round" />
        </>
      )
    case 'ponytail':
      return (
        <>
          <path d="M80 40c10 2 14 12 12 24-2 12-8 16-12 14 4-10 4-26 0-38z" fill={hair} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
          <path d="M20 44c0-17 13-28 30-28s30 11 30 28c-6-10-16-14-30-14s-24 4-30 14z" fill={hair} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        </>
      )
    case 'curls':
      return (
        <>
          <circle cx="28" cy="34" r="12" fill={hair} stroke={INK} strokeWidth={2.2} />
          <circle cx="50" cy="26" r="14" fill={hair} stroke={INK} strokeWidth={2.2} />
          <circle cx="72" cy="34" r="12" fill={hair} stroke={INK} strokeWidth={2.2} />
          <circle cx="38" cy="26" r="11" fill={hair} stroke={INK} strokeWidth={2.2} />
          <circle cx="62" cy="26" r="11" fill={hair} stroke={INK} strokeWidth={2.2} />
          <circle cx="44" cy="30" r="10" fill={hair2} stroke="none" opacity={0.5} />
        </>
      )
    case 'bun':
      return (
        <>
          <circle cx="50" cy="14" r="11" fill={hair} stroke={INK} strokeWidth={2.2} />
          <path d="M20 44c0-17 13-28 30-28s30 11 30 28c-6-10-16-15-30-15s-24 5-30 15z" fill={hair} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        </>
      )
    case 'tudung':
      return (
        <>
          {/* One path with the face cut out of it, so the headscarf frames the
              face instead of covering it. */}
          <path
            d="M14 56c0-24 16-40 36-40s36 16 36 40c0 16-6 28-10 32H24c-4-4-10-16-10-32zM50 26c-13 0-22 11-22 26s9 27 22 27 22-12 22-27-9-26-22-26z"
            fill={hair}
            fillRule="evenodd"
            stroke={INK}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          <path d="M26 42c3-11 12-18 24-18" fill="none" stroke={hair2} strokeWidth={3} strokeLinecap="round" />
        </>
      )
    case 'crop':
      return (
        <>
          <path d="M21 42c0-16 13-26 29-26s29 10 29 26c-7-8-17-11-29-11s-22 3-29 11z" fill={hair} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M30 32c5-6 12-9 20-9" fill="none" stroke={hair2} strokeWidth={2.6} strokeLinecap="round" />
        </>
      )
    case 'bald':
      return null
    default:
      return (
        <>
          <path d="M21 44c0-17 13-28 29-28s29 11 29 28c-5-11-12-16-20-13-6 2-10 5-18 4-9-1-14 2-20 9z" fill={hair} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M30 30c5-6 12-9 20-9" fill="none" stroke={hair2} strokeWidth={2.6} strokeLinecap="round" />
        </>
      )
  }
}

export const Face = memo(function Face({
  who,
  emotion = 'calm',
  size = 6,
  full,
  flip,
  className,
  style,
}: {
  who: CastId
  emotion?: Emotion
  /** Height in em. */
  size?: number
  /** Draw shoulders and arms as well as the head. */
  full?: boolean
  flip?: boolean
  className?: string
  style?: React.CSSProperties
}) {
  const p = CAST[who]
  const look = LOOKS[emotion]
  const marks = look.marks ?? []
  const arm = ARMS[look.arms ?? 'rest']
  const h = full ? 150 : 118
  return (
    <svg
      viewBox={`0 0 100 ${h}`}
      className={className}
      style={{ height: `${size}em`, width: `${(size * 100) / h}em`, display: 'block', overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined, ...style }}
      aria-hidden
    >
      {/* neck: drawn before the shoulders so the collar sits over it, and
          outside the head group so it stays planted on the body when the
          head tilts */}
      <g>
        <path d="M41 72h18v14c0 6 2 10 6 13H35c4-3 6-7 6-13z" fill={p.skin} stroke="none" />
        {/* shadow the jaw casts on the neck */}
        <path d="M40 84q10 10 20 0v7q-10 9 -20 0z" fill="#00000024" stroke="none" />
        {/* sides only, so there is no line across the jaw or the collar */}
        <path d="M41 80v6c0 6-2 10-6 13M59 80v6c0 6 2 10 6 13" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      </g>
      {/* arms, drawn before the torso so the shoulder joint is covered by it.
          Each arm is one stroke laid twice, ink under sleeve, which keeps the
          outline an even weight around a curve. The emotion decides the pose:
          arms held in when someone is small, out when they are not. */}
      {full && (
        <g>
          {armPaths(arm).map((a, i) => (
            <g key={i}>
              <path d={a.d} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
              <path d={a.d} fill="none" stroke={p.top} strokeWidth={11} strokeLinecap="round" />
              <circle cx={a.hx} cy={a.hy} r={6.6} fill={p.skin} stroke={INK} strokeWidth={2.4} />
            </g>
          ))}
        </g>
      )}
      {/* torso */}
      <path
        d={full ? `M50 96c15 0 24 10 25 26l3 28H22l3-28c1-16 10-26 25-26z` : `M50 96c22 0 34 10 38 26H12c4-16 16-26 38-26z`}
        fill={p.top}
        stroke={INK}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <path d={`M50 96c6 0 11 1 15 3l-15 13-15-13c4-2 9-3 15-3z`} fill={p.top2} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <g transform={`rotate(${look.head ?? 0} 50 60)`}>
        {/* ears */}
        <ellipse cx="17" cy="56" rx="6" ry="8" fill={p.skin} stroke={INK} strokeWidth={2.2} />
        <ellipse cx="83" cy="56" rx="6" ry="8" fill={p.skin} stroke={INK} strokeWidth={2.2} />
        {/* head */}
        <path d="M50 16c19 0 30 13 30 33 0 22-13 40-30 40S20 71 20 49c0-20 11-33 30-33z" fill={p.skin} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
        {marks.includes('shade') && <path d="M20 49c0 22 13 40 30 40 6 0 11-2 16-6-20 1-37-12-46-34z" fill="#00000018" stroke="none" />}
        <Hair style={p.style} hair={p.hair} hair2={p.hair2} />
        {/* brows */}
        <g stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none">
          <path d={`M30 ${look.brow}h14`} transform={`rotate(${look.tilt} 37 ${look.brow})`} />
          <path d={`M56 ${look.brow}h14`} transform={`rotate(${-look.tilt} 63 ${look.brow})`} />
        </g>
        <Eye x={37} kind={look.eye} />
        <Eye x={63} kind={look.eye} />
        {/* nose and mouth */}
        <path d="M50 58q3 5 -1 7" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" opacity={0.7} />
        <path d={look.mouth} fill={emotion === 'surprised' || emotion === 'scared' ? '#8a3a4a' : 'none'} stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        {marks.includes('blush') && (
          <>
            <ellipse cx="29" cy="64" rx="6" ry="3.4" fill="#ff8ea6" opacity={0.6} />
            <ellipse cx="71" cy="64" rx="6" ry="3.4" fill="#ff8ea6" opacity={0.6} />
          </>
        )}
        {marks.includes('tear') && (
          <>
            <path d="M31 57c-2 6-3 10-1 13 2 2 5 1 5-2 0-3-2-6-4-11z" fill="#7fd0f5" stroke={INK} strokeWidth={1.4} />
            <path d="M69 59c2 5 3 8 1 10-2 2-4 1-4-1 0-2 1-4 3-9z" fill="#7fd0f5" stroke={INK} strokeWidth={1.4} />
          </>
        )}
        {marks.includes('sweat') && <path d="M80 34c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" fill="#7fd0f5" stroke={INK} strokeWidth={1.6} />}
        {marks.includes('anger') && (
          <g stroke="#e8423f" strokeWidth={2.4} strokeLinecap="round" fill="none">
            <path d="M74 26l8 8M82 26l-8 8" />
          </g>
        )}
        {marks.includes('shine') && <ellipse cx="34" cy="30" rx="7" ry="4" fill="#ffffff" opacity={0.35} transform="rotate(-24 34 30)" />}
      </g>
    </svg>
  )
})
