import { useId } from 'react'
import type { CapsuleDesign, FinishId, ShapeId } from '../../lib/keepsakes/model'

const METAL: Record<FinishId, [string, string, string]> = {
  chrome: ['#f3f7fb', '#8d9aa8', '#3d4752'],
  obsidian: ['#5a6070', '#1d2029', '#08090d'],
  ceramic: ['#ffffff', '#dcdcd6', '#9b9d9c'],
  brass: ['#fbe3a4', '#b98a3c', '#5d3f14'],
}

/** Outline of the hull, then the glass between its two ends, in a 60 by 100 box. */
const HULL: Record<ShapeId, { hull: string; glass: string }> = {
  pod: { hull: 'M12 30a18 18 0 0 1 36 0v40a18 18 0 0 1-36 0z', glass: 'M12 32h36v36h-36z' },
  orb: { hull: 'M30 21a29 29 0 1 1 0 58a29 29 0 0 1 0-58z', glass: 'M5 35.500a29 29 0 0 1 50 0q5 14.500 0 29a29 29 0 0 1-50 0q-5-14.500 0-29z' },
  crystal: { hull: 'M30 4l18 24v44l-18 24l-18-24v-44z', glass: 'M12 32h36v36h-36z' },
  monolith: { hull: 'M12 9h36v82h-36z', glass: 'M12 24h36v52h-36z' },
}

/** A small flat drawing of a capsule, for lists. */
export function CapsuleGlyph({ design, sealed, className }: { design: CapsuleDesign; sealed?: boolean; className?: string }) {
  const id = useId().replace(/[^a-z0-9]/gi, '')
  const [hi, mid, lo] = METAL[design.finish]
  const { hull, glass } = HULL[design.shape]
  return (
    <svg viewBox="0 0 60 100" className={className} aria-hidden style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`${id}m`}>
          <stop offset="0" stopColor={lo} />
          <stop offset=".28" stopColor={hi} />
          <stop offset=".6" stopColor={mid} />
          <stop offset="1" stopColor={lo} />
        </linearGradient>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset=".3" stopColor={design.glow} />
          <stop offset="1" stopColor={design.glow} stopOpacity=".08" />
        </radialGradient>
        <filter id={`${id}b`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <path d={hull} fill={design.glow} opacity=".45" filter={`url(#${id}b)`} />
      <path d={hull} fill={`url(#${id}m)`} />
      {sealed ? (
        <>
          <path d={design.shape === 'orb' ? 'M1 50h58' : 'M12 50h36'} stroke={design.glow} strokeWidth="2.2" className="ks-pulse" />
          <path d={design.shape === 'orb' ? 'M5 35.500h50M5 64.500h50' : 'M12 32h36M12 68h36'} stroke={lo} strokeWidth="1.2" />
        </>
      ) : (
        <>
          <path d={glass} fill="#0a1220" />
          <path d={glass} fill={`url(#${id}g)`} className="ks-pulse" />
        </>
      )}
    </svg>
  )
}
