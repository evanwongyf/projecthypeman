import { useState, type CSSProperties, type ReactNode } from 'react'
import './p4.css'
import { Act, Btn, Feedback, rand, useCheck } from './kit'
import { AskAbout, Frac, type AskQ } from './b1b'
import { KeyPad, opts } from './p3'
import { INK, NLine, PVChart, PVDiscs, digitAt, fix, gcd, placeOf, placesFor, sp, valueAt, type F } from './p4'
import { sfx } from './sfx'
import { SvgMath } from './math-text'
import { decMulWork } from './act-work'
import { ActMore } from './act-more'
import { taskPages } from './teach-scaffold'
import { columnWork, decDivWork } from './act-work'

/**
 * Activities for Primary 4, part two: angles with a protractor and naming
 * angles (4A Ch 7), rectangles and squares (4A Ch 8), decimals to
 * thousandths (4B Ch 9) and the four operations on them (4B Ch 10), pie
 * charts (4B Ch 11), composite figures (4B Ch 12), solids and their nets,
 * folded in 3D (4B Ch 13), and line symmetry (4B Ch 14).
 */

const rad = (d: number) => (d * Math.PI) / 180
const pt = (deg: number, r: number): [number, number] => [Math.cos(rad(deg)) * r, -Math.sin(rad(deg)) * r]

// ===========================================================================
// Angles (4A Chapter 7)
// ===========================================================================

/** An angle with lettered points: arms from vertex B towards A and C, an arc, a small letter inside. */
export function NamedAngle({ deg, rot = 0, letters = ['A', 'B', 'C'], mark, size = 12, showDeg }: { deg: number; rot?: number; letters?: [string, string, string]; mark?: string; size?: number; showDeg?: boolean }) {
  const [ax, ay] = pt(rot, 120)
  const [cx, cy] = pt(rot + deg, 120)
  const [l1x, l1y] = pt(rot, 140)
  const [l2x, l2y] = pt(rot + deg, 140)
  const [m1x, m1y] = pt(rot, 30)
  const [m2x, m2y] = pt(rot + deg, 30)
  // The label sits far enough out along the bisector that it clears both arms.
  const label = showDeg ? `${deg}°` : (mark ?? '')
  const half = Math.hypot(5.4 * label.length, 9)
  const lr = Math.min(118, Math.max(48, (half + 6) / Math.sin((Math.min(deg, 180) * Math.PI) / 360)))
  const [tx, ty] = pt(rot + deg / 2, lr)
  const [vx, vy] = pt(rot + deg / 2 + 180, 20)
  return (
    <svg className="lx-angle p4-angle" viewBox="-160 -160 320 320" style={{ width: `${size}em`, height: `${size}em` }}>
      {deg === 90 ? (
        <path d={`M${pt(rot, 20).join(' ')} L${pt(rot, 20)[0] + pt(rot + 90, 20)[0]} ${pt(rot, 20)[1] + pt(rot + 90, 20)[1]} L${pt(rot + 90, 20).join(' ')}`} fill="none" stroke="#3f81e8" strokeWidth="3" />
      ) : (
        <path d={`M${m1x} ${m1y} A30 30 0 0 0 ${m2x} ${m2y}`} fill="#3f81e833" stroke="#3f81e8" strokeWidth="3" />
      )}
      <line x1="0" y1="0" x2={ax} y2={ay} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="0" x2={cx} y2={cy} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle r="5" fill={INK} />
      <g fontSize="22" fontWeight="800" fill={INK} textAnchor="middle" dominantBaseline="middle" fontFamily="var(--lx-clean)">
        <text x={l1x} y={l1y}>
          {letters[0]}
        </text>
        <text x={l2x} y={l2y}>
          {letters[2]}
        </text>
        <text x={vx} y={vy}>
          {letters[1]}
        </text>
        {(mark || showDeg) && (
          <text x={tx} y={ty} fill="#2a63c9" fontSize="18" stroke="#fff" strokeWidth="5" paintOrder="stroke" strokeLinejoin="round">
            {label}
          </text>
        )}
      </g>
    </svg>
  )
}

/** A polygon with lettered corners and one corner's angle marked (naming angles in shapes, 4A p. 121). */
export function LetteredShape({ pts, letters, markAt, mark, size = 14 }: { pts: [number, number][]; letters: string[]; markAt: number; mark: string; size?: number }) {
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length
  const P = pts[markAt]
  const prev = pts[(markAt - 1 + pts.length) % pts.length]
  const next = pts[(markAt + 1) % pts.length]
  const unit = (q: [number, number]) => {
    const dx = q[0] - P[0]
    const dy = q[1] - P[1]
    const l = Math.hypot(dx, dy)
    return [dx / l, dy / l]
  }
  const [u1x, u1y] = unit(prev)
  const [u2x, u2y] = unit(next)
  const bx = u1x + u2x
  const by = u1y + u2y
  const bl = Math.hypot(bx, by) || 1
  return (
    <svg className="lx-angle p4-angle" viewBox="-20 -20 280 220" style={{ width: `${size}em` }}>
      <polygon points={pts.map((p) => p.join(',')).join(' ')} fill="#fff6d6" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d={`M${P[0] + u1x * 28} ${P[1] + u1y * 28} Q${P[0] + (bx / bl) * 36} ${P[1] + (by / bl) * 36} ${P[0] + u2x * 28} ${P[1] + u2y * 28}`} fill="none" stroke="#3f81e8" strokeWidth="3" />
      <g fontSize="20" fontWeight="800" fill={INK} textAnchor="middle" dominantBaseline="middle" fontFamily="var(--lx-clean)">
        {pts.map((p, i) => {
          const dx = p[0] - cx
          const dy = p[1] - cy
          const l = Math.hypot(dx, dy) || 1
          return (
            <text key={i} x={p[0] + (dx / l) * 18} y={p[1] + (dy / l) * 18}>
              {letters[i]}
            </text>
          )
        })}
        <text x={P[0] + (bx / bl) * 52} y={P[1] + (by / bl) * 52} fill="#2a63c9" fontSize="18">
          {mark}
        </text>
      </g>
    </svg>
  )
}

/** Name the angle: the vertex letter always goes in the middle (4A pp. 120–122). */
export function NameAngle({ items, intro }: { items: { deg: number; rot?: number; letters: [string, string, string]; mark: string }[]; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="naming angles"
      scene="paper"
      intro={intro ?? 'The vertex is where the two lines meet. Its letter goes in the middle.'}
      qs={items.map(({ letters: [a, b, c], mark }) => ({
        ask: `What is another name for ∠${mark}?`,
        options: opts(`∠${a}${b}${c}`, `∠${b}${a}${c}`, `∠${a}${c}${b}`),
        answer: `∠${a}${b}${c}`,
      }))}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <NamedAngle deg={it.deg} rot={it.rot} letters={it.letters} mark={it.mark} />
      }}
    />
  )
}

/** A protractor: outer scale 0° on the left, inner scale 0° on the right. Rotated to lie along a base arm. */
export function ProtractorSvg({ rot = 0, opacity = 0.9 }: { rot?: number; opacity?: number }) {
  const R = 150
  return (
    <g transform={`rotate(${-rot})`} opacity={opacity} pointerEvents="none">
      <path d={`M${-R} 0 A${R} ${R} 0 0 1 ${R} 0 Z`} fill="#cfe7ff" fillOpacity="0.55" stroke="#2a63c9" strokeWidth="2" />
      <path d={`M-60 0 A60 60 0 0 1 60 0`} fill="none" stroke="#2a63c9" strokeWidth="1.2" />
      {[...Array(181).keys()].map((v) => {
        const len = v % 10 === 0 ? 18 : v % 5 === 0 ? 11 : 6
        const [x1, y1] = pt(v, R)
        const [x2, y2] = pt(v, R - len)
        return <line key={v} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2a63c9" strokeWidth={v % 10 === 0 ? 1.6 : 0.8} />
      })}
      {[...Array(19).keys()].map((k) => {
        const v = k * 10
        const [ox, oy] = pt(180 - v, R - 28)
        const [ix, iy] = pt(v, R - 48)
        return (
          <g key={v} fontFamily="var(--lx-clean)" fontWeight="700" textAnchor="middle" dominantBaseline="middle">
            <text x={ox} y={oy} fontSize="11" fill="#1c3f8f" transform={`rotate(${90 - (180 - v)} ${ox} ${oy})`}>
              {v}
            </text>
            <text x={ix} y={iy} fontSize="10" fill="#c2410c" transform={`rotate(${90 - v} ${ix} ${iy})`}>
              {v}
            </text>
          </g>
        )
      })}
      <line x1={-R} y1="0" x2={R} y2="0" stroke="#2a63c9" strokeWidth="2" />
      <circle r="4" fill="none" stroke="#2a63c9" strokeWidth="2" />
      <line x1="0" y1="-10" x2="0" y2="4" stroke="#2a63c9" strokeWidth="2" />
    </g>
  )
}

/** An angle with a protractor laid on it. `fromLeft` puts the base arm to the left, read on the outer scale. */
export function AngleOnProtractor({ deg, rot = 0, fromLeft, letters, protractor = true, size = 22, armColour = INK }: { deg: number; rot?: number; fromLeft?: boolean; letters?: [string, string, string]; protractor?: boolean; size?: number; armColour?: string }) {
  const a1 = fromLeft ? rot + 180 : rot
  const a2 = fromLeft ? rot + 180 - deg : rot + deg
  const [x1, y1] = pt(a1, 178)
  const [x2, y2] = pt(a2, 178)
  const [l1x, l1y] = pt(a1, 192)
  const [l2x, l2y] = pt(a2, 192)
  return (
    <svg className="p4-protract" viewBox="-205 -205 410 290" style={{ width: `${size}em` }}>
      <line x1="0" y1="0" x2={x1} y2={y1} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="0" x2={x2} y2={y2} stroke={armColour} strokeWidth="4" strokeLinecap="round" />
      {protractor && <ProtractorSvg rot={rot} />}
      <circle r="4.5" fill={INK} />
      {letters && (
        <g fontSize="20" fontWeight="800" fill={INK} textAnchor="middle" dominantBaseline="middle" fontFamily="var(--lx-clean)">
          <text x={l1x} y={l1y}>
            {letters[0]}
          </text>
          <text x={l2x} y={l2y}>
            {letters[2]}
          </text>
          <text x={pt(a1 + (fromLeft ? 20 : -20), 22)[0]} y={pt(a1 + (fromLeft ? 20 : -20), 22)[1] + 8}>
            {letters[1]}
          </text>
        </g>
      )}
    </svg>
  )
}

/** Measure each angle with the protractor: start from 0° on the base arm's side (4A pp. 123–127). */
export function MeasureAngle({ items, intro }: { items: { deg: number; rot?: number; fromLeft?: boolean; letters?: [string, string, string]; scaleQ?: boolean }[]; intro?: ReactNode }) {
  const qs: AskQ[] = items.flatMap((it) => {
    const name = it.letters ? `∠${it.letters.join('')}` : 'the angle'
    const q: AskQ = { ask: `What is the size of ${name}?`, options: opts(`${it.deg}°`, `${180 - it.deg}°`, `${it.deg + 10}°`, `${Math.max(5, it.deg - 5)}°`), answer: `${it.deg}°` }
    const which = it.fromLeft ? 'the outer scale' : 'the inner scale'
    return it.scaleQ && it.rot === 0 ? [{ ask: `The base arm points ${it.fromLeft ? 'left' : 'right'}. Which scale starts at 0° on that arm?`, options: ['the inner scale', 'the outer scale'], answer: which }, q] : [q]
  })
  const map = items.flatMap((it, i) => (it.scaleQ && it.rot === 0 ? [i, i] : [i]))
  return (
    <AskAbout
      tag="measure angles"
      scene="paper"
      intro={intro ?? 'Centre on the vertex. Base line on one arm. Count up from 0° on that arm.'}
      qs={qs}
      visual={(qi) => {
        const it = items[map[Math.min(qi, map.length - 1)]]
        return <AngleOnProtractor deg={it.deg} rot={it.rot} fromLeft={it.fromLeft} letters={it.letters} />
      }}
    />
  )
}

/** Draw an angle: turn the arm until it is on the right mark, then check (4A pp. 128–129). */
export function DrawAngle({ targets }: { targets: { deg: number; letters?: [string, string, string]; fromLeft?: boolean }[] }) {
  const [i, setI] = useState(0)
  const [deg, setDeg] = useState(20)
  const chk = useCheck()
  const t = targets[i]
  const name = t.letters ? `∠${t.letters.join('')}` : 'the angle'
  const move = (d: number) => (setDeg(Math.max(0, Math.min(180, deg + d))), chk.reset())
  return (
    <Act more={<ActMore at={i} pages={() => taskPages({ task: <>Draw {name} = {t.deg}°.</>, lines: [`Put the centre of the protractor on the vertex || the base line on the 0° line`, `The arm starts on the ${t.fromLeft ? 'left' : 'right'} || so read the ${t.fromLeft ? 'outer' : 'inner'} scale, the one that starts at 0 on that side`, `Count up from 0 to ${t.deg} || ${t.deg < 90 ? 'smaller than a right angle: acute' : t.deg === 90 ? 'a right angle' : 'bigger than a right angle: obtuse'}`, `Mark ${t.deg}° and draw the arm through it || from the vertex`], answer: `${t.deg}°`, check: [`${t.deg < 90 ? 'Narrower' : 'Wider'} than a square corner? ${t.deg < 90 ? 'yes' : t.deg === 90 ? 'exactly one' : 'yes'} || a quick check that we read the right scale`] })} />}
      tag="draw angles"
      scene="paper"
      prompt={
        <>
          Draw <b>{name} = {t.deg}°</b>. The protractor is on the base line. Turn the {t.fromLeft ? 'left-hand' : 'right-hand'} arm to the right mark{t.fromLeft ? ' (read the outer scale)' : ' (read the inner scale)'}.
        </>
      }
      status={<Feedback state={chk.v} right={`Yes! ${name} = ${t.deg}°. It is ${t.deg < 90 ? 'an acute' : t.deg === 90 ? 'a right' : 'an obtuse'} angle.`} wrong={`Not yet: that arm is at ${deg}°. Count from 0° on the base arm.`} />}
      tools={
        <>
          <Btn onClick={() => move(-10)}>−10°</Btn>
          <Btn onClick={() => move(-1)}>−1°</Btn>
          <Btn onClick={() => move(1)}>+1°</Btn>
          <Btn onClick={() => move(10)}>+10°</Btn>
          <Btn tone="go" onClick={() => chk.check(deg === t.deg)}>
            check
          </Btn>
          {targets.length > 1 && chk.v === 'right' && i < targets.length - 1 && (
            <Btn tone="pink" onClick={() => (setI(i + 1), setDeg(20), chk.reset())}>
              next angle
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-pv4 is-stack">
        <AngleOnProtractor deg={deg} fromLeft={t.fromLeft} letters={t.letters} armColour="#e8423f" size={21} />
        <input className="p4-slider" type="range" min={0} max={180} value={deg} onChange={(e) => (setDeg(Number(e.target.value)), chk.reset())} onClick={(e) => e.stopPropagation()} />
      </div>
    </Act>
  )
}

/** Estimate, then measure: which reading is sensible? (acute < 90° < obtuse). */
export function AngleSense({ items }: { items: { deg: number; rot?: number; what: string }[] }) {
  return (
    <AskAbout
      tag="estimate angles"
      scene="paper"
      intro="Is it less than a right angle, or more? Then choose the measurement."
      qs={items.map((it) => ({ ask: `${it.what}: which is the size of the angle?`, options: opts(`${it.deg}°`, `${180 - it.deg}°`, `${it.deg < 90 ? it.deg + 90 : it.deg - 60}°`), answer: `${it.deg}°` }))}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <NamedAngle deg={it.deg} rot={it.rot ?? 0} letters={['', '', '']} size={11} />
      }}
    />
  )
}

// ===========================================================================
// Rectangles and squares (4A Chapter 8)
// ===========================================================================

/** A rectangle or square with its markings: equal sides, right angles, parallel arrows. */
export function Quad({ kind, letters = ['A', 'B', 'C', 'D'], marks = ['sides', 'angles'], size = 14, w = 220, h }: { kind: 'square' | 'rectangle'; letters?: [string, string, string, string]; marks?: ('sides' | 'angles' | 'parallel')[]; size?: number; w?: number; h?: number }) {
  const W = kind === 'square' ? 160 : w
  const H = kind === 'square' ? 160 : (h ?? 130)
  const P: [number, number][] = [
    [0, 0],
    [W, 0],
    [W, H],
    [0, H],
  ]
  const tick = (x1: number, y1: number, x2: number, y2: number, n: number) => {
    const mx = (x1 + x2) / 2
    const my = (y1 + y2) / 2
    const vert = x1 === x2
    return [...Array(n).keys()].map((k) => {
      const o = (k - (n - 1) / 2) * 7
      return vert ? <line key={k} x1={mx - 8} y1={my + o} x2={mx + 8} y2={my + o} stroke={INK} strokeWidth="2.4" /> : <line key={k} x1={mx + o} y1={my - 8} x2={mx + o} y2={my + 8} stroke={INK} strokeWidth="2.4" />
    })
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, n: number) => {
    const mx = (x1 + x2) / 2
    const my = (y1 + y2) / 2
    const vert = x1 === x2
    return [...Array(n).keys()].map((k) => {
      const o = (k - (n - 1) / 2) * 10 + 18
      return vert ? <path key={k} d={`M${mx - 7} ${my + o - 7}L${mx} ${my + o}L${mx + 7} ${my + o - 7}`} fill="none" stroke="#2e8a3c" strokeWidth="2.6" /> : <path key={k} d={`M${mx + o - 7} ${my - 7}L${mx + o} ${my}L${mx + o - 7} ${my + 7}`} fill="none" stroke="#2e8a3c" strokeWidth="2.6" />
    })
  }
  const two = kind === 'square' ? 1 : 2
  return (
    <svg className="lx-angle p4-angle" viewBox={`-34 -34 ${W + 68} ${H + 68}`} style={{ width: `${size}em` }}>
      <rect width={W} height={H} fill={kind === 'square' ? '#ffe9a8' : '#c9e7ff'} stroke={INK} strokeWidth="3.5" />
      {marks.includes('angles') &&
        P.map(([x, y], i) => {
          const sx = x === 0 ? 1 : -1
          const sy = y === 0 ? 1 : -1
          return <path key={i} d={`M${x + sx * 16} ${y}V${y + sy * 16}H${x}`} fill="none" stroke="#3f81e8" strokeWidth="2.4" />
        })}
      {marks.includes('sides') && (
        <>
          {tick(0, 0, W, 0, 1)}
          {tick(0, H, W, H, 1)}
          {tick(0, 0, 0, H, two)}
          {tick(W, 0, W, H, two)}
        </>
      )}
      {marks.includes('parallel') && (
        <>
          {arrow(0, 0, W, 0, 1)}
          {arrow(0, H, W, H, 1)}
          {arrow(0, 0, 0, H, 2)}
          {arrow(W, 0, W, H, 2)}
        </>
      )}
      <g fontSize="21" fontWeight="800" fill={INK} textAnchor="middle" dominantBaseline="middle" fontFamily="var(--lx-clean)">
        <text x={-16} y={-16}>
          {letters[0]}
        </text>
        <text x={W + 16} y={-16}>
          {letters[1]}
        </text>
        <text x={W + 16} y={H + 16}>
          {letters[2]}
        </text>
        <text x={-16} y={H + 16}>
          {letters[3]}
        </text>
      </g>
    </svg>
  )
}

/** A line from a corner splits its right angle: one part given, find the other (4A p. 137). */
export function CornerSplit({ kind, given, letters = ['A', 'B', 'C', 'D'], unknown = 'y', part = 'top', size = 15 }: { kind: 'square' | 'rectangle'; given: number; letters?: [string, string, string, string]; unknown?: string; part?: 'top' | 'side'; size?: number }) {
  const W = kind === 'square' ? 180 : 240
  const H = kind === 'square' ? 180 : 150
  // The line leaves A (top-left) at `top` degrees below AB.
  const top = part === 'top' ? given : 90 - given
  const t = Math.tan(rad(top))
  const end: [number, number] = t * W <= H ? [W, t * W] : [H / t, H]
  const arc = (a0: number, a1: number, r: number) => `M${Math.cos(rad(a0)) * r} ${Math.sin(rad(a0)) * r} A${r} ${r} 0 0 1 ${Math.cos(rad(a1)) * r} ${Math.sin(rad(a1)) * r}`
  const lab = (a: number, r: number) => [Math.cos(rad(a)) * r, Math.sin(rad(a)) * r]
  const [tx, ty] = lab(top / 2, 64)
  const [sx, sy] = lab(top + (90 - top) / 2, 64)
  return (
    <svg className="lx-angle p4-angle" viewBox={`-34 -34 ${W + 68} ${H + 68}`} style={{ width: `${size}em` }}>
      <rect width={W} height={H} fill={kind === 'square' ? '#ffe9a8' : '#c9e7ff'} stroke={INK} strokeWidth="3.5" />
      <line x1="0" y1="0" x2={end[0]} y2={end[1]} stroke={INK} strokeWidth="3.5" />
      <path d={arc(0, top, 40)} fill="none" stroke="#e8423f" strokeWidth="2.6" />
      <path d={arc(top, 90, 30)} fill="none" stroke="#3f81e8" strokeWidth="2.6" />
      {[
        [W, 0],
        [W, H],
        [0, H],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x + (x ? -14 : 14)} ${y}V${y + (y ? -14 : 14)}H${x}`} fill="none" stroke="#9aa3b5" strokeWidth="2" />
      ))}
      <g fontSize="18" fontWeight="800" textAnchor="middle" dominantBaseline="middle" fontFamily="var(--lx-clean)">
        <text x={tx} y={ty} fill="#c2261f">
          {part === 'top' ? `${given}°` : unknown}
        </text>
        <text x={sx} y={sy} fill="#2a63c9">
          {part === 'top' ? unknown : `${given}°`}
        </text>
        <g fill={INK} fontSize="21">
          <text x={-16} y={-16}>
            {letters[0]}
          </text>
          <text x={W + 16} y={-16}>
            {letters[1]}
          </text>
          <text x={W + 16} y={H + 16}>
            {letters[2]}
          </text>
          <text x={-16} y={H + 16}>
            {letters[3]}
          </text>
        </g>
      </g>
    </svg>
  )
}

/** Find the unknown angle: the corner of a square or rectangle is 90° (4A p. 137). */
export function UnknownAngle({ items }: { items: { kind: 'square' | 'rectangle'; given: number; unknown: string; part?: 'top' | 'side'; letters?: [string, string, string, string] }[] }) {
  return (
    <AskAbout
      tag="unknown angles"
      scene="paper"
      intro="Every corner of a square or a rectangle is a right angle: 90°."
      qs={items.map((it) => ({ ask: `${it.letters ? it.letters.join('') : 'ABCD'} is a ${it.kind}. Find ${it.unknown}.`, options: opts(`${90 - it.given}°`, `${180 - it.given}°`, `${it.given}°`, `${100 - it.given}°`), answer: `${90 - it.given}°` }))}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <CornerSplit kind={it.kind} given={it.given} unknown={it.unknown} part={it.part} letters={it.letters} />
      }}
    />
  )
}

type GP = [number, number]

/** Finish the square or rectangle on a grid: tap where the last corner goes (4A pp. 138–141). */
export function GridComplete({ given, names, answer, cols = 10, rows = 7, what }: { given: GP[]; names: string[]; answer: GP; cols?: number; rows?: number; what: string }) {
  const [pick, setPick] = useState<GP | null>(null)
  const chk = useCheck()
  const u = 38
  const done = chk.v === 'right'
  const all = [...given, answer]
  const tap = (p: GP) => {
    setPick(p)
    const ok = p[0] === answer[0] && p[1] === answer[1]
    chk.check(ok)
  }
  return (
    <Act
      tag="complete the figure"
      more={
        <ActMore
          at={0}
          pages={() => {
            const P = names.slice(0, given.length)
            // The missing corner is the one before it plus the side opposite: try each pair of corners.
            const tries = given.length >= 3 ? [[0, 1, 2], [2, 1, 0], [1, 0, 2], [0, 2, 1]] : []
            const hit = tries.find(([x, y, z]) => given[x][0] - given[y][0] + given[z][0] === answer[0] && given[x][1] - given[y][1] + given[z][1] === answer[1])
            const across = (p: GP, q: GP) => `${Math.abs(q[0] - p[0])} ${q[0] >= p[0] ? 'right' : 'left'}, ${Math.abs(q[1] - p[1])} ${q[1] >= p[1] ? 'down' : 'up'}`
            const lines = hit
              ? [`${P[hit[1]]} to ${P[hit[2]]}: ${across(given[hit[1]], given[hit[2]])} || count the units along one side`, `${P[hit[0]]} to ${names[names.length - 1]}: ${across(given[hit[0]], answer)} || the opposite side: same length, same direction`, `${names[names.length - 1]} is ${across(given[hit[0]], answer)} from ${P[hit[0]]} || mark it there`]
              : [`${names[names.length - 1]} is ${across(given[0], answer)} from ${P[0]} || count the units`]
            return taskPages({ task: <>Complete <b>{what}</b>. Find the grid point for <b>{names[names.length - 1]}</b>.</>, lines, check: ['Opposite sides are parallel and the same length || check both pairs'] })
          }}
        />
      }
      scene="paper"
      prompt={
        <>
          Complete <b>{what}</b>. Count the units from one corner to the next. Tap the grid point for <b>{names[names.length - 1]}</b>.
        </>
      }
      status={<Feedback state={chk.v} right={`Yes! ${names[names.length - 1]} completes ${what}.`} wrong="Not there. Opposite sides must be parallel and the same length." />}
    >
      <svg className="p4-grid" viewBox={`-24 -24 ${cols * u + 48} ${rows * u + 48}`} style={{ width: `${Math.min(36, cols * 2.6)}em` }}>
        {[...Array(cols + 1).keys()].map((i) => (
          <line key={`v${i}`} x1={i * u} y1="0" x2={i * u} y2={rows * u} stroke="#cfd6e6" strokeWidth="1" />
        ))}
        {[...Array(rows + 1).keys()].map((i) => (
          <line key={`h${i}`} x1="0" y1={i * u} x2={cols * u} y2={i * u} stroke="#cfd6e6" strokeWidth="1" />
        ))}
        {done && <polygon points={all.map(([x, y]) => `${x * u},${y * u}`).join(' ')} fill="#ffe9a8" stroke="none" />}
        <polyline points={(done ? [...all, all[0]] : given).map(([x, y]) => `${x * u},${y * u}`).join(' ')} fill="none" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
        {pick && !done && <circle cx={pick[0] * u} cy={pick[1] * u} r="7" fill="#e8423f" />}
        {[...Array((cols + 1) * (rows + 1)).keys()].map((k) => {
          const x = k % (cols + 1)
          const y = Math.floor(k / (cols + 1))
          return <circle key={k} cx={x * u} cy={y * u} r="11" fill="transparent" style={{ cursor: 'pointer' }} onClick={(e) => (e.stopPropagation(), tap([x, y]))} />
        })}
        <g fontSize="17" fontWeight="800" fill={INK} fontFamily="var(--lx-clean)">
          {(done ? all : given).map(([x, y], i) => (
            <text key={i} x={x * u + 6} y={y * u - 7}>
              {names[i]}
            </text>
          ))}
        </g>
        {(done ? all : given).map(([x, y], i) => (
          <circle key={`p${i}`} cx={x * u} cy={y * u} r="5" fill={INK} pointerEvents="none" />
        ))}
      </svg>
    </Act>
  )
}

// ===========================================================================
// Decimals (4B Chapter 9)
// ===========================================================================

/** A 10 × 10 grid with some hundredths shaded, or 10 strips for tenths. */
export function HundredGrid({ shaded, tenths, colour = '#ff9a2e', size = 9 }: { shaded: number; tenths?: boolean; colour?: string; size?: number }) {
  const u = 20
  return (
    <svg className="p4-hgrid" viewBox={`-2 -2 ${10 * u + 4} ${10 * u + 4}`} style={{ width: `${size}em` }}>
      {tenths
        ? [...Array(10).keys()].map((i) => <rect key={i} x={i * u} y="0" width={u} height={10 * u} fill={i < shaded ? colour : '#fff'} stroke={INK} strokeWidth="1.4" />)
        : [...Array(100).keys()].map((i) => <rect key={i} x={(i % 10) * u} y={Math.floor(i / 10) * u} width={u} height={u} fill={i < shaded ? colour : '#fff'} stroke="#9aa3b5" strokeWidth="0.8" />)}
      <rect width={10 * u} height={10 * u} fill="none" stroke={INK} strokeWidth="2.4" />
    </svg>
  )
}

/** The value of each digit of a decimal, with discs and a place-value chart (4B pp. 2–15). */
export function DecPV({ n, intro }: { n: string; intro?: ReactNode }) {
  const ps = placesFor(n)
  const decs = ps.filter((e) => e < 0)
  const pickE = decs.find((e) => digitAt(n, e) > 0) ?? -1
  const k = digitAt(n, pickE)
  const lastE = decs[decs.length - 1]
  const lastK = digitAt(n, lastE)
  const expanded = ps
    .filter((e) => digitAt(n, e) > 0)
    .map((e) => valueAt(digitAt(n, e), e))
    .join(' + ')
  const flat = ps
    .filter((e) => digitAt(n, e) > 0)
    .map((e) => String(digitAt(n, e)))
    .join(' + ')
  const qs: AskQ[] = [
    { ask: 'What decimal do the discs show?', options: opts(n, n.replace('.', ''), String(Number(n) * 10)), answer: n },
    { ask: `In ${n}, what is the value of the digit ${k}?`, options: opts(valueAt(k, pickE), valueAt(k, pickE + 1), valueAt(k, pickE - 1)), answer: valueAt(k, pickE) },
    { ask: `In ${n}, the digit ${lastK} is in which place?`, options: opts(placeWord(lastE), placeWord(lastE + 1), placeWord(lastE === -3 ? -2 : lastE - 1)), answer: placeWord(lastE) },
    { ask: `${n} = ?`, options: opts(expanded, flat, ps.map((e) => valueAt(digitAt(n, e), e + 1)).join(' + ')), answer: expanded },
  ]
  return (
    <AskAbout
      tag="decimals: place value"
      scene="paper"
      intro={intro}
      qs={qs}
      visual={(qi) => (
        <div className="lx-pv4 is-stack">
          <PVDiscs n={n} size={0.8} />
          <PVChart n={n} highlight={qi === 1 ? pickE : qi === 2 ? lastE : undefined} />
        </div>
      )}
    />
  )
}
const placeWord = (e: number) => ({ 2: 'hundreds place', 1: 'tens place', 0: 'ones place', [-1]: 'tenths place', [-2]: 'hundredths place', [-3]: 'thousandths place' })[e] ?? 'ones place'

/** Read decimals on a number line at the lettered arrows (4B pp. 5, 11, 16). */
export function DecLineRead({ from, to, step, dp, marks, letters = ['A', 'B', 'C', 'D'], labelEvery = 10, intro }: { from: number; to: number; step: number; dp: number; marks: number[]; letters?: string[]; labelEvery?: number; intro?: ReactNode }) {
  return (
    <AskAbout
      tag="decimals on a number line"
      scene="paper"
      intro={intro ?? `Each small step is ${step}. Count on from the nearest labelled number.`}
      qs={marks.map((v, i) => ({ ask: `What decimal is at ${letters[i]}?`, options: opts(fix(v, dp), fix(v + step, dp), fix(v - step, dp), fix(v + step * 10, dp)), answer: fix(v, dp) }))}
      visual={(_, done) => <NLine from={from} to={to} step={step} dp={dp} trim={dp - 1} labelEvery={labelEvery} points={marks.map((v, i) => ({ v, label: done ? fix(v, dp) : letters[i], colour: ['#e8423f', '#3f81e8', '#2e8a3c', '#a565f0'][i] }))} />}
    />
  )
}

/** Compare two decimals place by place (4B pp. 17–19). */
export function DecCompare({ pairs, places }: { pairs: [string, string][]; places?: number[] }) {
  return (
    <AskAbout
      tag="compare decimals"
      scene="paper"
      intro="Compare the ones, then the tenths, then the hundredths, then the thousandths."
      qs={pairs.map(([a, b]) => ({ ask: `${a}  ?  ${b}`, options: ['>', '<', '='], answer: Number(a) > Number(b) ? '>' : Number(a) < Number(b) ? '<' : '=' }))}
      visual={(qi) => {
        const [a, b] = pairs[Math.min(qi, pairs.length - 1)]
        const ps = places ?? [...new Set([...placesFor(a), ...placesFor(b)])].sort((x, y) => y - x)
        const first = ps.find((e) => digitAt(a, e) !== digitAt(b, e))
        return (
          <div className="lx-pv4 is-stack">
            <PVChart n={a} places={ps} highlight={first} />
            <PVChart n={b} places={ps} highlight={first} />
          </div>
        )
      }}
    />
  )
}

/** Order decimals: write zeros so they have the same number of places (4B p. 19). */
export function DecOrder({ nums, begin = 'smallest' }: { nums: string[]; begin?: 'smallest' | 'greatest' }) {
  const up = [...nums].sort((a, b) => Number(a) - Number(b))
  const order = (begin === 'smallest' ? up : [...up].reverse()).join(', ')
  const back = (begin === 'smallest' ? [...up].reverse() : up).join(', ')
  const byLen = [...nums].sort((a, b) => a.length - b.length).join(', ')
  const ps = [...new Set(nums.flatMap((n) => placesFor(n)))].sort((x, y) => y - x)
  const dp = Math.max(...nums.map((n) => (n.split('.')[1] ?? '').length))
  return (
    <AskAbout
      tag="order decimals"
      scene="paper"
      intro={`Write each with ${dp} decimal places first: ${nums.map((n) => fix(Number(n), dp)).join(', ')}.`}
      qs={[
        { ask: 'Which is the greatest?', options: nums, answer: up[up.length - 1] },
        { ask: 'Which is the smallest?', options: nums, answer: up[0] },
        { ask: `Arrange them in ${begin === 'smallest' ? 'increasing' : 'decreasing'} order.`, options: opts(order, back, byLen === order || byLen === back ? `${up[1]}, ${up[0]}, ${up[2]}` : byLen), answer: order },
      ]}
      visual={
        <div className="lx-pv4 is-stack">
          {nums.map((n) => (
            <PVChart key={n} n={fix(Number(n), dp)} places={ps} />
          ))}
        </div>
      }
    />
  )
}

/** Missing numbers in a pattern: find the rule from two neighbours. */
export function SeqAsk({ items, tag = 'number patterns', intro }: { items: { seq: string[]; blank: number; wrong: string[]; rule?: string }[]; tag?: string; intro?: ReactNode }) {
  return (
    <AskAbout
      tag={tag}
      scene="paper"
      intro={intro ?? 'What is added or taken away each time?'}
      qs={items.map((it) => ({ ask: `${it.seq.map((s, i) => (i === it.blank ? '?' : s)).join(', ')}`, options: opts(it.seq[it.blank], ...it.wrong), answer: it.seq[it.blank] }))}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        return (
          <div className="p4-seq">
            {it.seq.map((s, i) => (
              <span key={i} className={i === it.blank && !done ? 'is-q' : ''}>
                {i === it.blank && !done ? '?' : s}
              </span>
            ))}
            {it.rule && <small>{it.rule}</small>}
          </div>
        )
      }}
    />
  )
}

/** A fraction as a decimal: make the denominator 10, 100 or 1000 (4B pp. 27–28). */
export function FracToDec({ items }: { items: { f: F; whole?: number }[] }) {
  const toDec = (f: F, w = 0) => {
    const d = f[1]
    const target = [10, 100, 1000].find((t) => t % d === 0) ?? 100
    const n = (f[0] * target) / d
    const dp = Math.log10(target)
    return { target, n, s: fix(w + n / target, dp).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''), k: target / d }
  }
  return (
    <AskAbout
      tag="fraction to decimal"
      scene="paper"
      intro="Find an equivalent fraction with a denominator of 10, 100 or 1000."
      qs={items.map(({ f, whole = 0 }) => {
        const { s } = toDec(f, whole)
        const wrong1 = `${whole ? `${whole}.` : '0.'}${f[0]}${f[1]}`
        const wrong2 = fix(whole + f[0] / 10, 1)
        return { ask: `Express ${whole ? `${whole} ` : ''}${f[0]}/${f[1]} as a decimal.`, options: opts(s, wrong1, wrong2 === s ? fix(whole + f[0] / 100, 2) : wrong2), answer: s }
      })}
      visual={(qi) => {
        const { f, whole = 0 } = items[Math.min(qi, items.length - 1)]
        const { target, n, k } = toDec(f, whole)
        return (
          <div className="lx-pv4">
            {target <= 100 && f[0] <= f[1] && <HundredGrid shaded={target === 10 ? n * 10 : n} />}
            <span className="lx-say">
              {whole ? `${whole} + ` : ''}
              <Frac n={f[0]} d={f[1]} /> = <Frac n={`${f[0]} × ${k}`} d={`${f[1]} × ${k}`} /> = <Frac n={n} d={target} />
            </span>
          </div>
        )
      }}
    />
  )
}

/** A decimal as a fraction or mixed number in its simplest form (4B p. 29). */
export function DecToFrac({ items }: { items: string[] }) {
  const conv = (x: string) => {
    const [w, f = ''] = x.split('.')
    const d = 10 ** f.length
    const n = Number(f)
    const g = gcd(n, d)
    return { w: Number(w), n: n / g, d: d / g, raw: `${n}/${d}` }
  }
  return (
    <AskAbout
      tag="decimal to fraction"
      scene="paper"
      intro="Write the decimal places over 10, 100 or 1000. Then simplify."
      qs={items.map((x) => {
        const { w, n, d, raw } = conv(x)
        const ans = `${w ? `${w} ` : ''}${n}/${d}`
        const unsimp = `${w ? `${w} ` : ''}${raw}`
        return { ask: `Express ${x} as a ${w ? 'mixed number' : 'fraction'} in its simplest form.`, options: opts(ans, unsimp === ans ? `${w ? `${w} ` : ''}${n}/${d * 10}` : unsimp, `${w ? `${w} ` : ''}${d}/${n || 1}`), answer: ans }
      })}
      visual={(qi) => {
        const x = items[Math.min(qi, items.length - 1)]
        const { w, raw } = conv(x)
        return (
          <span className="lx-say">
            {x} = {w ? `${w} + ` : ''}
            <Frac n={raw.split('/')[0]} d={raw.split('/')[1]} />
          </span>
        )
      }}
    />
  )
}

// ===========================================================================
// The four operations on decimals (4B Chapter 10)
// ===========================================================================

const decsOf = (x: string) => (x.split('.')[1] ?? '').length
const scaled = (x: string, dp: number) => Math.round(Number(x) * 10 ** dp)
const show = (v: number, dp: number) => fix(v / 10 ** dp, dp)

type DSnap = { say: ReactNode; top: number[]; res: (number | null)[]; carry: number[]; renamed: boolean[] }

function decSnaps(A: number, B: number, op: '+' | '-', k: number, dp: number): DSnap[] {
  const dig = (n: number) => [...Array(k).keys()].map((i) => Math.floor(n / 10 ** i) % 10)
  const da = dig(A)
  const db = dig(B)
  const e = (i: number) => i - dp
  const snaps: DSnap[] = []
  const res: (number | null)[] = Array(k).fill(null)
  const carry = Array(k + 1).fill(0)
  const top = [...da]
  const renamed = Array(k).fill(false)
  const push = (say: ReactNode) => snaps.push({ say, top: [...top], res: [...res], carry: [...carry], renamed: [...renamed] })
  if (op === '+') {
    for (let i = 0; i < k; i++) {
      const s = da[i] + db[i] + carry[i]
      if (i === k - 1 && s === 0 && e(i) > 0) break
      push(
        <>
          Add the {placeWord(e(i)).replace(' place', '')}: {carry[i] ? `1 + ` : ''}
          {placeOf(da[i], e(i))} + {placeOf(db[i], e(i))} = <b>{placeOf(s, e(i))}</b>
          {s >= 10 && i < k - 1 ? (
            <>
              {' '}
              → rename as <b>
                {placeOf(1, e(i) + 1)} {placeOf(s - 10, e(i))}
              </b>
            </>
          ) : null}
        </>,
      )
      if (s >= 10 && i < k - 1) {
        res[i] = s - 10
        carry[i + 1] = 1
      } else res[i] = s
      snaps[snaps.length - 1].res = [...res]
      snaps[snaps.length - 1].carry = [...carry]
    }
    return snaps
  }
  for (let i = 0; i < k; i++) {
    if (top[i] < db[i]) {
      let j = i + 1
      while (top[j] === 0 && j < k - 1) j++
      for (let m = j; m > i; m--) {
        const before = [top[m], top[m - 1]]
        top[m] -= 1
        top[m - 1] += 10
        renamed[m] = true
        renamed[m - 1] = true
        push(
          <>
            Rename {placeOf(before[0], e(m))} {placeOf(before[1], e(m - 1))} as{' '}
            <b>
              {placeOf(top[m], e(m))} {placeOf(top[m - 1], e(m - 1))}
            </b>
          </>,
        )
      }
    }
    res[i] = top[i] - db[i]
    push(
      <>
        Subtract the {placeWord(e(i)).replace(' place', '')}: {placeOf(top[i], e(i))} − {placeOf(db[i], e(i))} = <b>{placeOf(top[i] - db[i], e(i))}</b>
      </>,
    )
  }
  return snaps
}

/** Add or subtract decimals in columns, decimal points in line (4B pp. 34–39). */
export function DecColumn({ a: a0, b: b0, op = '+', story }: { a?: string; b?: string; op?: '+' | '-'; story?: ReactNode }) {
  const fresh = () => {
    const dp = rand(1, 2)
    const x = rand(10 ** dp, 60 * 10 ** dp)
    const y = rand(10 ** (dp - 1), op === '+' ? 40 * 10 ** dp : x - 1)
    return { a: show(Math.max(x, y), dp), b: show(op === '+' ? y : Math.min(x, y), dp) }
  }
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : fresh()))
  const [k, setK] = useState(0)
  const [ans, setAns] = useState('')
  const chk = useCheck()
  const dp = Math.max(decsOf(q.a), decsOf(q.b))
  const A = scaled(q.a, dp)
  const B = scaled(q.b, dp)
  const R = op === '+' ? A + B : A - B
  const cols = Math.max(String(A).length, String(B).length, String(R).length, dp + 1)
  const snaps = decSnaps(A, B, op, cols, dp)
  const cur = k ? snaps[k - 1] : null
  const dig = (n: number, i: number) => Math.floor(n / 10 ** i) % 10
  const blank = (n: number, i: number) => i >= Math.max(String(n).length, dp + 1)
  const idx = [...Array(cols).keys()].reverse()
  const heads: Record<number, string> = { 4: 'H', 3: 'T', 2: 'O', 1: 'Tth', 0: 'Hth' }
  const head = (i: number) => (['Hth', 'Tth', 'O', 'T', 'H', 'Th'] as string[])[i - dp + 2] ?? heads[i]
  const sign = op === '+' ? '+' : '−'
  const result = show(R, dp)
  const cell = (key: string, content: ReactNode, i: number, cls = '') => (
    <span key={key} className={`${cls} ${i === dp ? 'is-dot' : ''}`}>
      {content}
    </span>
  )
  return (
    <Act
      tag={op === '+' ? 'add decimals' : 'subtract decimals'}
      scene="paper"
      more={<ActMore at={A * 7 + B} pages={() => taskPages({ task: story ?? <>Work out <b>{q.a} {sign} {q.b}</b>.</>, ...columnWork(A, B, op, { dp, fmt: (n) => show(n, dp) }) })} />}
      prompt={story ?? <>Work out <b>{q.a} {sign} {q.b}</b>. Line up the decimal points.</>}
      status={<Feedback state={chk.v} right={`Yes! ${q.a} ${sign} ${q.b} = ${result}.`} wrong="Not yet. Try “show me how”." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= snaps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= snaps.length ? 'all steps shown' : 'next step'}
          </Btn>
          {k > 0 && <Btn onClick={() => setK(0)}>hide steps</Btn>}
          {a0 === undefined && (
            <Btn tone="pink" onClick={() => (setQ(fresh()), setK(0), setAns(''), chk.reset())}>
              new sum
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-col">
          <div className="lx-col-grid is-dec" style={{ gridTemplateColumns: `repeat(${cols + 1}, 2.3em)` }}>
            <span />
            {idx.map((i) => (
              <span key={`h${i}`} className="lx-col-h">
                {head(i)}
              </span>
            ))}
            <span />
            {idx.map((i) => (
              <span key={`c${i}`} className="lx-col-small">
                {op === '+' ? (cur?.carry[i] ? '1' : '') : cur?.renamed[i] ? cur.top[i] : ''}
              </span>
            ))}
            <span />
            {idx.map((i) => cell(`a${i}`, blank(A, i) ? '' : dig(A, i), i, op === '-' && cur?.renamed[i] ? 'is-crossed' : ''))}
            <span>{sign}</span>
            {idx.map((i) => cell(`b${i}`, blank(B, i) ? '' : dig(B, i), i))}
            <span className="lx-col-line" />
            {idx.map((i) => cell(`r${i}`, cur?.res[i] ?? '', i, 'lx-col-line'))}
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {snaps.slice(0, k).map((s, i) => (
                <li key={i}>{s.say}</li>
              ))}
            </ol>
          )}
        </div>
        <div className="lx-answer-col">
          <KeyPad value={ans} onChange={(v) => (setAns(v), chk.reset())} dot />
          <Btn tone="go" disabled={ans === ''} onClick={() => chk.check(Math.abs(Number(ans) - R / 10 ** dp) < 1e-9)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

/** A decimal times a 1-digit number, in columns (4B pp. 43–44). */
export function DecMul({ a: a0, b: b0, story }: { a?: string; b?: number; story?: ReactNode }) {
  const fresh = () => {
    const dp = rand(1, 2)
    return { a: show(rand(10 ** dp + 1, 30 * 10 ** dp), dp), b: rand(2, 9) }
  }
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : fresh()))
  const [k, setK] = useState(0)
  const [ans, setAns] = useState('')
  const chk = useCheck()
  const dp = decsOf(q.a)
  const A = scaled(q.a, dp)
  const R = A * q.b
  const n = String(A).length
  const cols = Math.max(String(R).length, dp + 1)
  const dig = (x: number, i: number) => Math.floor(x / 10 ** i) % 10
  const steps: ReactNode[] = []
  const res: (number | null)[][] = []
  const carries: number[][] = []
  let carry = 0
  const cur: (number | null)[] = Array(cols).fill(null)
  const cc: number[] = Array(cols + 1).fill(0)
  for (let i = 0; i < n; i++) {
    const e = i - dp
    const p = dig(A, i) * q.b
    const s = p + carry
    const last = i === n - 1
    cur[i] = s % 10
    if (last && s >= 10) cur[i + 1] = Math.floor(s / 10)
    carry = Math.floor(s / 10)
    if (!last) cc[i + 1] = carry
    steps.push(
      <>
        {placeOf(dig(A, i), e)} × {q.b} = {placeOf(p, e)}
        {s !== p ? <> + {placeOf(s - p, e)} = {placeOf(s, e)}</> : null}
        {s >= 10 ? (
          <>
            {' '}
            → <b>
              {placeOf(Math.floor(s / 10), e + 1)} {placeOf(s % 10, e)}
            </b>
          </>
        ) : (
          <b> → {placeOf(s, e)}</b>
        )}
      </>,
    )
    res.push([...cur])
    carries.push([...cc])
  }
  const shown = k ? res[k - 1] : Array(cols).fill(null)
  const shownC = k ? carries[k - 1] : Array(cols + 1).fill(0)
  const idx = [...Array(cols).keys()].reverse()
  const result = show(R, dp)
  return (
    <Act
      tag="multiply decimals"
      more={<ActMore at={q.b * 1000 + q.a.length} pages={() => taskPages({ task: story ?? <>Work out <b>{q.a} × {q.b}</b>.</>, ...decMulWork(q.a, q.b) })} />}
      scene="paper"
      prompt={story ?? <>Work out <b>{q.a} × {q.b}</b>.</>}
      status={<Feedback state={chk.v} right={`Yes! ${q.a} × ${q.b} = ${result}.`} wrong="Not yet. Multiply the smallest place first, and rename as you go." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= steps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= steps.length ? 'all steps shown' : 'next step'}
          </Btn>
          {k > 0 && <Btn onClick={() => setK(0)}>hide steps</Btn>}
          {a0 === undefined && (
            <Btn tone="pink" onClick={() => (setQ(fresh()), setK(0), setAns(''), chk.reset())}>
              new one
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-col">
          <div className="lx-col-grid is-dec" style={{ gridTemplateColumns: `repeat(${cols + 1}, 2.3em)` }}>
            <span />
            {idx.map((i) => (
              <span key={`c${i}`} className="lx-col-small">
                {shownC[i] || ''}
              </span>
            ))}
            <span />
            {idx.map((i) => (
              <span key={`a${i}`} className={i === dp ? 'is-dot' : ''}>
                {i >= n ? '' : dig(A, i)}
              </span>
            ))}
            <span>×</span>
            {idx.map((i) => (
              <span key={`b${i}`}>{i === 0 ? q.b : ''}</span>
            ))}
            <span className="lx-col-line" />
            {idx.map((i) => (
              <span key={`r${i}`} className={`lx-col-line ${i === dp ? 'is-dot' : ''}`}>
                {shown[i] ?? ''}
              </span>
            ))}
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {steps.slice(0, k).map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          )}
        </div>
        <div className="lx-answer-col">
          <KeyPad value={ans} onChange={(v) => (setAns(v), chk.reset())} dot />
          <Btn tone="go" disabled={ans === ''} onClick={() => chk.check(Math.abs(Number(ans) - R / 10 ** dp) < 1e-9)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

/** Long division of a decimal (or a whole number) by a 1-digit number, going on into tenths and hundredths; optionally rounded (4B pp. 45–51). */
export function DecDiv({ a: a0, b: b0, round, story }: { a?: string; b?: number; round?: number; story?: ReactNode }) {
  const fresh = () => {
    const b = rand(2, 9)
    const dp = rand(1, 2)
    const qv = rand(10 ** dp / 2, 15 * 10 ** dp)
    return { a: show(qv * b, dp), b }
  }
  const [q, setQ] = useState(() => (a0 !== undefined && b0 !== undefined ? { a: a0, b: b0 } : fresh()))
  const [k, setK] = useState(0)
  const [ans, setAns] = useState('')
  const chk = useCheck()
  const b = q.b
  const [ip, fp = ''] = q.a.split('.')
  // Digits of the dividend, with zeros written on until it divides exactly (or one place past the rounding).
  const maxDp = round !== undefined ? round + 1 : 3
  const digits: { d: number; e: number }[] = []
  ip.split('').forEach((c, i) => digits.push({ d: Number(c), e: ip.length - 1 - i }))
  fp.split('').forEach((c, i) => digits.push({ d: Number(c), e: -1 - i }))
  let rem = 0
  const steps: { say: ReactNode; qd: number; e: number }[] = []
  let at = 0
  while (true) {
    const dd = at < digits.length ? digits[at] : { d: 0, e: digits[digits.length - 1].e - 1 }
    if (at >= digits.length) {
      if (rem === 0 || -dd.e > maxDp) break
      digits.push(dd)
    }
    const cur = rem * 10 + dd.d
    const qd = Math.floor(cur / b)
    const r = cur - qd * b
    const nextE = dd.e - 1
    steps.push({
      qd,
      e: dd.e,
      say: (
        <>
          {rem ? <>Rename: {placeOf(rem, dd.e + 1)} = {placeOf(rem * 10, dd.e)}; with {placeOf(dd.d, dd.e)} that is {placeOf(cur, dd.e)}. </> : null}
          Divide {placeOf(cur, dd.e)} by {b} = <b>{placeOf(qd, dd.e)}</b>
          {r ? <>, remainder {placeOf(r, dd.e)}</> : null}
          {r && at + 1 >= digits.length && -nextE <= maxDp ? <>. Write a 0 in the {placeWord(nextE).replace(' place', '')} and go on</> : null}.
        </>
      ),
    })
    rem = r
    at++
    if (at > 12) break
  }
  const lastE = digits[digits.length - 1].e
  const qDigits = digits.map((_, i) => steps[i]?.qd ?? 0)
  const qStr = (() => {
    let s = ''
    digits.forEach((d, i) => {
      s += String(qDigits[i])
      if (d.e === 0 && lastE < 0) s += '.'
    })
    return s.replace(/^0+(?=\d)/, '')
  })()
  const exact = Number(qStr)
  const target = round !== undefined ? fix(exact, round) : String(exact)
  const shownDigits = digits.map((_, i) => (i < k ? qDigits[i] : null))
  const leadZero = (i: number) => i < digits.length - 1 && digits[i].e > 0 && qDigits.slice(0, i + 1).every((x) => x === 0)
  return (
    <Act
      tag="divide decimals"
      scene="paper"
      more={<ActMore at={b * 1000 + q.a.length} pages={() => taskPages({ task: story ?? <>Work out <b>{q.a} ÷ {b}</b>{round !== undefined ? <>, correct to {round} decimal place{round === 1 ? '' : 's'}</> : null}.</>, ...decDivWork(q.a, b, round) })} />}
      prompt={story ?? <>Work out <b>{q.a} ÷ {b}</b>{round !== undefined ? <>, correct to {round} decimal place{round === 1 ? '' : 's'}</> : null}.</>}
      status={<Feedback state={chk.v} right={round !== undefined ? `Yes! ${q.a} ÷ ${b} = ${qStr}… ≈ ${target} (to ${round} decimal place${round === 1 ? '' : 's'}).` : `Yes! ${q.a} ÷ ${b} = ${target}.`} wrong="Not yet. Try “show me how”." />}
      tools={
        <>
          <Btn tone="blue" disabled={k >= steps.length} onClick={() => (setK(k + 1), sfx.whoosh())}>
            {k === 0 ? 'show me how' : k >= steps.length ? 'all steps shown' : 'next step'}
          </Btn>
          {k > 0 && <Btn onClick={() => setK(0)}>hide steps</Btn>}
          {a0 === undefined && (
            <Btn tone="pink" onClick={() => (setQ(fresh()), setK(0), setAns(''), chk.reset())}>
              new one
            </Btn>
          )}
        </>
      }
    >
      <div className="lx-col-wrap">
        <div className="lx-col">
          <div className="lx-ldiv p4-ddiv" style={{ gridTemplateColumns: `2.2em repeat(${digits.length}, 2em)` }}>
            <span />
            {digits.map((d, i) => (
              <span key={`q${i}`} className={`lx-ldiv-q ${d.e === 0 && lastE < 0 ? 'p4-pt' : ''}`}>
                {shownDigits[i] === null || leadZero(i) ? '' : shownDigits[i]}
              </span>
            ))}
            <span className="lx-ldiv-by">{b}</span>
            {digits.map((d, i) => (
              <span key={`d${i}`} className={`lx-ldiv-top ${i === 0 ? 'is-first' : ''} ${d.e === 0 && lastE < 0 ? 'p4-pt' : ''} ${(i >= ip.length + fp.length) ? 'p4-added' : ''}`}>
                {d.d}
              </span>
            ))}
          </div>
          {k > 0 && (
            <ol className="lx-col-steps">
              {steps.slice(0, k).map((s, i) => (
                <li key={i}>{s.say}</li>
              ))}
              {k >= steps.length && round !== undefined && (
                <li>
                  {qStr} is nearer to <b>{target}</b>, so {q.a} ÷ {b} ≈ {target}.
                </li>
              )}
            </ol>
          )}
        </div>
        <div className="lx-answer-col">
          <KeyPad value={ans} onChange={(v) => (setAns(v), chk.reset())} dot />
          <Btn tone="go" disabled={ans === ''} onClick={() => chk.check(Math.abs(Number(ans) - Number(target)) < 1e-9)}>
            check
          </Btn>
        </div>
      </div>
    </Act>
  )
}

/** Tenths, hundredths and thousandths times or divided by a 1-digit number, as place-value facts (4B pp. 43, 45). */
export function PlaceFacts({ items }: { items: { k: number; e: number; b: number; op: '×' | '÷' }[] }) {
  return (
    <AskAbout
      tag="place-value facts"
      scene="paper"
      intro="Work in the place: 4 tenths × 2 = 8 tenths."
      qs={items.map(({ k, e, b, op }) => {
        const r = op === '×' ? k * b : k / b
        const v = valueAt(k, e)
        const ans = e >= 0 ? sp(r * 10 ** e) : fix(r / 10 ** -e, -e)
        const wrong1 = e >= 0 ? sp(r * 10 ** (e + 1)) : fix(r / 10 ** (-e - 1), Math.max(0, -e - 1))
        const wrong2 = fix(r / 10 ** (-e + 1), -e + 1)
        return { ask: `${v} ${op} ${b} = ?`, options: opts(ans, wrong1, wrong2), answer: ans }
      })}
      visual={(qi) => {
        const { k, e, b, op } = items[Math.min(qi, items.length - 1)]
        const r = op === '×' ? k * b : k / b
        return (
          <span className="lx-say">
            {placeOf(k, e)} {op} {b} = {placeOf(r, e)}
          </span>
        )
      }}
    />
  )
}

// ===========================================================================
// Pie charts (4B Chapter 11)
// ===========================================================================

export type Slice = { name: string; v: number; colour?: string; show?: string }
const PIE_COLOURS = ['#ff9a2e', '#3f81e8', '#4fc35a', '#ffd23f', '#ff8cb6', '#a565f0', '#78e4f5']

/** A pie chart: the whole circle is the total; each slice is its share. Starts at 12 o’clock, clockwise. */
export function PieChart({ title, slices, label = 'name', parts, size = 18, hi }: { title?: string; slices: Slice[]; label?: 'name' | 'value' | 'fraction' | 'none' | 'custom'; parts?: number; size?: number; hi?: number }) {
  const total = slices.reduce((s, x) => s + x.v, 0)
  const R = 120
  let acc = 0
  const arcs = slices.map((s, i) => {
    const a0 = (acc / total) * 360
    acc += s.v
    const a1 = (acc / total) * 360
    return { ...s, a0, a1, colour: s.colour ?? PIE_COLOURS[i % PIE_COLOURS.length] }
  })
  const P = (a: number, r: number) => [Math.sin(rad(a)) * r, -Math.cos(rad(a)) * r]
  return (
    <figure className="p4-pie">
      {title && <figcaption>{title}</figcaption>}
      <svg viewBox="-150 -150 300 300" style={{ width: `${size}em` }}>
        {arcs.map((s, i) => {
          const [x0, y0] = P(s.a0, R)
          const [x1, y1] = P(s.a1, R)
          const big = s.a1 - s.a0 > 180 ? 1 : 0
          const d = s.a1 - s.a0 >= 359.99 ? `M0 ${-R}A${R} ${R} 0 1 1 0 ${R}A${R} ${R} 0 1 1 0 ${-R}Z` : `M0 0L${x0} ${y0}A${R} ${R} 0 ${big} 1 ${x1} ${y1}Z`
          return <path key={i} d={d} fill={s.colour} stroke={INK} strokeWidth={hi === i ? 4.5 : 2.4} opacity={hi === undefined || hi === i ? 1 : 0.55} />
        })}
        {parts &&
          [...Array(parts).keys()].map((k) => {
            const [x, y] = P((k / parts) * 360, R)
            return <line key={k} x1="0" y1="0" x2={x} y2={y} stroke={INK} strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
          })}
        {label !== 'none' &&
          arcs.map((s, i) => {
            const mid = (s.a0 + s.a1) / 2
            const [x, y] = P(mid, s.a1 - s.a0 < 40 ? R * 0.7 : R * 0.58)
            const g = gcd(s.v, total)
            const second = label === 'value' ? String(s.v) : label === 'fraction' ? `${s.v / g}/${total / g}` : label === 'custom' ? (s.show ?? '') : ''
            return (
              <g key={`t${i}`} textAnchor="middle" fontFamily="var(--lx-clean)" fill={INK}>
                <text x={x} y={second ? (second.includes('/') ? y - 12 : y - 6) : y + 5} fontSize="14" fontWeight="800">
                  {s.name}
                </text>
                {second && <SvgMath x={x} y={second.includes('/') ? y + 16 : y + 13} size={14} fontWeight={700} text={second} />}
              </g>
            )
          })}
      </svg>
    </figure>
  )
}

/** Read a pie chart and answer questions (4B pp. 58–66). */
export function ReadPie({ chart, qs, intro, hi, scene = 'class' }: { chart: Parameters<typeof PieChart>[0]; qs: AskQ[]; intro?: ReactNode; hi?: (number | undefined)[]; scene?: 'class' | 'paper' | 'market' | 'park' | 'kitchen' }) {
  return <AskAbout tag="pie chart" scene={scene} intro={intro} qs={qs} visual={(qi, done) => <PieChart {...chart} hi={done ? undefined : hi?.[qi]} />} />
}

// ===========================================================================
// Composite figures (4B Chapter 12)
// ===========================================================================

export type Fig = {
  /** Corners in units, clockwise on screen. */
  pts: [number, number][]
  /** A label for each side, from corner i to corner i + 1. */
  labels?: (string | null)[]
  /** Dashed cutting lines for “split and add”. */
  cuts?: [number, number, number, number][]
  /** Text inside parts: A, B, C… */
  tags?: { at: [number, number]; text: string }[]
  /** Rectangles cut out or covered: [x, y, w, h], colour, and text. */
  holes?: { r: [number, number, number, number]; fill?: string; text?: string; labels?: (string | null)[] }[]
  /** A dashed outline of the whole rectangle, for “take away”. */
  ghost?: [number, number, number, number]
  fill?: string
  grid?: boolean
}

/** A figure made of straight sides meeting at right angles, with its side lengths. */
export function RectiFig({ fig, size = 20, textScale = 1 }: { fig: Fig; size?: number; textScale?: number }) {
  const xs = [...fig.pts.map((p) => p[0]), ...(fig.ghost ? [fig.ghost[0], fig.ghost[0] + fig.ghost[2]] : [])]
  const ys = [...fig.pts.map((p) => p[1]), ...(fig.ghost ? [fig.ghost[1], fig.ghost[1] + fig.ghost[3]] : [])]
  const minX = Math.min(...xs)
  const minY = Math.min(...ys)
  const W = Math.max(...xs) - minX
  const H = Math.max(...ys) - minY
  const u = Math.min(360 / W, 240 / H)
  const X = (x: number) => (x - minX) * u
  const Y = (y: number) => (y - minY) * u
  const path = fig.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')
  const sideLabel = (a: [number, number], b: [number, number], text: string | null, key: string, inward = false) => {
    if (!text) return null
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const l = Math.hypot(dx, dy) || 1
    const nx = (dy / l) * (inward ? -1 : 1)
    const ny = (-dx / l) * (inward ? -1 : 1)
    const mx = (X(a[0]) + X(b[0])) / 2 + nx * 20 * textScale
    const my = (Y(a[1]) + Y(b[1])) / 2 + ny * 20 * textScale
    return (
      <text key={key} x={mx} y={my + 5} textAnchor="middle" fontSize={16 * textScale} fontWeight="800" fill={text === '?' ? '#c2261f' : INK} fontFamily="var(--lx-clean)">
        {text}
      </text>
    )
  }
  return (
    <svg className="p4-rfig" viewBox={`${-48 * textScale} ${-40 * textScale} ${W * u + 96 * textScale} ${H * u + 80 * textScale}`} style={{ width: `${size}em` }}>
      {fig.ghost && <rect x={X(fig.ghost[0])} y={Y(fig.ghost[1])} width={fig.ghost[2] * u} height={fig.ghost[3] * u} fill="#fff" stroke="#9aa3b5" strokeWidth="2" strokeDasharray="7 5" />}
      <polygon points={path} fill={fig.fill ?? '#ffd9a0'} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
      {fig.grid &&
        [...Array(Math.ceil(W) + 1).keys()].map((i) => <line key={`gx${i}`} x1={X(minX + i)} y1={0} x2={X(minX + i)} y2={H * u} stroke={INK} strokeOpacity="0.18" strokeWidth="1" />)}
      {fig.grid &&
        [...Array(Math.ceil(H) + 1).keys()].map((i) => <line key={`gy${i}`} x1={0} y1={Y(minY + i)} x2={W * u} y2={Y(minY + i)} stroke={INK} strokeOpacity="0.18" strokeWidth="1" />)}
      {fig.holes?.map((h, i) => (
        <g key={`h${i}`}>
          <rect x={X(h.r[0])} y={Y(h.r[1])} width={h.r[2] * u} height={h.r[3] * u} fill={h.fill ?? '#fff'} stroke={INK} strokeWidth="2.6" />
          {h.text && (
            <text x={X(h.r[0] + h.r[2] / 2)} y={Y(h.r[1] + h.r[3] / 2) + 5} textAnchor="middle" fontSize={15 * textScale} fontWeight="800" fill={INK} fontFamily="var(--lx-clean)">
              {h.text}
            </text>
          )}
          {h.labels &&
            (() => {
              const [x, y, w, hh] = h.r
              const c: [number, number][] = [
                [x, y],
                [x + w, y],
                [x + w, y + hh],
                [x, y + hh],
              ]
              return h.labels.map((t, k) => sideLabel(c[k], c[(k + 1) % 4], t, `hl${i}${k}`, true))
            })()}
        </g>
      ))}
      {fig.cuts?.map(([x1, y1, x2, y2], i) => <line key={`c${i}`} x1={X(x1)} y1={Y(y1)} x2={X(x2)} y2={Y(y2)} stroke="#c2261f" strokeWidth="2.6" strokeDasharray="8 6" />)}
      {fig.tags?.map((t, i) => (
        <text key={`t${i}`} x={X(t.at[0])} y={Y(t.at[1]) + 6} textAnchor="middle" fontSize={19 * textScale} fontWeight="800" fill="#2a63c9" fontFamily="var(--lx-clean)">
          {t.text}
        </text>
      ))}
      {fig.labels?.map((t, i) => sideLabel(fig.pts[i], fig.pts[(i + 1) % fig.pts.length], t, `l${i}`))}
    </svg>
  )
}

/** A rectangle as a figure, from its length and breadth. */
export const rectFig = (l: number, b: number, labels: (string | null)[], extra: Partial<Fig> = {}): Fig => ({
  pts: [
    [0, 0],
    [l, 0],
    [l, b],
    [0, b],
  ],
  labels,
  ...extra,
})

/** Questions about a figure; the toolbar switches between methods (split and add, take away). */
export function FigAsk({ fig, qs, intro, methods, tag = 'area and perimeter', scene = 'paper' }: { fig: Fig; qs: AskQ[]; intro?: ReactNode; methods?: { name: string; add: Partial<Fig> }[]; tag?: string; scene?: 'paper' | 'park' | 'class' | 'garden' }) {
  const [m, setM] = useState(-1)
  const extra = m >= 0 && methods ? methods[m].add : {}
  return (
    <AskAbout
      tag={tag}
      scene={scene}
      intro={intro}
      qs={qs}
      tools={
        methods && (
          <>
            {methods.map((x, i) => (
              <Btn key={x.name} tone={m === i ? 'blue' : 'plain'} onClick={() => setM(m === i ? -1 : i)}>
                {x.name}
              </Btn>
            ))}
          </>
        )
      }
      visual={<RectiFig fig={{ ...fig, ...extra }} />}
    />
  )
}

/** The side of a square from its area or perimeter (4B p. 74). */
export function SquareSide({ items }: { items: { area?: number; perimeter?: number; unit: string }[] }) {
  return (
    <AskAbout
      tag="squares"
      scene="paper"
      intro="Perimeter of a square = 4 × length. Area of a square = length × length."
      qs={items.map(({ area, perimeter, unit }) => {
        const len = area !== undefined ? Math.sqrt(area) : perimeter! / 4
        return { ask: area !== undefined ? `The area of a square is ${area} ${unit}². What is its length?` : `The perimeter of a square is ${perimeter} ${unit}. What is its length?`, options: opts(`${len} ${unit}`, `${area !== undefined ? area / 2 : perimeter! / 2} ${unit}`, `${area !== undefined ? area / 4 : len * len} ${unit}`, `${len + 1} ${unit}`), answer: `${len} ${unit}` }
      })}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        const len = it.area !== undefined ? Math.sqrt(it.area) : it.perimeter! / 4
        const t = done ? `${len} ${it.unit}` : '?'
        return (
          <div className="lx-pv4">
            <RectiFig fig={rectFig(4, 4, [t, null, null, null], { fill: '#ffe9a8' })} size={12} />
            <span className="lx-say">{it.area !== undefined ? `Area = ${it.area} ${it.unit}²` : `Perimeter = ${it.perimeter} ${it.unit}`}</span>
          </div>
        )
      }}
    />
  )
}

/** The unknown side of a rectangle from its area or perimeter (4B pp. 75–76). */
export function RectSide({ items }: { items: { known: number; area?: number; perimeter?: number; unit: string; find: 'length' | 'breadth' }[] }) {
  return (
    <AskAbout
      tag="rectangles"
      scene="paper"
      intro="Area = length × breadth. Perimeter = length + breadth + length + breadth."
      qs={items.map(({ known, area, perimeter, unit, find }) => {
        const ans = area !== undefined ? area / known : perimeter! / 2 - known
        const wrong = area !== undefined ? area - known : perimeter! - known * 2
        return { ask: `${area !== undefined ? `Area = ${area} ${unit}²` : `Perimeter = ${perimeter} ${unit}`}. The ${find === 'length' ? 'breadth' : 'length'} is ${known} ${unit}. Find the ${find}.`, options: opts(`${ans} ${unit}`, `${wrong} ${unit}`, `${ans + 2} ${unit}`, `${perimeter ? perimeter / 4 : known * 2} ${unit}`), answer: `${ans} ${unit}` }
      })}
      visual={(qi, done) => {
        const it = items[Math.min(qi, items.length - 1)]
        const ans = it.area !== undefined ? it.area / it.known : it.perimeter! / 2 - it.known
        const L = it.find === 'length' ? ans : it.known
        const B = it.find === 'length' ? it.known : ans
        const lt = it.find === 'length' ? (done ? `${ans} ${it.unit}` : '?') : `${it.known} ${it.unit}`
        const bt = it.find === 'breadth' ? (done ? `${ans} ${it.unit}` : '?') : `${it.known} ${it.unit}`
        const r = Math.max(0.4, Math.min(2.5, L / B))
        return (
          <div className="lx-pv4">
            <RectiFig fig={rectFig(6 * Math.sqrt(r), 6 / Math.sqrt(r), [lt, bt, null, null], { fill: '#c9e7ff' })} size={15} />
            <span className="lx-say">{it.area !== undefined ? `Area = ${it.area} ${it.unit}²` : `Perimeter = ${it.perimeter} ${it.unit}`}</span>
          </div>
        )
      }}
    />
  )
}

// ===========================================================================
// Solids, isometric drawings and nets (4B Chapter 13)
// ===========================================================================

export type SolidKind = 'cube' | 'cuboid' | 'triPrism' | 'sqPyramid' | 'triPyramid' | 'cone' | 'cylinder' | 'hexPrism' | 'pentPrism'
export const SOLID_NAME: Record<SolidKind, string> = { cube: 'cube', cuboid: 'cuboid', triPrism: 'triangular prism', sqPyramid: 'square pyramid', triPyramid: 'triangular pyramid', cone: 'cone', cylinder: 'cylinder', hexPrism: 'hexagonal prism', pentPrism: 'pentagonal prism' }
export const SOLID_FACTS: Record<SolidKind, { faces: number; edges: number; vertices: number; curved?: number }> = {
  cube: { faces: 6, edges: 12, vertices: 8 },
  cuboid: { faces: 6, edges: 12, vertices: 8 },
  triPrism: { faces: 5, edges: 9, vertices: 6 },
  sqPyramid: { faces: 5, edges: 8, vertices: 5 },
  triPyramid: { faces: 4, edges: 6, vertices: 4 },
  cone: { faces: 1, edges: 0, vertices: 1, curved: 1 },
  cylinder: { faces: 2, edges: 0, vertices: 0, curved: 1 },
  hexPrism: { faces: 8, edges: 18, vertices: 12 },
  pentPrism: { faces: 7, edges: 15, vertices: 10 },
}

/** A 3D drawing of a solid. Hidden edges are dotted, as in the book. */
export function Solid({ kind, size = 9, colour = '#ffd9a0' }: { kind: SolidKind; size?: number; colour?: string }) {
  const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const, fill: 'none' }
  const D = { stroke: INK, strokeWidth: 2, strokeDasharray: '6 5', fill: 'none' }
  const prism = (base: [number, number][], dx: number, dy: number, hiddenFrom: number[]) => {
    const back = base.map(([x, y]) => [x + dx, y + dy] as [number, number])
    const n = base.length
    return (
      <>
        <polygon points={base.map((p) => p.join(',')).join(' ')} fill={colour} {...{ stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' }} />
        {base.map((p, i) => {
          const hid = hiddenFrom.includes(i)
          return <line key={`s${i}`} x1={p[0]} y1={p[1]} x2={back[i][0]} y2={back[i][1]} {...(hid ? D : S)} />
        })}
        {back.map((p, i) => {
          const q = back[(i + 1) % n]
          const hid = hiddenFrom.includes(i) || hiddenFrom.includes((i + 1) % n)
          return <line key={`b${i}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} {...(hid ? D : S)} />
        })}
      </>
    )
  }
  let body: ReactNode = null
  if (kind === 'cube' || kind === 'cuboid') {
    const w = kind === 'cube' ? 90 : 130
    const h = kind === 'cube' ? 90 : 70
    body = prism(
      [
        [20, 50],
        [20 + w, 50],
        [20 + w, 50 + h],
        [20, 50 + h],
      ],
      40,
      -32,
      [3],
    )
  } else if (kind === 'triPrism') {
    body = prism(
      [
        [20, 140],
        [110, 140],
        [65, 62],
      ],
      60,
      -40,
      [0],
    )
  } else if (kind === 'hexPrism' || kind === 'pentPrism') {
    const n = kind === 'hexPrism' ? 6 : 5
    const base = [...Array(n).keys()].map((k) => [70 + 48 * Math.cos(rad(90 + (360 / n) * k)), 100 - 48 * Math.sin(rad(90 + (360 / n) * k))] as [number, number])
    body = prism(base, 50, -34, kind === 'hexPrism' ? [2, 3] : [2, 3])
  } else if (kind === 'sqPyramid') {
    const b: [number, number][] = [
      [20, 140],
      [120, 140],
      [160, 105],
      [60, 105],
    ]
    const apex: [number, number] = [90, 20]
    body = (
      <>
        <polygon points={[b[0], b[1], apex].map((p) => p.join(',')).join(' ')} fill={colour} stroke={INK} strokeWidth="3" />
        <polygon points={[b[1], b[2], apex].map((p) => p.join(',')).join(' ')} fill={colour} stroke={INK} strokeWidth="3" opacity="0.85" />
        <line x1={b[2][0]} y1={b[2][1]} x2={b[3][0]} y2={b[3][1]} {...D} />
        <line x1={b[3][0]} y1={b[3][1]} x2={b[0][0]} y2={b[0][1]} {...D} />
        <line x1={b[3][0]} y1={b[3][1]} x2={apex[0]} y2={apex[1]} {...D} />
      </>
    )
  } else if (kind === 'triPyramid') {
    const b: [number, number][] = [
      [20, 140],
      [140, 140],
      [95, 100],
    ]
    const apex: [number, number] = [80, 22]
    body = (
      <>
        <polygon points={[b[0], b[1], apex].map((p) => p.join(',')).join(' ')} fill={colour} stroke={INK} strokeWidth="3" />
        <line x1={b[1][0]} y1={b[1][1]} x2={b[2][0]} y2={b[2][1]} {...D} />
        <line x1={b[2][0]} y1={b[2][1]} x2={b[0][0]} y2={b[0][1]} {...D} />
        <line x1={b[2][0]} y1={b[2][1]} x2={apex[0]} y2={apex[1]} {...D} />
      </>
    )
  } else if (kind === 'cone') {
    body = (
      <>
        <path d="M90 20 L30 135 A60 18 0 0 0 150 135 Z" fill={colour} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M30 135 A60 18 0 0 1 150 135" {...D} />
      </>
    )
  } else if (kind === 'cylinder') {
    body = (
      <>
        <path d="M30 40 V130 A60 18 0 0 0 150 130 V40" fill={colour} stroke={INK} strokeWidth="3" />
        <ellipse cx="90" cy="40" rx="60" ry="18" fill={colour} stroke={INK} strokeWidth="3" />
        <path d="M30 130 A60 18 0 0 1 150 130" {...D} />
      </>
    )
  }
  return (
    <svg className="p4-solid" viewBox="0 0 190 165" style={{ width: `${size}em` }}>
      {body}
    </svg>
  )
}

/** A solid drawn on an isometric dot grid, from its corners and edges in 3D. */
export function IsoDraw({ verts, edges, size = 16, fill }: { verts: [number, number, number][]; edges: [number, number][]; size?: number; fill?: number[][] }) {
  const u = 30
  const c = Math.cos(rad(30)) * u
  const s = u / 2
  const proj = ([x, y, z]: [number, number, number]): [number, number] => [(x - y) * c, (x + y) * s - z * u]
  const ps = verts.map(proj)
  const A0 = Math.floor(Math.min(...ps.map((p) => p[0] / c))) - 2
  const A1 = Math.ceil(Math.max(...ps.map((p) => p[0] / c))) + 2
  let B0 = Math.floor(Math.min(...ps.map((p) => p[1] / s))) - 2
  const B1 = Math.ceil(Math.max(...ps.map((p) => p[1] / s))) + 2
  if (Math.abs(A0 + B0) % 2) B0 -= 1
  const dots: [number, number][] = []
  for (let a = A0; a <= A1; a++) for (let b = B0; b <= B1; b++) if (Math.abs(a + b) % 2 === 0) dots.push([a * c, b * s])
  return (
    <svg className="p4-iso" viewBox={`${A0 * c} ${B0 * s} ${(A1 - A0) * c} ${(B1 - B0) * s}`} style={{ width: `${size}em` }}>
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#9aa3b5" />
      ))}
      {fill?.map((face, i) => <polygon key={`f${i}`} points={face.map((k) => ps[k].join(',')).join(' ')} fill={['#ffd9a0', '#ffc070', '#ffe9c2'][i % 3]} />)}
      {edges.map(([a, b], i) => (
        <line key={i} x1={ps[a][0]} y1={ps[a][1]} x2={ps[b][0]} y2={ps[b][1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      ))}
    </svg>
  )
}

/** Corners and visible edges of a box l × w × h, for IsoDraw. */
export function isoBox(l: number, w: number, h: number) {
  const v: [number, number, number][] = [
    [0, 0, 0],
    [l, 0, 0],
    [l, w, 0],
    [0, w, 0],
    [0, 0, h],
    [l, 0, h],
    [l, w, h],
    [0, w, h],
  ]
  const e: [number, number][] = [
    [1, 2],
    [2, 3],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ]
  return { verts: v, edges: e, fill: [[4, 5, 6, 7], [1, 2, 6, 5], [2, 3, 7, 6]] }
}

type Edge = 'top' | 'bottom' | 'left' | 'right'
export type NetFace = { w: number; h: number; tri?: boolean; colour?: string; label?: string; kids?: { edge: Edge; angle: number; face: NetFace; offset?: number }[] }

const FACE_COLOURS = ['#ffd23f', '#ff8cb6', '#78e4f5', '#b7e86a', '#ffb36b', '#c9a7ff']

export function NetPiece({ face, t, edge, depth = 0, idx = { n: 0 } }: { face: NetFace; t: number; edge?: Edge; depth?: number; idx?: { n: number } }) {
  const colour = face.colour ?? FACE_COLOURS[idx.n++ % FACE_COLOURS.length]
  const clip = face.tri ? { top: 'polygon(50% 0, 100% 100%, 0 100%)', bottom: 'polygon(0 0, 100% 0, 50% 100%)', left: 'polygon(100% 0, 0 50%, 100% 100%)', right: 'polygon(0 0, 100% 50%, 0 100%)' }[edge ?? 'top'] : undefined
  return (
    <>
      <div className="p4-netface" style={{ width: `${face.w}em`, height: `${face.h}em`, background: colour, clipPath: clip }}>
        {face.label && <span>{face.label}</span>}
      </div>
      {face.kids?.map((k, i) => {
        const off = k.offset ?? (k.edge === 'top' || k.edge === 'bottom' ? (face.w - k.face.w) / 2 : (face.h - k.face.h) / 2)
        const a = k.angle * t
        const style: CSSProperties =
          k.edge === 'right'
            ? { left: `${face.w}em`, top: `${off}em`, transformOrigin: 'left center', transform: `rotateY(${-a}deg)` }
            : k.edge === 'left'
              ? { left: `${-k.face.w}em`, top: `${off}em`, transformOrigin: 'right center', transform: `rotateY(${a}deg)` }
              : k.edge === 'top'
                ? { top: `${-k.face.h}em`, left: `${off}em`, transformOrigin: 'center bottom', transform: `rotateX(${-a}deg)` }
                : { top: `${face.h}em`, left: `${off}em`, transformOrigin: 'center top', transform: `rotateX(${a}deg)` }
        return (
          <div key={i} className="p4-netkid" style={{ ...style, width: `${k.face.w}em`, height: `${k.face.h}em` }}>
            <NetPiece face={k.face} t={t} edge={k.edge} depth={depth + 1} idx={idx} />
          </div>
        )
      })}
    </>
  )
}

const sq = (kids?: NetFace['kids'], label?: string): NetFace => ({ w: 3, h: 3, kids, label })

/** Nets to fold: some of a cube, a cuboid, a triangular prism and a square pyramid, and some that are not nets. */
export const NETS: Record<string, { name: string; base: NetFace; makes: string; isNet: boolean; shift?: [number, number] }> = {
  cross: {
    name: 'cube net: a cross',
    makes: 'cube',
    isNet: true,
    base: sq([
      { edge: 'left', angle: 90, face: sq() },
      { edge: 'right', angle: 90, face: sq() },
      { edge: 'top', angle: 90, face: sq() },
      { edge: 'bottom', angle: 90, face: sq([{ edge: 'bottom', angle: 90, face: sq() }]) },
    ]),
  },
  stairs: {
    name: 'cube net: steps',
    makes: 'cube',
    isNet: true,
    base: sq([
      { edge: 'left', angle: 90, face: sq([{ edge: 'top', angle: 90, face: sq() }]) },
      { edge: 'right', angle: 90, face: sq([{ edge: 'bottom', angle: 90, face: sq([{ edge: 'right', angle: 90, face: sq() }]) }]) },
    ]),
  },
  tshape: {
    name: 'cube net: 1-4-1',
    makes: 'cube',
    isNet: true,
    base: sq([
      { edge: 'left', angle: 90, face: sq([{ edge: 'top', angle: 90, face: sq() }]) },
      { edge: 'right', angle: 90, face: sq([{ edge: 'right', angle: 90, face: sq([{ edge: 'bottom', angle: 90, face: sq() }]) }]) },
    ]),
  },
  row: {
    name: 'not a net: a long row',
    makes: 'nothing: faces overlap',
    isNet: false,
    base: sq([
      { edge: 'left', angle: 90, face: sq([{ edge: 'left', angle: 90, face: sq() }]) },
      { edge: 'right', angle: 90, face: sq([{ edge: 'right', angle: 90, face: sq([{ edge: 'right', angle: 90, face: sq() }]) }]) },
    ]),
  },
  block: {
    name: 'not a net: a 2 by 3 block',
    makes: 'nothing: it cannot close',
    isNet: false,
    base: sq([
      { edge: 'right', angle: 90, face: sq([{ edge: 'right', angle: 90, face: sq() }]) },
      { edge: 'bottom', angle: 90, face: sq([{ edge: 'right', angle: 90, face: sq([{ edge: 'right', angle: 90, face: sq() }]) }]) },
    ]),
  },
  cuboid: {
    name: 'cuboid net',
    makes: 'cuboid',
    isNet: true,
    base: {
      w: 4.4,
      h: 2.6,
      kids: [
        { edge: 'left', angle: 90, face: { w: 1.6, h: 2.6 } },
        { edge: 'right', angle: 90, face: { w: 1.6, h: 2.6 } },
        { edge: 'top', angle: 90, face: { w: 4.4, h: 1.6 } },
        { edge: 'bottom', angle: 90, face: { w: 4.4, h: 1.6, kids: [{ edge: 'bottom', angle: 90, face: { w: 4.4, h: 2.6 } }] } },
      ],
    },
  },
  prism: {
    name: 'triangular prism net',
    makes: 'triangular prism',
    isNet: true,
    base: {
      w: 3,
      h: 4.6,
      kids: [
        { edge: 'left', angle: 120, face: { w: 3, h: 4.6 } },
        { edge: 'right', angle: 120, face: { w: 3, h: 4.6 } },
        { edge: 'top', angle: 90, face: { w: 3, h: 2.6, tri: true } },
        { edge: 'bottom', angle: 90, face: { w: 3, h: 2.6, tri: true } },
      ],
    },
  },
  pyramid: {
    name: 'square pyramid net',
    makes: 'square pyramid',
    isNet: true,
    base: {
      w: 3,
      h: 3,
      kids: [
        { edge: 'left', angle: 125.26, face: { w: 2.6, h: 3, tri: true } },
        { edge: 'right', angle: 125.26, face: { w: 2.6, h: 3, tri: true } },
        { edge: 'top', angle: 125.26, face: { w: 3, h: 2.6, tri: true } },
        { edge: 'bottom', angle: 125.26, face: { w: 3, h: 2.6, tri: true } },
      ],
    },
  },
}

/** Fold a net in 3D: drag the slider or press fold, and watch the solid close up (4B pp. 99–101). */
export function NetFold({ nets, ask }: { nets: string[]; ask?: boolean }) {
  const [which, setWhich] = useState(nets[0])
  const [t, setT] = useState(0)
  const [spin, setSpin] = useState(-30)
  const [guess, setGuess] = useState<boolean | null>(null)
  const net = NETS[which]
  const run = (to: number) => {
    const start = t
    const t0 = performance.now()
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 1400)
      setT(start + (to - start) * p)
      if (p < 1) requestAnimationFrame(step)
      else if (to === 1) sfx.yes()
    }
    requestAnimationFrame(step)
  }
  const pick = (k: string) => (setWhich(k), setT(0), setGuess(null))
  return (
    <Act more={<ActMore at={nets.indexOf(which)} pages={() => { const nf = (f: NetFace): number => 1 + (f.kids ?? []).reduce((s, k) => s + nf(k.face), 0); const n = nf(net.base); return taskPages({ task: <>Will this net fold into a solid? It is {net.name}.</>, lines: [`Count the faces: ${n} || a cube needs 6 faces`, n === 6 ? `6 faces || the right number for a cube` : `${n} faces || ${n < 6 ? 'too few' : 'too many'} for a cube`, net.isNet ? `Fold each flap up along its edge || no two faces land on the same side` : `Fold the flaps up || ${net.name.includes('row') ? 'the ends overlap and one side stays open' : 'two faces land on the same side, so one side stays open'}`, net.isNet ? `It closes up into a *${net.makes}* || every side is covered once` : `It does *not* fold into a closed solid || not a net`], answer: net.isNet ? `yes, a ${net.makes}` : 'no', check: [`Press fold and watch || ${net.isNet ? 'every edge meets another edge' : 'there is a gap or an overlap'}`] }) }} />}
      tag="nets"
      scene="paper"
      prompt={
        ask && guess === null ? (
          <>Before you fold: will this make a solid? Choose, then fold it and see.</>
        ) : (
          <>
            Cut along some edges, open a solid out flat, and you get a <b>net</b>. Fold it back up: <b>{net.makes}</b>.
          </>
        )
      }
      status={ask && guess !== null && t > 0.98 ? <Feedback state={guess === net.isNet ? 'right' : 'wrong'} right={net.isNet ? 'Yes, it folds into a closed solid.' : 'Right: it does not close. Faces overlap or leave a gap.'} wrong={net.isNet ? 'It does fold up! Every face found its place.' : 'Look: it does not close up.'} /> : undefined}
      tools={
        <>
          {ask && guess === null ? (
            <>
              <Btn tone="go" onClick={() => setGuess(true)}>
                it is a net
              </Btn>
              <Btn tone="warn" onClick={() => setGuess(false)}>
                not a net
              </Btn>
            </>
          ) : (
            <>
              <Btn tone="go" onClick={() => run(1)}>
                fold
              </Btn>
              <Btn onClick={() => run(0)}>unfold</Btn>
            </>
          )}
          <Btn onClick={() => setSpin(spin - 30)}>turn ↺</Btn>
          {nets.length > 1 &&
            nets.map((k, i) => (
              <Btn key={k} tone={k === which ? 'blue' : 'plain'} onClick={() => pick(k)}>
                {i + 1}
              </Btn>
            ))}
        </>
      }
    >
      <div className="p4-netwrap">
        <div className="p4-netstage" style={{ transform: `rotateX(58deg) rotateZ(${spin}deg)` }}>
          <div className="p4-netroot" style={{ width: `${net.base.w}em`, height: `${net.base.h}em` }}>
            <NetPiece face={net.base} t={t} />
          </div>
        </div>
        <input className="p4-slider" type="range" min={0} max={100} value={Math.round(t * 100)} onChange={(e) => setT(Number(e.target.value) / 100)} onClick={(e) => e.stopPropagation()} disabled={ask && guess === null} />
      </div>
    </Act>
  )
}

/** A flat net, drawn, for “which is a net of…?” questions. */
export function NetFlat({ net, size = 1 }: { net: string; size?: number }) {
  return (
    <div className="p4-netflat" style={{ fontSize: `${size * 0.6}em` }}>
      <div className="p4-netroot" style={{ width: `${NETS[net].base.w}em`, height: `${NETS[net].base.h}em` }}>
        <NetPiece face={NETS[net].base} t={0} />
      </div>
    </div>
  )
}

// ===========================================================================
// Symmetry (4B Chapter 14)
// ===========================================================================

/** A cell on a square grid: a whole square, or half of one cut corner to corner. */
export type SCell = [number, number] | [number, number, 'tl' | 'tr' | 'bl' | 'br']

const triPts = (x: number, y: number, c: string, u: number) => {
  const [x0, y0, x1, y1] = [x * u, y * u, x * u + u, y * u + u]
  const p = c === 'tl' ? [[x0, y0], [x1, y0], [x0, y1]] : c === 'tr' ? [[x0, y0], [x1, y0], [x1, y1]] : c === 'bl' ? [[x0, y0], [x0, y1], [x1, y1]] : [[x1, y0], [x1, y1], [x0, y1]]
  return p.map((q) => q.join(',')).join(' ')
}

/** Mirror cells in a vertical line x = at or a horizontal line y = at (grid lines, may be halves). */
export function mirror(cells: SCell[], axis: 'v' | 'h', at: number): SCell[] {
  const flipV: Record<string, 'tl' | 'tr' | 'bl' | 'br'> = { tl: 'tr', tr: 'tl', bl: 'br', br: 'bl' }
  const flipH: Record<string, 'tl' | 'tr' | 'bl' | 'br'> = { tl: 'bl', bl: 'tl', tr: 'br', br: 'tr' }
  return cells.map((c) => {
    const [x, y] = c
    const nx = axis === 'v' ? 2 * at - x - 1 : x
    const ny = axis === 'h' ? 2 * at - y - 1 : y
    return c.length === 3 ? [nx, ny, (axis === 'v' ? flipV : flipH)[c[2]]] : [nx, ny]
  })
}
const cellKey = (c: SCell) => c.join(',')
export function isSymmetric(cells: SCell[], axis: 'v' | 'h', at: number) {
  const a = new Set(cells.map(cellKey))
  const m = mirror(cells, axis, at)
  return m.length === a.size && m.every((c) => a.has(cellKey(c)))
}

/** A figure of cells on a square grid, with optional dashed lines. */
export function CellFig({ cells, cols, rows, colour = '#ff8cb6', lines = [], size = 1, grid = true, faded }: { cells: SCell[]; cols: number; rows: number; colour?: string; lines?: { axis: 'v' | 'h' | 'd' | 'a'; at?: number; colour?: string }[]; size?: number; grid?: boolean; faded?: SCell[] }) {
  const u = 30
  return (
    <svg className="p4-cellfig" viewBox={`-6 -6 ${cols * u + 12} ${rows * u + 12}`} style={{ width: `${cols * 1.7 * size}em` }}>
      {faded?.map((c, i) => (c.length === 2 ? <rect key={`f${i}`} x={c[0] * u} y={c[1] * u} width={u} height={u} fill="#ffe0ec" /> : <polygon key={`f${i}`} points={triPts(c[0], c[1], c[2], u)} fill="#ffe0ec" />))}
      {cells.map((c, i) => (c.length === 2 ? <rect key={i} x={c[0] * u} y={c[1] * u} width={u} height={u} fill={colour} /> : <polygon key={i} points={triPts(c[0], c[1], c[2], u)} fill={colour} />))}
      {grid && [...Array(cols + 1).keys()].map((i) => <line key={`v${i}`} x1={i * u} y1="0" x2={i * u} y2={rows * u} stroke="#9aa3b5" strokeWidth="1" />)}
      {grid && [...Array(rows + 1).keys()].map((i) => <line key={`h${i}`} x1="0" y1={i * u} x2={cols * u} y2={i * u} stroke="#9aa3b5" strokeWidth="1" />)}
      {lines.map((l, i) =>
        l.axis === 'v' ? (
          <line key={`l${i}`} x1={l.at! * u} y1={-6} x2={l.at! * u} y2={rows * u + 6} stroke={l.colour ?? '#c2261f'} strokeWidth="3.2" strokeDasharray="9 6" />
        ) : l.axis === 'h' ? (
          <line key={`l${i}`} x1={-6} y1={l.at! * u} x2={cols * u + 6} y2={l.at! * u} stroke={l.colour ?? '#c2261f'} strokeWidth="3.2" strokeDasharray="9 6" />
        ) : l.axis === 'd' ? (
          <line key={`l${i}`} x1={0} y1={0} x2={cols * u} y2={rows * u} stroke={l.colour ?? '#c2261f'} strokeWidth="3.2" strokeDasharray="9 6" />
        ) : (
          <line key={`l${i}`} x1={cols * u} y1={0} x2={0} y2={rows * u} stroke={l.colour ?? '#c2261f'} strokeWidth="3.2" strokeDasharray="9 6" />
        ),
      )}
    </svg>
  )
}

/** Fold along the dashed line: do the two halves fit exactly? (4B pp. 106–107). */
export function FoldTest({ figs }: { figs: { name: string; cells: SCell[]; cols: number; rows: number; axis: 'v' | 'h'; at: number }[] }) {
  const [i, setI] = useState(0)
  const [folded, setFolded] = useState(false)
  const [guess, setGuess] = useState<boolean | null>(null)
  const f = figs[i]
  const u = 30
  const sym = isSymmetric(f.cells, f.axis, f.at)
  const W = f.cols * u + 12
  const H = f.rows * u + 12
  const lx = f.at * u + 6
  const svg = (colour: string, part: 'a' | 'b') => {
    const keep = f.cells.filter((c) => {
      const mid = f.axis === 'v' ? c[0] + 0.5 : c[1] + 0.5
      return part === 'a' ? mid < f.at : mid > f.at
    })
    const straddle = f.cells.filter((c) => (f.axis === 'v' ? c[0] + 0.5 : c[1] + 0.5) === f.at)
    return (
      <svg viewBox={`-6 -6 ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
        {[...keep, ...straddle].map((c, k) => (c.length === 2 ? <rect key={k} x={c[0] * u} y={c[1] * u} width={u} height={u} fill={colour} /> : <polygon key={k} points={triPts(c[0], c[1], c[2], u)} fill={colour} />))}
      </svg>
    )
  }
  const pc = (lx / (f.axis === 'v' ? W : H)) * 100
  const clipA = f.axis === 'v' ? `inset(0 ${100 - pc}% 0 0)` : `inset(0 0 ${100 - pc}% 0)`
  const clipB = f.axis === 'v' ? `inset(0 0 0 ${pc}%)` : `inset(${pc}% 0 0 0)`
  return (
    <Act more={<ActMore at={i} pages={() => taskPages({ task: <>Is the dashed line a line of symmetry of the {f.name}?</>, lines: [`Fold along the dashed ${f.axis === 'v' ? 'up-down' : 'across'} line || one half lands on the other`, `Each square on one side must land on a square the same distance away on the other side || mirror image`, `${f.cells.length} squares shaded || check each one has a partner`, sym ? `Every square has a partner || the halves fit exactly: *yes*` : `Some squares have no partner || the halves do not fit: *no*`], answer: sym ? 'yes' : 'no', check: [`Fold it on screen || ${sym ? 'no colour sticks out' : 'some colour sticks out'}`] })} />}
      tag="fold to test"
      scene="paper"
      prompt={guess === null ? <>Is the dashed line a <b>line of symmetry</b> of the {f.name}? Guess, then fold.</> : <>Fold along the line. Do the two halves fit exactly?</>}
      status={guess !== null && folded ? <Feedback state={guess === sym ? 'right' : 'wrong'} right={sym ? 'Yes: the halves fit exactly. It is a line of symmetry.' : 'Right: the halves do not match, so it is not a line of symmetry.'} wrong={sym ? 'They do fit exactly! It is a line of symmetry.' : 'Look: the halves do not match.'} /> : undefined}
      tools={
        <>
          {guess === null ? (
            <>
              <Btn tone="go" onClick={() => setGuess(true)}>
                it is
              </Btn>
              <Btn tone="warn" onClick={() => setGuess(false)}>
                it is not
              </Btn>
            </>
          ) : (
            <Btn tone="blue" onClick={() => (setFolded(!folded), sfx.whoosh())}>
              {folded ? 'unfold' : 'fold'}
            </Btn>
          )}
          {figs.length > 1 && (
            <Btn tone="pink" onClick={() => (setI((i + 1) % figs.length), setFolded(false), setGuess(null))}>
              next figure
            </Btn>
          )}
        </>
      }
    >
      <div className="p4-fold" style={{ width: `${(W / u) * 1.7}em`, aspectRatio: `${W} / ${H}` }}>
        <svg className="p4-fold-grid" viewBox={`-6 -6 ${W} ${H}`}>
          {[...Array(f.cols + 1).keys()].map((k) => (
            <line key={`v${k}`} x1={k * u} y1="0" x2={k * u} y2={f.rows * u} stroke="#cfd6e6" strokeWidth="1" />
          ))}
          {[...Array(f.rows + 1).keys()].map((k) => (
            <line key={`h${k}`} x1="0" y1={k * u} x2={f.cols * u} y2={k * u} stroke="#cfd6e6" strokeWidth="1" />
          ))}
        </svg>
        <div className="p4-fold-half" style={{ clipPath: clipB }}>
          {svg('#ff8cb6', 'b')}
        </div>
        <div className="p4-fold-half is-flap" style={{ clipPath: clipA, transformOrigin: f.axis === 'v' ? `${(lx / W) * 100}% 50%` : `50% ${(lx / H) * 100}%`, transform: folded ? (f.axis === 'v' ? 'rotateY(180deg)' : 'rotateX(180deg)') : 'none' }}>
          {svg('#3f81e8', 'a')}
        </div>
        <svg className="p4-fold-line" viewBox={`-6 -6 ${W} ${H}`}>
          {f.axis === 'v' ? <line x1={f.at * u} y1={-6} x2={f.at * u} y2={f.rows * u + 6} stroke="#c2261f" strokeWidth="3.2" strokeDasharray="9 6" /> : <line x1={-6} y1={f.at * u} x2={f.cols * u + 6} y2={f.at * u} stroke="#c2261f" strokeWidth="3.2" strokeDasharray="9 6" />}
        </svg>
      </div>
    </Act>
  )
}

/** Complete a symmetric figure: tap squares on the other side of the line (4B pp. 108–109). */
export function SymComplete({ cells, cols, rows, axis, at, name = 'figure' }: { cells: [number, number][]; cols: number; rows: number; axis: 'v' | 'h'; at: number; name?: string }) {
  const [on, setOn] = useState<string[]>([])
  const chk = useCheck()
  const target = mirror(cells, axis, at).map(cellKey)
  const u = 30
  const toggle = (x: number, y: number) => {
    const side = axis === 'v' ? x + 0.5 > at : y + 0.5 > at
    if (!side) return
    const k = `${x},${y}`
    setOn(on.includes(k) ? on.filter((q) => q !== k) : [...on, k])
    chk.reset()
    sfx.tap(x + y)
  }
  const ok = on.length === target.length && target.every((k) => on.includes(k))
  return (
    <Act
      tag="complete the symmetric figure"
      more={
        <ActMore
          at={cells.length}
          pages={() => {
            const m = mirror(cells, axis, at)
            const d = (c: readonly unknown[]) => Math.abs(((axis === 'v' ? c[0] : c[1]) as number) + 0.5 - at)
            return taskPages({
              task: <>Complete the {name} so the dashed line is a line of symmetry.</>,
              lines: [`The line is ${axis === 'v' ? 'up and down' : 'across'} || each square is reflected ${axis === 'v' ? 'left ↔ right' : 'up ↔ down'}`, ...cells.slice(0, 6).map((c, i) => `${d(c)} square${d(c) === 1 ? '' : 's'} from the line → ${d(m[i])} on the other side || same distance, opposite side`), ...(cells.length > 6 ? [`… and the other ${cells.length - 6} squares the same way || ${m.length} squares in all`] : [])],
              check: ['Fold along the dashed line || both halves must fit exactly'],
            })
          }}
        />
      }
      scene="paper"
      prompt={
        <>
          The dashed line is a line of symmetry. Tap squares to complete the {name}. Each square goes the same distance from the line, on the other side.
        </>
      }
      status={<Feedback state={chk.v} right="Symmetric! Both halves fit exactly when folded." wrong="Not yet. Count the squares from the line on each side." />}
      tools={
        <>
          <Btn onClick={() => (setOn([]), chk.reset())}>clear</Btn>
          <Btn tone="go" onClick={() => chk.check(ok)}>
            check
          </Btn>
        </>
      }
    >
      <svg className="p4-cellfig" viewBox={`-6 -6 ${cols * u + 12} ${rows * u + 12}`} style={{ width: `${Math.min(34, cols * 2)}em` }}>
        {[...Array(cols * rows).keys()].map((k) => {
          const x = k % cols
          const y = Math.floor(k / cols)
          const given = cells.some((c) => c[0] === x && c[1] === y)
          const mine = on.includes(`${x},${y}`)
          return <rect key={k} x={x * u} y={y * u} width={u} height={u} fill={given ? '#3f81e8' : mine ? '#ff8cb6' : '#fff'} stroke="#9aa3b5" strokeWidth="1" style={{ cursor: 'pointer' }} onClick={(e) => (e.stopPropagation(), toggle(x, y))} />
        })}
        {axis === 'v' ? <line x1={at * u} y1={-6} x2={at * u} y2={rows * u + 6} stroke="#c2261f" strokeWidth="3.4" strokeDasharray="9 6" pointerEvents="none" /> : <line x1={-6} y1={at * u} x2={cols * u + 6} y2={at * u} stroke="#c2261f" strokeWidth="3.4" strokeDasharray="9 6" pointerEvents="none" />}
      </svg>
    </Act>
  )
}

/** A big letter or sign with a dashed line: is it a line of symmetry? */
export function GlyphLine({ text, axis, size = 8 }: { text: string; axis?: 'v' | 'h'; size?: number }) {
  return (
    <svg className="p4-glyph" viewBox="0 0 120 120" style={{ width: `${size}em` }}>
      <text x="60" y="62" textAnchor="middle" dominantBaseline="central" fontSize="96" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif" fill={INK}>
        {text}
      </text>
      {axis === 'v' && <line x1="60" y1="2" x2="60" y2="118" stroke="#c2261f" strokeWidth="3" strokeDasharray="8 6" />}
      {axis === 'h' && <line x1="2" y1="61" x2="118" y2="61" stroke="#c2261f" strokeWidth="3" strokeDasharray="8 6" />}
    </svg>
  )
}
