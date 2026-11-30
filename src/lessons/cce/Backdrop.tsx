import { memo } from 'react'
import type { CceScene } from './types'

/**
 * Flat vector settings for the comic panels, drawn in the same cartoon
 * language as the sprites: few shapes, one dark outline weight, no gradients
 * except a single sky wash. Every scene is a 160 x 90 box so a panel of any
 * size crops it the same way.
 */

const INK = '#15213b'

const Sky = ({ a, b }: { a: string; b: string }) => (
  <>
    <defs>
      <linearGradient id={`sky-${a.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
    <rect width="160" height="90" fill={`url(#sky-${a.slice(1)})`} />
  </>
)

const Floor = ({ y, fill, line }: { y: number; fill: string; line?: string }) => (
  <>
    <rect x="0" y={y} width="160" height={90 - y} fill={fill} />
    <line x1="0" y1={y} x2="160" y2={y} stroke={line ?? INK} strokeWidth="1.2" opacity="0.5" />
  </>
)

function Scene({ scene }: { scene: CceScene }) {
  switch (scene) {
    case 'classroom':
      return (
        <>
          <rect width="160" height="90" fill="#fdf3dc" />
          <Floor y={62} fill="#d9a05b" />
          <rect x="14" y="12" width="60" height="34" rx="2" fill="#2f5d4a" stroke={INK} strokeWidth="1.6" />
          <path d="M20 22h34M20 30h46M20 38h26" stroke="#ffffff" strokeWidth="1.4" opacity="0.8" strokeLinecap="round" />
          <rect x="96" y="14" width="46" height="30" rx="2" fill="#bfe6f5" stroke={INK} strokeWidth="1.6" />
          <path d="M119 14v30M96 29h46" stroke={INK} strokeWidth="1.2" />
          <rect x="8" y="54" width="30" height="5" rx="1.5" fill="#c98d55" stroke={INK} strokeWidth="1.2" />
          <rect x="122" y="54" width="30" height="5" rx="1.5" fill="#c98d55" stroke={INK} strokeWidth="1.2" />
        </>
      )
    case 'corridor':
      return (
        <>
          <rect width="160" height="90" fill="#eef1f6" />
          <Floor y={58} fill="#c9ccd6" />
          <path d="M0 58L46 30h68l46 28z" fill="#dde2ec" stroke={INK} strokeWidth="1.2" />
          <rect x="18" y="20" width="22" height="38" rx="2" fill="#9fb3cc" stroke={INK} strokeWidth="1.5" />
          <rect x="120" y="20" width="22" height="38" rx="2" fill="#9fb3cc" stroke={INK} strokeWidth="1.5" />
          <circle cx="36" cy="40" r="1.6" fill={INK} />
          <circle cx="124" cy="40" r="1.6" fill={INK} />
          <path d="M60 58v-18h40v18" fill="#f3f6fb" stroke={INK} strokeWidth="1.4" />
        </>
      )
    case 'canteen':
      return (
        <>
          <rect width="160" height="90" fill="#fff2e0" />
          <Floor y={60} fill="#e3d2bb" />
          <rect x="4" y="16" width="52" height="26" rx="2" fill="#e8653f" stroke={INK} strokeWidth="1.6" />
          <path d="M8 24h44M8 32h30" stroke="#fff6e8" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="4" y="42" width="52" height="18" fill="#f6ddc0" stroke={INK} strokeWidth="1.4" />
          <rect x="96" y="52" width="56" height="4" rx="1.5" fill="#c98d55" stroke={INK} strokeWidth="1.2" />
          <rect x="104" y="56" width="4" height="14" fill="#a8762f" stroke={INK} strokeWidth="1.1" />
          <rect x="140" y="56" width="4" height="14" fill="#a8762f" stroke={INK} strokeWidth="1.1" />
          <path d="M64 16v26h26" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.4" />
        </>
      )
    case 'voiddeck':
      return (
        <>
          <rect width="160" height="90" fill="#e9eef2" />
          <Floor y={62} fill="#b9bfc8" />
          <rect x="10" y="10" width="14" height="52" fill="#dfe4ea" stroke={INK} strokeWidth="1.5" />
          <rect x="136" y="10" width="14" height="52" fill="#dfe4ea" stroke={INK} strokeWidth="1.5" />
          <rect x="0" y="4" width="160" height="8" fill="#cdd4dc" stroke={INK} strokeWidth="1.2" />
          <rect x="54" y="44" width="40" height="5" rx="2" fill="#6fae8a" stroke={INK} strokeWidth="1.3" />
          <rect x="58" y="49" width="4" height="13" fill="#4a8265" stroke={INK} strokeWidth="1.1" />
          <rect x="86" y="49" width="4" height="13" fill="#4a8265" stroke={INK} strokeWidth="1.1" />
        </>
      )
    case 'playground':
      return (
        <>
          <Sky a="#9ddcf7" b="#d7f0fb" />
          <Floor y={64} fill="#8fd06e" />
          <ellipse cx="128" cy="56" rx="22" ry="14" fill="#56a83f" stroke={INK} strokeWidth="1.4" />
          <rect x="124" y="56" width="6" height="12" fill="#8a5a32" stroke={INK} strokeWidth="1.2" />
          <path d="M18 64V32h34v32" fill="none" stroke={INK} strokeWidth="2" />
          <path d="M22 32v32M30 32v32M38 32v32M46 32v32" stroke="#e8653f" strokeWidth="2" />
          <circle cx="78" cy="22" r="8" fill="#ffd23f" stroke={INK} strokeWidth="1.4" />
        </>
      )
    case 'busstop':
      return (
        <>
          <Sky a="#bfe3f7" b="#e6f4fb" />
          <Floor y={64} fill="#b0b6bf" />
          <rect x="16" y="22" width="60" height="6" rx="2" fill="#4f8ae0" stroke={INK} strokeWidth="1.5" />
          <rect x="18" y="28" width="4" height="36" fill="#6b7689" stroke={INK} strokeWidth="1.2" />
          <rect x="70" y="28" width="4" height="36" fill="#6b7689" stroke={INK} strokeWidth="1.2" />
          <rect x="26" y="48" width="40" height="5" rx="2" fill="#c98d55" stroke={INK} strokeWidth="1.2" />
          <rect x="104" y="30" width="48" height="30" rx="4" fill="#e8653f" stroke={INK} strokeWidth="1.6" />
          <rect x="110" y="36" width="12" height="10" fill="#bfe6f5" stroke={INK} strokeWidth="1.2" />
          <rect x="126" y="36" width="12" height="10" fill="#bfe6f5" stroke={INK} strokeWidth="1.2" />
          <circle cx="116" cy="62" r="5" fill="#24305e" stroke={INK} strokeWidth="1.2" />
          <circle cx="142" cy="62" r="5" fill="#24305e" stroke={INK} strokeWidth="1.2" />
        </>
      )
    case 'home':
      return (
        <>
          <rect width="160" height="90" fill="#fdeedd" />
          <Floor y={64} fill="#c98d55" />
          <rect x="12" y="14" width="34" height="26" rx="2" fill="#bfe6f5" stroke={INK} strokeWidth="1.6" />
          <path d="M29 14v26M12 27h34" stroke={INK} strokeWidth="1.2" />
          <rect x="60" y="44" width="56" height="20" rx="3" fill="#5ec0d8" stroke={INK} strokeWidth="1.6" />
          <rect x="66" y="38" width="44" height="8" rx="3" fill="#8ad6e8" stroke={INK} strokeWidth="1.3" />
          <rect x="128" y="30" width="22" height="34" rx="2" fill="#a8762f" stroke={INK} strokeWidth="1.5" />
          <circle cx="146" cy="47" r="1.6" fill={INK} />
        </>
      )
    case 'shop':
      return (
        <>
          <rect width="160" height="90" fill="#fff3e4" />
          <Floor y={64} fill="#e0cdb0" />
          <rect x="6" y="10" width="148" height="10" fill="#e8653f" stroke={INK} strokeWidth="1.5" />
          <path d="M6 20h148v6H6z" fill="#ffd23f" stroke={INK} strokeWidth="1.2" />
          <rect x="10" y="30" width="46" height="34" rx="2" fill="#f6e3c8" stroke={INK} strokeWidth="1.4" />
          <path d="M10 42h46M10 54h46" stroke={INK} strokeWidth="1.1" opacity="0.6" />
          <rect x="100" y="46" width="52" height="18" rx="2" fill="#c98d55" stroke={INK} strokeWidth="1.5" />
          <rect x="112" y="38" width="16" height="8" rx="1.5" fill="#dde3ee" stroke={INK} strokeWidth="1.2" />
        </>
      )
    case 'library':
      return (
        <>
          <rect width="160" height="90" fill="#f3efe4" />
          <Floor y={64} fill="#b99a74" />
          <rect x="6" y="12" width="44" height="52" fill="#9a6b3f" stroke={INK} strokeWidth="1.6" />
          <path d="M6 26h44M6 40h44M6 54h44" stroke={INK} strokeWidth="1.2" />
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={9 + i * 6} y={16} width="4" height="9" fill={['#e8653f', '#4f8ae0', '#3fae8f', '#f2b53f', '#a56ae0', '#e86a9a'][i]} stroke={INK} strokeWidth="0.9" />
            ))}
          </g>
          <rect x="92" y="52" width="60" height="5" rx="2" fill="#c98d55" stroke={INK} strokeWidth="1.3" />
          <rect x="98" y="57" width="4" height="12" fill="#a8762f" stroke={INK} strokeWidth="1.1" />
          <rect x="142" y="57" width="4" height="12" fill="#a8762f" stroke={INK} strokeWidth="1.1" />
        </>
      )
    case 'field':
      return (
        <>
          <Sky a="#8fd4f5" b="#d9f1fb" />
          <Floor y={58} fill="#78c85c" />
          <path d="M0 58q40 -8 80 0t80 0v32H0z" fill="#64b84c" stroke="none" />
          <circle cx="24" cy="18" r="9" fill="#ffd23f" stroke={INK} strokeWidth="1.4" />
          <path d="M96 58V34h4v24M120 58V34h4v24M96 36h28" fill="none" stroke="#ffffff" strokeWidth="2" />
        </>
      )
    case 'phone':
      return (
        <>
          <rect width="160" height="90" fill="#1b2340" />
          <rect x="52" y="6" width="56" height="78" rx="8" fill="#0f1526" stroke="#4a5880" strokeWidth="2" />
          <rect x="56" y="14" width="48" height="62" rx="3" fill="#223055" />
          <rect x="60" y="20" width="40" height="10" rx="3" fill="#36508c" />
          <rect x="60" y="34" width="28" height="8" rx="3" fill="#2c4070" />
          <rect x="72" y="46" width="28" height="8" rx="3" fill="#36508c" />
          <circle cx="80" cy="80" r="2.4" fill="#4a5880" />
        </>
      )
    case 'night':
      return (
        <>
          <Sky a="#1d2a4f" b="#3a4a7a" />
          <Floor y={66} fill="#1b2340" line="#4a5880" />
          {[12, 34, 58, 86, 112, 140].map((x, i) => (
            <circle key={x} cx={x} cy={10 + (i % 3) * 9} r="1.4" fill="#ffffff" opacity={0.8} />
          ))}
          <circle cx="132" cy="18" r="8" fill="#f6e8b8" stroke="#d8c88a" strokeWidth="1.2" />
          <rect x="16" y="34" width="26" height="32" fill="#2a3660" stroke="#4a5880" strokeWidth="1.2" />
          <rect x="22" y="40" width="6" height="6" fill="#ffd87a" />
          <rect x="32" y="52" width="6" height="6" fill="#ffd87a" />
        </>
      )
    default:
      return <rect width="160" height="90" fill="#fdf6e8" />
  }
}

export const Backdrop = memo(function Backdrop({ scene }: { scene: CceScene }) {
  return (
    <svg className="cce-bg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <Scene scene={scene} />
    </svg>
  )
})
