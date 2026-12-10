import type { CSSProperties, ReactNode } from 'react'
import { BODY, FACE_HAPPY, HAT, PAL, Px, STAR } from '../worksheets/ChefScene'

/**
 * The chef on the invitation page, drawn from the same pixel sprites as the
 * worksheet kitchen.
 *
 *   waiting: smiling, a pot in one hand and a spatula held up in the other.
 *   unlock:  pokes a treasure chest open with a carrot, a golden key floats up
 *            into his hand, "Welcome to Project Hypeman", then he turns, walks to
 *            a door and opens it with the key (about 7 seconds, see UNLOCK_MS).
 *
 * Every step is a stepped CSS animation with its own delay (the ic-* keyframes in
 * index.css); with reduced motion the scene jumps straight to the open door.
 */
const C: Record<string, string> = { ...PAL, O: '#b07a12', y: '#fff3b0', b: '#6b4220' }

/** How long the unlock scene runs, so the page knows when to offer Proceed. */
export const UNLOCK_MS = 7000

const POT_SMALL = ['KKKKKKKKK', 'KgggggggK', 'KKKKKKKKK', '.KGGGGGK.', '.KGgGGGK.', '.KGgGGGK.', '..KKKKK..']
const KEY = ['.OOO......', 'OYYYOOOOOO', 'OY.YYYYYYO', 'OYYYOOYOYO', '.OOO..O.O.']
const CARROT = ['NN.FFFF...', '.NFFFFFFFF', 'NN.FFFF...']
const FACE_SIDE = ['...KSSSSSSSK....', '...KSSSSSKSK....', '...KSSSSSSSSK...', '...KSSSSKKSK....', '....KSSSSSK.....']
const BODY_SIDE = ['....KWWWWWK.....', '...KWWWWWWWK....', '...KWWWWWWWK....', '...KAAAAAAAK....', '...KAAAAAAAK....', '...KAAAAAAAK....', '....KKKKKKK.....']
const LEGS_STRIDE = ['....KPK.KPK.....', '...KPK...KPK....', '..KKKK...KKKK...']
const LEGS_STAND = ['.....KPPPK......', '.....KPPPK......', '....KKKKKKK.....']

/** Inline animation shorthands: appear, disappear, and moves, each at a given second. */
const show = (s: number) => `ic-show 0.01s step-end ${s}s both`
const hide = (s: number) => `ic-hide 0.01s step-end ${s}s forwards`
const anim = (...parts: string[]): CSSProperties => ({ animation: parts.join(', ') })

/** A sleeve and hand straight down at the chef's left side. */
function ArmDown({ x, y }: { x: number; y: number }) {
  return (
    <>
      <rect x={x} y={y + 6} width={3} height={6} style={{ fill: C.K }} />
      <rect x={x + 1} y={y + 7} width={1} height={4} style={{ fill: C.W }} />
      <rect x={x} y={y + 12} width={3} height={2} style={{ fill: C.S }} />
    </>
  )
}

/** A sleeve reaching forward from the right shoulder, the fist at x + 20. */
function ArmForward({ x, y }: { x: number; y: number }) {
  return (
    <>
      <rect x={x + 12} y={y + 5} width={7} height={3} style={{ fill: C.K }} />
      <rect x={x + 13} y={y + 6} width={5} height={1} style={{ fill: C.W }} />
      <rect x={x + 18} y={y + 5} width={3} height={3} style={{ fill: C.S }} />
    </>
  )
}

function Stars({ at, delay }: { at: [number, number][]; delay?: number }) {
  return (
    <>
      {at.map(([x, y], i) => (
        <g key={i} style={delay != null ? anim(show(delay)) : undefined}>
          <g className="chef-star" style={{ animationDelay: `${i * 0.25}s` }}>
            <Px map={STAR} x={x} y={y} />
          </g>
        </g>
      ))}
    </>
  )
}

/** The chef waiting for a code: pot down by his side, spatula up, a happy face. */
function Waiting() {
  const x = 22
  const y = 16
  return (
    <svg className="chef-scene ic-scene" viewBox="0 0 64 38" shapeRendering="crispEdges" role="img" aria-label="The chef, smiling, holding a pot and a spatula, waiting for your code">
      <rect x={0} y={33} width={64} height={5} style={{ fill: C.w }} />
      <rect x={0} y={33} width={64} height={1} style={{ fill: C.K }} />
      {/* steam off the pot */}
      {[x - 7, x - 4].map((sx, i) => (
        <rect key={sx} className="chef-steam" x={sx} y={y + 6} width={2} height={2} style={{ fill: C.L, animationDelay: `${i * 0.7}s` }} />
      ))}
      <g className="ic-bob">
        <Px map={POT_SMALL} x={x - 9} y={y + 11} pal={C} />
        {/* spatula held high */}
        <rect x={x + 11} y={y - 13} width={5} height={7} style={{ fill: C.K }} />
        <rect x={x + 12} y={y - 12} width={3} height={5} style={{ fill: C.g }} />
        <rect x={x + 13} y={y - 11} width={1} height={3} style={{ fill: C.G }} />
        <rect x={x + 12} y={y - 6} width={3} height={6} style={{ fill: C.K }} />
        <rect x={x + 13} y={y - 6} width={1} height={5} style={{ fill: C.B }} />
        <Px map={HAT} x={x} y={y - 6} />
        <Px map={FACE_HAPPY} x={x} y={y} />
        <Px map={BODY} x={x} y={y + 5} />
        <ArmDown x={x} y={y} />
        <rect x={x + 12} y={y + 1} width={3} height={7} style={{ fill: C.K }} />
        <rect x={x + 13} y={y + 2} width={1} height={5} style={{ fill: C.W }} />
        <rect x={x + 12} y={y - 1} width={3} height={2} style={{ fill: C.S }} />
      </g>
      <Stars at={[[4, 6], [56, 4], [58, 20]]} />
    </svg>
  )
}

/** The treasure chest, lid shut or thrown back. */
function Chest({ x, y }: { x: number; y: number }) {
  return (
    <>
      {/* the lid, shut */}
      <g style={anim(hide(1.5))}>
        <rect x={x} y={y} width={16} height={5} style={{ fill: C.K }} />
        <rect x={x + 1} y={y + 1} width={14} height={3} style={{ fill: C.B }} />
        <rect x={x + 3} y={y + 1} width={1} height={3} style={{ fill: C.Y }} />
        <rect x={x + 12} y={y + 1} width={1} height={3} style={{ fill: C.Y }} />
      </g>
      {/* the lid, open: standing up behind, gold showing inside, a glow */}
      <g style={anim(show(1.5))}>
        <rect x={x} y={y - 4} width={16} height={4} style={{ fill: C.K }} />
        <rect x={x + 1} y={y - 3} width={14} height={2} style={{ fill: C.b }} />
        <rect x={x} y={y + 4} width={16} height={1} style={{ fill: C.K }} />
        <rect x={x + 1} y={y + 3} width={14} height={1} style={{ fill: C.Y }} />
        <rect x={x + 3} y={y + 2} width={3} height={1} style={{ fill: C.Y }} />
        <rect x={x + 9} y={y + 2} width={4} height={1} style={{ fill: C.y }} />
        {[[x + 2, y - 9], [x + 7, y - 12], [x + 12, y - 9]].map(([gx, gy], i) => (
          <rect key={i} className="chef-star" x={gx} y={gy} width={2} height={2} style={{ fill: C.Y, animationDelay: `${i * 0.2}s` }} />
        ))}
      </g>
      {/* the box */}
      <rect x={x} y={y + 5} width={16} height={6} style={{ fill: C.K }} />
      <rect x={x + 1} y={y + 6} width={14} height={4} style={{ fill: C.B }} />
      <rect x={x + 3} y={y + 6} width={1} height={4} style={{ fill: C.Y }} />
      <rect x={x + 12} y={y + 6} width={1} height={4} style={{ fill: C.Y }} />
      <rect x={x + 7} y={y + 5} width={2} height={3} style={{ fill: C.Y }} />
    </>
  )
}

function Door({ x, y }: { x: number; y: number }) {
  return (
    <>
      {/* shut: wood, panels, a gold knob and keyhole */}
      <g style={anim(hide(6.3))}>
        <rect x={x} y={y} width={14} height={28} style={{ fill: C.K }} />
        <rect x={x + 1} y={y + 1} width={12} height={27} style={{ fill: C.B }} />
        <rect x={x + 3} y={y + 3} width={8} height={9} style={{ fill: C.b }} />
        <rect x={x + 3} y={y + 15} width={8} height={9} style={{ fill: C.b }} />
        <rect x={x + 2} y={y + 13} width={2} height={2} style={{ fill: C.Y }} />
      </g>
      {/* open: light pouring out, the door swung back against the frame */}
      <g style={anim(show(6.3))}>
        <rect x={x} y={y} width={14} height={28} style={{ fill: C.K }} />
        <rect x={x + 1} y={y + 1} width={12} height={27} style={{ fill: C.y }} />
        <rect x={x + 4} y={y + 4} width={8} height={24} style={{ fill: C.Y }} />
        <rect x={x + 1} y={y + 1} width={3} height={27} style={{ fill: C.B }} />
        <rect x={x - 10} y={y + 28} width={14} height={1} style={{ fill: C.Y }} />
      </g>
    </>
  )
}

/** The chef from the side, walking right with the key held out. */
function SideChef({ x, y }: { x: number; y: number }) {
  return (
    <>
      <Px map={HAT} x={x} y={y - 6} />
      <Px map={FACE_SIDE} x={x} y={y} />
      <Px map={BODY_SIDE} x={x} y={y + 5} />
      <g style={anim('ic-step-a 0.3s step-end 4.4s 6 both')}>
        <Px map={LEGS_STRIDE} x={x} y={y + 12} />
      </g>
      <g style={anim('ic-step-b 0.3s step-end 4.4s 6 both')}>
        <Px map={LEGS_STAND} x={x} y={y + 12} />
      </g>
      <rect x={x + 9} y={y + 7} width={5} height={3} style={{ fill: C.K }} />
      <rect x={x + 10} y={y + 8} width={3} height={1} style={{ fill: C.W }} />
      <rect x={x + 13} y={y + 7} width={3} height={3} style={{ fill: C.S }} />
      <Px map={KEY} x={x + 15} y={y + 6} pal={C} />
    </>
  )
}

function Unlock() {
  const x = 14
  const y = 37
  return (
    <svg className="chef-scene ic-scene" viewBox="0 0 120 60" shapeRendering="crispEdges" role="img" aria-label="The chef opens a treasure chest with a carrot, takes out a golden key and opens a door with it">
      <rect x={0} y={53} width={120} height={7} style={{ fill: C.w }} />
      <rect x={0} y={53} width={120} height={1} style={{ fill: C.K }} />

      <Door x={100} y={25} />
      <Chest x={42} y={42} />

      {/* the golden key floats up out of the chest */}
      <g style={anim(show(2), 'ic-rise 1s steps(8, end) 2s both', hide(3.2))}>
        <Px map={KEY} x={45} y={44} pal={C} />
      </g>

      {/* the chef facing us: carrot out to poke the chest, then the key in hand */}
      <g style={anim(hide(4.4))}>
        <Px map={HAT} x={x} y={y - 6} />
        <Px map={FACE_HAPPY} x={x} y={y} />
        <Px map={BODY} x={x} y={y + 5} />
        <ArmDown x={x} y={y} />
        <ArmForward x={x} y={y} />
        <g style={anim('ic-poke 0.4s step-end 0.2s 3', hide(3.2))}>
          <Px map={CARROT} x={x + 21} y={y + 5} pal={C} />
        </g>
        <g style={anim(show(3.2))}>
          <Px map={KEY} x={x + 21} y={y + 4} pal={C} />
        </g>
      </g>

      {/* then he turns and walks to the door */}
      <g style={anim(show(4.4), 'ic-walk 1.8s steps(12, end) 4.4s both')}>
        <SideChef x={x} y={y} />
      </g>

      <Stars at={[[92, 18], [114, 20], [96, 44]]} delay={6.4} />
    </svg>
  )
}

export function InviteChef({ scene, children }: { scene: 'waiting' | 'unlock'; children?: ReactNode }) {
  return (
    <div className="ic-wrap">
      {scene === 'waiting' ? <Waiting /> : <Unlock />}
      {children}
    </div>
  )
}
