import { memo } from 'react'
import type { CceScene } from './types'

/**
 * Flat vector settings for the comic panels, drawn in the same cartoon
 * language as the sprites: few weights of outline, warm flat colour, no
 * gradients except a single sky wash. Every scene is a 160 x 90 box so a
 * panel of any size crops it the same way.
 *
 * A panel is read for a second or two, so the detail is there to say where we
 * are at a glance -- a fan turning, a notice board, a tray rail, a line of
 * shoes -- and it stays in the upper and outer thirds, because the middle and
 * the bottom belong to the figures and the words.
 */

const INK = '#15213b'

const Sky = ({ a, b, id }: { a: string; b: string; id: string }) => (
  <>
    <defs>
      <linearGradient id={`cce-sky-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
    <rect width="160" height="90" fill={`url(#cce-sky-${id})`} />
  </>
)

const Floor = ({ y, fill, line }: { y: number; fill: string; line?: string }) => (
  <>
    <rect x="0" y={y} width="160" height={90 - y} fill={fill} />
    <line x1="0" y1={y} x2="160" y2={y} stroke={line ?? INK} strokeWidth="1.4" opacity="0.55" />
  </>
)

/** Floor tiles in perspective: a few lines, enough to say "indoors". */
const Tiles = ({ y, tint }: { y: number; tint: string }) => (
  <g stroke={tint} strokeWidth="0.9" opacity="0.5" fill="none">
    {[-40, 0, 40, 80, 120, 160, 200].map((x) => (
      <line key={x} x1={x} y1="90" x2={80 + (x - 80) * 0.34} y2={y} />
    ))}
    <line x1="0" y1={y + (90 - y) * 0.35} x2="160" y2={y + (90 - y) * 0.35} />
    <line x1="0" y1={y + (90 - y) * 0.72} x2="160" y2={y + (90 - y) * 0.72} />
  </g>
)

/** A potted plant, the one prop every school corridor has. Plants sit in the
    foreground corners, below head height, so they never read as part of
    somebody's hair. */
const Plant = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-16c6-5 11-4 12 2 1 5-4 9-11 8z" fill="#3fae8f" stroke={INK} strokeWidth="1.2" />
    <path d="M0-16c-6-5-11-4-12 2-1 5 4 9 11 8z" fill="#2f9478" stroke={INK} strokeWidth="1.2" />
    <path d="M0-20c4-6 9-7 11-2 2 5-3 10-10 10z" fill="#58c7a4" stroke={INK} strokeWidth="1.2" />
    <path d="M-7 0h14l-2 10h-10z" fill="#e8653f" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
  </g>
)

/** A ceiling fan, seen from below and slightly on. */
const Fan = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1="0" y1="-6" x2="0" y2="0" stroke={INK} strokeWidth="1.4" />
    <ellipse cx="-11" cy="1" rx="11" ry="2.6" fill="#f2b53f" stroke={INK} strokeWidth="1.1" />
    <ellipse cx="11" cy="1" rx="11" ry="2.6" fill="#f2b53f" stroke={INK} strokeWidth="1.1" />
    <circle cx="0" cy="0" r="3" fill="#e8653f" stroke={INK} strokeWidth="1.2" />
  </g>
)

/** A pinned-up notice, tilted a little as they always are. */
const Notice = ({ x, y, w = 14, h = 10, fill = '#fff6e0', tilt = -4 }: { x: number; y: number; w?: number; h?: number; fill?: string; tilt?: number }) => (
  <g transform={`rotate(${tilt} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x} y={y} width={w} height={h} fill={fill} stroke={INK} strokeWidth="1.1" />
    <path d={`M${x + 2} ${y + 3}h${w - 5}M${x + 2} ${y + 6}h${w - 8}`} stroke={INK} strokeWidth="0.8" opacity="0.5" />
  </g>
)

function Scene({ scene }: { scene: CceScene }) {
  switch (scene) {
    case 'classroom':
      return (
        <>
          <rect width="160" height="90" fill="#fdf0d6" />
          {/* wall band and skirting, so the room has a height to it */}
          <rect x="0" y="52" width="160" height="10" fill="#f6dfb4" />
          <Floor y={62} fill="#d9a05b" />
          <Tiles y={62} tint="#a8762f" />
          <Fan x={118} y={6} />
          {/* board, with today's date still on it */}
          <rect x="10" y="12" width="64" height="36" rx="2" fill="#2f7a5c" stroke={INK} strokeWidth="1.8" />
          <rect x="10" y="48" width="64" height="3" fill="#c98d55" stroke={INK} strokeWidth="1.1" />
          <path d="M16 21h38M16 29h48M16 37h28" stroke="#ffffff" strokeWidth="1.5" opacity="0.9" strokeLinecap="round" />
          <rect x="60" y="49" width="7" height="1.6" fill="#ffd23f" stroke={INK} strokeWidth="0.7" />
          {/* window with a sunny day behind it */}
          <rect x="96" y="14" width="48" height="32" rx="2" fill="#9fe0f7" stroke={INK} strokeWidth="1.8" />
          <path d="M96 34h48" stroke="#6cc95a" strokeWidth="4" />
          <circle cx="134" cy="22" r="5" fill="#ffd23f" stroke={INK} strokeWidth="1.1" />
          <path d="M120 14v32M96 30h48" stroke={INK} strokeWidth="1.3" />
          {/* notice board and a clock */}
          <rect x="78" y="16" width="14" height="18" fill="#c98d55" stroke={INK} strokeWidth="1.3" />
          <Notice x={80} y={19} w={10} h={6} fill="#ffd9e2" tilt={-6} />
          <Notice x={80} y={26} w={10} h={6} fill="#d9f0ff" tilt={5} />
          <circle cx="152" cy="12" r="6" fill="#fffaf0" stroke={INK} strokeWidth="1.4" />
          <path d="M152 12v-3.5M152 12l2.5 2" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
          {/* desks at the edges, cropped, so the class carries on past the frame */}
          <rect x="2" y="56" width="30" height="4.5" rx="1.5" fill="#e0a85c" stroke={INK} strokeWidth="1.3" />
          <rect x="6" y="60" width="3" height="10" fill="#a8762f" stroke={INK} strokeWidth="1" />
          <rect x="26" y="60" width="3" height="10" fill="#a8762f" stroke={INK} strokeWidth="1" />
          <rect x="128" y="56" width="30" height="4.5" rx="1.5" fill="#e0a85c" stroke={INK} strokeWidth="1.3" />
          <rect x="132" y="60" width="3" height="10" fill="#a8762f" stroke={INK} strokeWidth="1" />
          <rect x="152" y="60" width="3" height="10" fill="#a8762f" stroke={INK} strokeWidth="1" />
          <Plant x={7} y={80} s={0.9} />
        </>
      )
    case 'corridor':
      return (
        <>
          <rect width="160" height="90" fill="#fff1dc" />
          {/* the corridor runs away from us: wall, rail, and a bright end */}
          <path d="M0 58L48 28h64l48 30z" fill="#ffe3bb" stroke={INK} strokeWidth="1.3" />
          <rect x="66" y="30" width="28" height="28" fill="#9fe0f7" stroke={INK} strokeWidth="1.4" />
          <path d="M80 30v28M66 44h28" stroke={INK} strokeWidth="1" />
          <Floor y={58} fill="#e2b989" />
          <Tiles y={58} tint="#b07f3f" />
          <path d="M0 42L48 30M160 42l-48-12" stroke="#4f8ae0" strokeWidth="2.6" strokeLinecap="round" />
          {/* classroom doors, each with a small window and a number */}
          <rect x="12" y="22" width="24" height="36" rx="2" fill="#4f8ae0" stroke={INK} strokeWidth="1.6" />
          <rect x="16" y="26" width="16" height="10" fill="#d9f0ff" stroke={INK} strokeWidth="1.1" />
          <circle cx="32" cy="44" r="1.8" fill="#ffd23f" stroke={INK} strokeWidth="0.9" />
          <rect x="124" y="22" width="24" height="36" rx="2" fill="#e8653f" stroke={INK} strokeWidth="1.6" />
          <rect x="128" y="26" width="16" height="10" fill="#d9f0ff" stroke={INK} strokeWidth="1.1" />
          <circle cx="128" cy="44" r="1.8" fill="#ffd23f" stroke={INK} strokeWidth="0.9" />
          <Notice x={42} y={30} w={13} h={10} fill="#fff6e0" tilt={-5} />
          <Notice x={104} y={32} w={13} h={10} fill="#e4ffe8" tilt={6} />
          <Plant x={7} y={80} s={0.9} />
          <Plant x={153} y={80} s={0.9} />
        </>
      )
    case 'canteen':
      return (
        <>
          <rect width="160" height="90" fill="#fff0d9" />
          <Floor y={60} fill="#e8c79a" />
          <Tiles y={60} tint="#b98a4e" />
          {/* the stall: awning, menu board, drinks */}
          <rect x="2" y="14" width="56" height="28" rx="2" fill="#e8653f" stroke={INK} strokeWidth="1.8" />
          <path d="M6 22h46M6 30h30M6 36h38" stroke="#fff6e8" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M0 42h62l-4 8H4z" fill="#ffd23f" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8 42v8M18 42v8M28 42v8M38 42v8M48 42v8" stroke="#e8653f" strokeWidth="2.4" />
          <rect x="2" y="50" width="58" height="10" fill="#f6ddc0" stroke={INK} strokeWidth="1.4" />
          {/* a tray rail and two cups on the counter */}
          <path d="M2 54h58" stroke="#b98a4e" strokeWidth="1.2" />
          <rect x="44" y="44" width="5" height="7" rx="1" fill="#5ec0d8" stroke={INK} strokeWidth="1" />
          <rect x="52" y="45" width="5" height="6" rx="1" fill="#e86a9a" stroke={INK} strokeWidth="1" />
          {/* tables, one cropped, one whole */}
          <rect x="92" y="50" width="60" height="4.5" rx="1.5" fill="#e0a85c" stroke={INK} strokeWidth="1.3" />
          <rect x="100" y="54" width="4" height="16" fill="#a8762f" stroke={INK} strokeWidth="1.1" />
          <rect x="140" y="54" width="4" height="16" fill="#a8762f" stroke={INK} strokeWidth="1.1" />
          <rect x="112" y="44" width="20" height="6" rx="2" fill="#6cc95a" stroke={INK} strokeWidth="1.2" />
          <Fan x={104} y={4} />
          <Notice x={70} y={16} w={16} h={12} fill="#fff6e0" tilt={-5} />
          <Plant x={153} y={80} s={0.9} />
        </>
      )
    case 'voiddeck':
      return (
        <>
          <rect width="160" height="90" fill="#f2f7e8" />
          {/* pillars and the bright outside between them */}
          <rect x="0" y="2" width="160" height="9" fill="#f2b53f" stroke={INK} strokeWidth="1.3" />
          <rect x="26" y="20" width="34" height="42" fill="#bfe6f5" stroke={INK} strokeWidth="1.1" />
          <rect x="100" y="20" width="34" height="42" fill="#bfe6f5" stroke={INK} strokeWidth="1.1" />
          <path d="M26 44h34M100 44h34" stroke="#6cc95a" strokeWidth="5" />
          <rect x="8" y="11" width="16" height="51" fill="#f6ecd8" stroke={INK} strokeWidth="1.6" />
          <rect x="136" y="11" width="16" height="51" fill="#f6ecd8" stroke={INK} strokeWidth="1.6" />
          <rect x="62" y="11" width="14" height="51" fill="#f6ecd8" stroke={INK} strokeWidth="1.6" />
          <Floor y={62} fill="#ded3b6" />
          <Tiles y={62} tint="#a08a5e" />
          {/* the bench everything happens on, and a notice taped to a pillar */}
          <rect x="78" y="44" width="44" height="5" rx="2" fill="#3fae8f" stroke={INK} strokeWidth="1.4" />
          <rect x="83" y="49" width="4" height="13" fill="#2a8570" stroke={INK} strokeWidth="1.1" />
          <rect x="113" y="49" width="4" height="13" fill="#2a8570" stroke={INK} strokeWidth="1.1" />
          <Notice x={9} y={22} w={14} h={11} fill="#ffd9e2" tilt={-5} />
          <Notice x={63} y={26} w={12} h={10} fill="#fff6e0" tilt={4} />
          <Plant x={153} y={80} s={0.9} />
        </>
      )
    case 'playground':
      return (
        <>
          <Sky a="#8fd4f7" b="#e2f5fd" id="play" />
          <Floor y={64} fill="#7fcb5e" />
          <path d="M0 64q40-7 80 0t80 0v26H0z" fill="#68b94c" stroke="none" />
          {/* clouds, a tree with fruit, a slide and a swing */}
          <g fill="#ffffff" stroke={INK} strokeWidth="1.2">
            <path d="M24 16a7 7 0 0 1 13-3 6 6 0 0 1 9 6H24z" />
            <path d="M96 11a6 6 0 0 1 11-2 5 5 0 0 1 8 5H96z" />
          </g>
          <circle cx="146" cy="14" r="9" fill="#ffd23f" stroke={INK} strokeWidth="1.4" />
          <rect x="122" y="54" width="7" height="14" fill="#8a5a32" stroke={INK} strokeWidth="1.2" />
          <ellipse cx="125" cy="48" rx="24" ry="15" fill="#4fae3c" stroke={INK} strokeWidth="1.5" />
          <circle cx="116" cy="46" r="2.4" fill="#e8653f" stroke={INK} strokeWidth="0.9" />
          <circle cx="133" cy="51" r="2.4" fill="#e8653f" stroke={INK} strokeWidth="0.9" />
          {/* climbing frame */}
          <path d="M14 64V30h36v34" fill="none" stroke={INK} strokeWidth="2.2" />
          <path d="M22 30v34M30 30v34M38 30v34M46 30v34" stroke="#e8653f" strokeWidth="2.2" />
          <path d="M14 42h36M14 53h36" stroke="#4f8ae0" strokeWidth="2.2" />
          {/* swing */}
          <path d="M62 64V36h26v28" fill="none" stroke={INK} strokeWidth="2" />
          <path d="M70 36v16M80 36v16" stroke={INK} strokeWidth="1.2" />
          <rect x="67" y="52" width="16" height="3" rx="1" fill="#a56ae0" stroke={INK} strokeWidth="1.2" />
        </>
      )
    case 'busstop':
      return (
        <>
          <Sky a="#a8def7" b="#eaf7fd" id="bus" />
          <Floor y={64} fill="#c7b49a" />
          <path d="M0 70h160" stroke="#fffaf0" strokeWidth="1.6" strokeDasharray="7 6" opacity="0.8" />
          {/* shelter with a route board */}
          <rect x="10" y="20" width="66" height="7" rx="2" fill="#4f8ae0" stroke={INK} strokeWidth="1.6" />
          <rect x="12" y="27" width="4" height="37" fill="#3a6bb0" stroke={INK} strokeWidth="1.2" />
          <rect x="70" y="27" width="4" height="37" fill="#3a6bb0" stroke={INK} strokeWidth="1.2" />
          <rect x="20" y="30" width="20" height="14" fill="#fffaf0" stroke={INK} strokeWidth="1.2" />
          <path d="M23 34h14M23 38h10" stroke={INK} strokeWidth="0.9" opacity="0.6" />
          <rect x="22" y="50" width="42" height="5" rx="2" fill="#f2b53f" stroke={INK} strokeWidth="1.3" />
          <rect x="26" y="55" width="3.5" height="9" fill="#c98f1e" stroke={INK} strokeWidth="1" />
          <rect x="57" y="55" width="3.5" height="9" fill="#c98f1e" stroke={INK} strokeWidth="1" />
          {/* bus pulling in */}
          <rect x="100" y="26" width="56" height="34" rx="5" fill="#e8653f" stroke={INK} strokeWidth="1.8" />
          <rect x="106" y="32" width="13" height="11" rx="1.5" fill="#bfe6f5" stroke={INK} strokeWidth="1.2" />
          <rect x="123" y="32" width="13" height="11" rx="1.5" fill="#bfe6f5" stroke={INK} strokeWidth="1.2" />
          <rect x="140" y="32" width="13" height="11" rx="1.5" fill="#bfe6f5" stroke={INK} strokeWidth="1.2" />
          <rect x="104" y="47" width="24" height="4" rx="1.5" fill="#ffd23f" stroke={INK} strokeWidth="1" />
          <circle cx="114" cy="61" r="6" fill="#24305e" stroke={INK} strokeWidth="1.3" />
          <circle cx="114" cy="61" r="2" fill="#9fb3cc" />
          <circle cx="144" cy="61" r="6" fill="#24305e" stroke={INK} strokeWidth="1.3" />
          <circle cx="144" cy="61" r="2" fill="#9fb3cc" />
          <Plant x={7} y={80} s={0.9} />
        </>
      )
    case 'home':
      return (
        <>
          <rect width="160" height="90" fill="#ffeedd" />
          <rect x="0" y="52" width="160" height="12" fill="#f8ddc2" />
          <Floor y={64} fill="#c98d55" />
          <Tiles y={64} tint="#8a5a32" />
          {/* window, framed pictures, a clock, the sofa and a lamp */}
          <rect x="10" y="12" width="38" height="28" rx="2" fill="#9fe0f7" stroke={INK} strokeWidth="1.7" />
          <path d="M29 12v28M10 26h38" stroke={INK} strokeWidth="1.2" />
          <path d="M8 10h42" stroke="#e8653f" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="60" y="14" width="13" height="11" fill="#ffd9e2" stroke={INK} strokeWidth="1.3" />
          <rect x="77" y="18" width="11" height="9" fill="#d9f0ff" stroke={INK} strokeWidth="1.3" />
          <circle cx="100" cy="20" r="6.5" fill="#fffaf0" stroke={INK} strokeWidth="1.4" />
          <path d="M100 20v-4M100 20l3 2" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
          <rect x="54" y="44" width="54" height="20" rx="4" fill="#5ec0d8" stroke={INK} strokeWidth="1.7" />
          <rect x="60" y="38" width="42" height="8" rx="3" fill="#8ad6e8" stroke={INK} strokeWidth="1.3" />
          <rect x="64" y="40" width="12" height="6" rx="2" fill="#ffd23f" stroke={INK} strokeWidth="1.1" />
          <rect x="118" y="30" width="26" height="34" rx="2" fill="#b4793a" stroke={INK} strokeWidth="1.6" />
          <path d="M118 42h26M118 53h26" stroke={INK} strokeWidth="1.1" opacity="0.6" />
          <circle cx="140" cy="36" r="1.6" fill={INK} />
          <path d="M150 64V44" stroke={INK} strokeWidth="1.6" />
          <path d="M144 44h12l-3-9h-6z" fill="#f2b53f" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
        </>
      )
    case 'shop':
      return (
        <>
          <rect width="160" height="90" fill="#fff2e0" />
          <Floor y={64} fill="#e4ccab" />
          <Tiles y={64} tint="#b08b5c" />
          {/* striped awning over the shopfront */}
          <path d="M2 8h156v9H2z" fill="#e8653f" stroke={INK} strokeWidth="1.5" />
          <path d="M2 17h156l-5 8H7z" fill="#ffd23f" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M18 17l-4 8M38 17l-4 8M58 17l-4 8M78 17l-4 8M98 17l-4 8M118 17l-4 8M138 17l-4 8" stroke="#e8653f" strokeWidth="2.6" />
          {/* shelves with stock, a fridge, and a till */}
          <rect x="6" y="30" width="50" height="34" rx="2" fill="#f6e3c8" stroke={INK} strokeWidth="1.5" />
          <path d="M6 42h50M6 53h50" stroke={INK} strokeWidth="1.1" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={`a${i}`} x={9 + i * 9} y={33} width="6" height="8" fill={['#e8653f', '#4f8ae0', '#3fae8f', '#f2b53f', '#a56ae0'][i]} stroke={INK} strokeWidth="0.9" />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={`b${i}`} x={9 + i * 9} y={44} width="6" height="8" fill={['#e86a9a', '#f2b53f', '#4f8ae0', '#e8653f', '#3fae8f'][i]} stroke={INK} strokeWidth="0.9" />
          ))}
          <rect x="64" y="28" width="26" height="36" rx="2" fill="#bfe6f5" stroke={INK} strokeWidth="1.5" />
          <path d="M77 28v36" stroke={INK} strokeWidth="1.1" />
          <rect x="100" y="46" width="52" height="18" rx="2" fill="#c98d55" stroke={INK} strokeWidth="1.6" />
          <rect x="112" y="36" width="18" height="10" rx="1.5" fill="#fffaf0" stroke={INK} strokeWidth="1.3" />
          <path d="M115 40h12" stroke={INK} strokeWidth="0.9" opacity="0.6" />
          <rect x="136" y="40" width="12" height="6" rx="1.5" fill="#6cc95a" stroke={INK} strokeWidth="1.1" />
        </>
      )
    case 'library':
      return (
        <>
          <rect width="160" height="90" fill="#fdf3e2" />
          <Floor y={64} fill="#c79f72" />
          <Tiles y={64} tint="#8a6336" />
          {/* two runs of shelving, full of spines */}
          <rect x="4" y="10" width="48" height="54" fill="#a2713f" stroke={INK} strokeWidth="1.7" />
          <path d="M4 24h48M4 38h48M4 52h48" stroke={INK} strokeWidth="1.3" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={`${row}-${i}`}
                x={6.5 + i * 6.4}
                y={13 + row * 14}
                width="4.6"
                height="10"
                fill={['#e8653f', '#4f8ae0', '#3fae8f', '#f2b53f', '#a56ae0', '#e86a9a', '#5ec0d8'][(i + row * 3) % 7]}
                stroke={INK}
                strokeWidth="0.8"
              />
            )),
          )}
          <rect x="112" y="14" width="44" height="34" fill="#a2713f" stroke={INK} strokeWidth="1.7" />
          <path d="M112 30h44" stroke={INK} strokeWidth="1.3" />
          {[0, 1].map((row) =>
            [0, 1, 2, 3, 4, 5].map((i) => (
              <rect
                key={`r${row}-${i}`}
                x={114.5 + i * 6.8}
                y={17 + row * 16}
                width="4.8"
                height="11"
                fill={['#f2b53f', '#3fae8f', '#e86a9a', '#4f8ae0', '#e8653f', '#a56ae0'][(i + row) % 6]}
                stroke={INK}
                strokeWidth="0.8"
              />
            )),
          )}
          {/* reading table with an open book on it */}
          <rect x="60" y="50" width="44" height="4.5" rx="1.5" fill="#e0a85c" stroke={INK} strokeWidth="1.3" />
          <rect x="65" y="54" width="3.5" height="14" fill="#a8762f" stroke={INK} strokeWidth="1" />
          <rect x="96" y="54" width="3.5" height="14" fill="#a8762f" stroke={INK} strokeWidth="1" />
          <path d="M74 50l8-3 8 3-8 2z" fill="#fffaf0" stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
          <Plant x={153} y={80} s={0.9} />
        </>
      )
    case 'field':
      return (
        <>
          <Sky a="#8fd4f5" b="#e2f5fd" id="field" />
          <Floor y={56} fill="#78c85c" />
          <path d="M0 56q40-8 80 0t80 0v34H0z" fill="#62b74a" stroke="none" />
          <path d="M0 74h160" stroke="#fffaf0" strokeWidth="1.4" opacity="0.7" />
          <circle cx="20" cy="15" r="9" fill="#ffd23f" stroke={INK} strokeWidth="1.4" />
          <g fill="#ffffff" stroke={INK} strokeWidth="1.2">
            <path d="M44 15a7 7 0 0 1 13-3 6 6 0 0 1 9 6H44z" />
            <path d="M120 12a6 6 0 0 1 11-2 5 5 0 0 1 8 5h-19z" />
          </g>
          {/* goal, flag and a ball left out */}
          <path d="M92 56V32h34v24" fill="none" stroke="#ffffff" strokeWidth="2.4" />
          <path d="M96 34v22M104 34v22M112 34v22M120 34v22M92 42h34M92 49h34" stroke="#ffffff" strokeWidth="0.9" opacity="0.85" />
          <path d="M150 56V34" stroke={INK} strokeWidth="1.6" />
          <path d="M150 34h12l-4 5 4 5h-12z" fill="#e8653f" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="40" cy="70" r="5" fill="#fffaf0" stroke={INK} strokeWidth="1.3" />
          <path d="M40 65l3 4-3 3-3-3z" fill={INK} />
        </>
      )
    case 'phone':
      return (
        <>
          <rect width="160" height="90" fill="#1d2a52" />
          <path d="M0 0h160v90H0z" fill="url(#cce-phone-glow)" />
          <defs>
            <radialGradient id="cce-phone-glow" cx="0.5" cy="0.45" r="0.6">
              <stop offset="0" stopColor="#4f6bb8" stopOpacity="0.55" />
              <stop offset="1" stopColor="#1d2a52" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="50" y="4" width="60" height="82" rx="9" fill="#12193a" stroke="#6b7fc0" strokeWidth="2.2" />
          <rect x="54" y="13" width="52" height="65" rx="3" fill="#e9eefb" />
          <rect x="70" y="7" width="20" height="3" rx="1.5" fill="#6b7fc0" />
          {/* a thread of messages, the last one unanswered */}
          <rect x="58" y="18" width="34" height="10" rx="4" fill="#4f8ae0" />
          <rect x="58" y="31" width="26" height="9" rx="4" fill="#4f8ae0" />
          <rect x="74" y="43" width="28" height="9" rx="4" fill="#3fae8f" />
          <rect x="58" y="55" width="30" height="9" rx="4" fill="#4f8ae0" />
          <circle cx="62" cy="71" r="2" fill="#9aa8cc" />
          <circle cx="68" cy="71" r="2" fill="#9aa8cc" />
          <circle cx="74" cy="71" r="2" fill="#9aa8cc" />
          <circle cx="118" cy="24" r="3.4" fill="#e8653f" />
          <circle cx="132" cy="62" r="2.4" fill="#f2b53f" />
        </>
      )
    case 'night':
      return (
        <>
          <Sky a="#24306a" b="#5a4a86" id="night" />
          <Floor y={66} fill="#2a2150" line="#8a7ec0" />
          {[10, 28, 46, 70, 94, 118, 142, 154].map((x, i) => (
            <circle key={x} cx={x} cy={8 + (i % 4) * 8} r={i % 3 === 0 ? 1.7 : 1.1} fill="#fff6d8" opacity={0.9} />
          ))}
          <circle cx="132" cy="16" r="9" fill="#ffeeb0" stroke="#e0c878" strokeWidth="1.3" />
          <circle cx="128" cy="13" r="2" fill="#efdca0" />
          {/* blocks of flats, a few windows still on */}
          <rect x="8" y="30" width="30" height="36" fill="#38306e" stroke="#8a7ec0" strokeWidth="1.3" />
          <rect x="46" y="38" width="24" height="28" fill="#312a62" stroke="#8a7ec0" strokeWidth="1.3" />
          <rect x="96" y="34" width="28" height="32" fill="#38306e" stroke="#8a7ec0" strokeWidth="1.3" />
          {[
            [13, 35], [25, 35], [19, 45], [31, 50], [51, 43], [63, 52], [101, 39], [113, 48], [107, 57],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" fill="#ffd87a" />
          ))}
          <path d="M78 66V46" stroke="#8a7ec0" strokeWidth="1.6" />
          <circle cx="78" cy="44" r="4" fill="#ffd87a" stroke="#e0c878" strokeWidth="1.1" />
          <ellipse cx="78" cy="72" rx="18" ry="5" fill="#ffd87a" opacity="0.14" />
        </>
      )
    default:
      return <rect width="160" height="90" fill="#fdf3e2" />
  }
}

export const Backdrop = memo(function Backdrop({ scene }: { scene: CceScene }) {
  return (
    <svg className="cce-bg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <Scene scene={scene} />
    </svg>
  )
})
