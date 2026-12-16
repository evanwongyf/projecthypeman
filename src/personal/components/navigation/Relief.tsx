import { useMemo, useState } from 'react'
import { Btn, Card, Pills, Slider, Stat, soft } from '../military/shared'
import { INDEX_EVERY, LEVELS, contour, height, toX, toY } from '../../lib/navigation/terrain'
import { MapSheet } from './Sheet'
import { POINTS } from '../../lib/navigation/sheet'

const BROWN = '#9a6b2f'

/** How a solid hill becomes a set of rings: flood it, and draw each waterline. */
export function ContourIdea({ color }: { color: string }) {
  const [level, setLevel] = useState(60)
  const [drawn, setDrawn] = useState<number[]>([])
  return (
    <Card
      title="Where contours come from"
      color={color}
      note="A contour is a line joining points of equal height — nothing more. If you ever lose confidence in what a pattern means, go back to this: flood the ground to that height and draw round the water."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <svg viewBox="0 0 220 150" className="w-full" style={{ background: 'var(--paper-2)', borderRadius: 'var(--radius)' }} role="img" aria-label="A hill flooded to a given height, seen from the side">
          <path d="M10 130 Q60 30 110 70 Q150 100 210 40 L210 130 Z" fill="#e4d8bd" stroke={BROWN} strokeWidth={2} />
          <rect x={10} y={130 - level * 0.62} width={200} height={level * 0.62} fill="#9ec9e8" opacity={0.72} style={{ transition: 'all 0.3s' }} />
          <line x1={10} y1={130 - level * 0.62} x2={210} y2={130 - level * 0.62} stroke="#2f6fb5" strokeWidth={2.5} style={{ transition: 'all 0.3s' }} />
          {drawn.map((d) => (
            <line key={d} x1={10} y1={130 - d * 0.62} x2={210} y2={130 - d * 0.62} stroke={BROWN} strokeWidth={1.4} opacity={0.6} strokeDasharray="4 3" />
          ))}
          <text x={14} y={130 - level * 0.62 - 6} fontSize={11} fontWeight={700} fill="#2f6fb5">
            {level} m
          </text>
        </svg>
        <svg viewBox="0 0 220 150" className="w-full" style={{ background: '#f3eddf', borderRadius: 'var(--radius)' }} role="img" aria-label="The same hill from above, with each waterline drawn as a contour">
          <ellipse cx={110} cy={75} rx={100} ry={64} fill="#e4d8bd" />
          {[...drawn, level].map((d) => (
            <ellipse key={d} cx={110 - d * 0.18} cy={75 - d * 0.1} rx={Math.max(6, 100 - d * 0.92)} ry={Math.max(4, 64 - d * 0.59)} fill="none" stroke={d === level ? '#2f6fb5' : BROWN} strokeWidth={d === level ? 2.5 : 1.4} style={{ transition: 'all 0.3s' }} />
          ))}
          <text x={110} y={79} textAnchor="middle" fontSize={10} fontWeight={700} fill={BROWN}>
            seen from above
          </text>
        </svg>
      </div>
      <Slider label="Flood level" value={level} min={0} max={140} step={20} onChange={setLevel} show={`${level} m`} />
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => setDrawn(drawn.includes(level) ? drawn : [...drawn, level])}>Draw this waterline</Btn>
        <Btn onClick={() => setDrawn([])} disabled={!drawn.length}>Clear</Btn>
        <Stat label="Lines drawn" value={drawn.length} tone={color} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        Two consequences fall straight out of the definition, and both are worth more than any list of rules. Contours <strong>never cross</strong>, because a point cannot be at two heights. And they <strong>close</strong>, eventually — if not on this sheet then on the next one.
      </p>
    </Card>
  )
}

const FORMS = [
  { id: 'hill', name: 'Hill', look: 'Closed rings, each inside the last, heights increasing inwards.', use: 'Named, numbered, and used as the reference everybody orients on. Also where you get seen from furthest away.' },
  { id: 'ridge', name: 'Ridge', look: 'Long parallel rings down both sides of a high line; the U or V of each contour points DOWNHILL, away from the high ground.', use: 'Fast going, dry, and a natural handrail. Also skyline: you walk a ridge and you are visible for kilometres.' },
  { id: 'valley', name: 'Valley', look: 'The same pattern inverted: each contour makes a V or U pointing UPHILL, towards the high ground. A stream in the crease confirms it.', use: 'Cover and a water source. Also the obvious line, which is why it gets watched.' },
  { id: 'spur', name: 'Spur', look: 'A finger of contours reaching out from high ground, pointing downhill, with lower ground on three sides.', use: 'A way off a feature that is not the steepest line, and a position with fields of view down two draws at once.' },
  { id: 'saddle', name: 'Saddle', look: 'Two sets of rings with an hourglass waist between them — high either side, lower in the middle, and lower still to front and rear.', use: 'The crossing place. Low enough to pass without climbing the peaks, which is exactly why a saddle is the first thing anyone covers.' },
  { id: 'depression', name: 'Depression', look: 'Closed rings like a hill, but with short ticks on the inside edge pointing into the hollow, and heights decreasing inwards.', use: 'Dead ground you can sit in. Without the ticks it reads identically to a hill — look for the ticks before you commit.' },
  { id: 'cliff', name: 'Cliff', look: 'Contours so close they merge into a single band, or a drawn cliff symbol with ticks on the downhill side.', use: 'Not passable, and a hard boundary on your route card. Where contours touch, the ground is vertical.' },
  { id: 'draw', name: 'Draw', look: 'A shallower, shorter valley with no floor to speak of — the Vs point uphill, but the pattern dies out before it reaches the crest.', use: 'A covered line up onto a feature, usually steep and usually overgrown.' },
]

/** Each landform drawn as contours and as a profile, with the one rule that separates it. */
export function LandformLab({ color }: { color: string }) {
  const [id, setId] = useState('hill')
  const f = FORMS.find((x) => x.id === id)!
  return (
    <Card
      title="Reading the shape"
      color={color}
      note="Six of these eight are told apart by which way a V points and whether the heights go up or down inwards. Get those two habits and the rest is vocabulary."
    >
      <div className="flex flex-wrap gap-1.5">
        {FORMS.map((x) => (
          <Btn key={x.id} onClick={() => setId(x.id)} active={id === x.id}>
            {x.name}
          </Btn>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[var(--radius)] p-2" style={{ background: '#f3eddf' }}>
          <p className="eyebrow mb-1">As contours</p>
          <FormContours id={id} />
        </div>
        <div className="rounded-[var(--radius)] p-2" style={{ background: 'var(--paper-2)' }}>
          <p className="eyebrow mb-1">In profile</p>
          <FormProfile id={id} />
        </div>
      </div>
      <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: color, borderLeftWidth: 5, background: 'var(--paper-2)' }}>
        <p className="text-sm font-bold">{f.name}</p>
        <p className="text-xs leading-relaxed">
          <strong>On the paper.</strong> {f.look}
        </p>
        <p className="mt-1 text-xs leading-relaxed" style={soft}>
          <strong>What it means to you.</strong> {f.use}
        </p>
      </div>
    </Card>
  )
}

function FormContours({ id }: { id: string }) {
  const rings = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => <path key={i} d={fn(i)} fill="none" stroke={BROWN} strokeWidth={i === n - 1 ? 2.2 : 1.3} />)
  const ticks = (cx: number, cy: number, r: number) =>
    Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2
      return <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r * 0.66} x2={cx + Math.cos(a) * (r - 7)} y2={cy + Math.sin(a) * (r - 7) * 0.66} stroke={BROWN} strokeWidth={1.4} />
    })
  return (
    <svg viewBox="0 0 220 150" className="w-full" role="img" aria-label={`${id} drawn as contours`}>
      {id === 'hill' && (
        <>
          {rings(5, (i) => `M${110 - (74 - i * 15)} 75 a${74 - i * 15} ${48 - i * 10} 0 1 0 ${(74 - i * 15) * 2} 0 a${74 - i * 15} ${48 - i * 10} 0 1 0 ${-(74 - i * 15) * 2} 0`)}
          <text x={110} y={79} textAnchor="middle" fontSize={11} fontWeight={700} fill={BROWN}>160</text>
          <text x={110} y={132} textAnchor="middle" fontSize={10} fill={BROWN}>60</text>
        </>
      )}
      {id === 'depression' && (
        <>
          {rings(4, (i) => `M${110 - (70 - i * 17)} 75 a${70 - i * 17} ${46 - i * 11} 0 1 0 ${(70 - i * 17) * 2} 0 a${70 - i * 17} ${46 - i * 11} 0 1 0 ${-(70 - i * 17) * 2} 0`)}
          {ticks(110, 75, 70)}
          {ticks(110, 75, 53)}
          <text x={110} y={79} textAnchor="middle" fontSize={11} fontWeight={700} fill={BROWN}>40</text>
          <text x={110} y={132} textAnchor="middle" fontSize={10} fill={BROWN}>100</text>
        </>
      )}
      {id === 'ridge' && rings(5, (i) => `M${20 + i * 6} 20 Q110 ${58 + i * 11} ${200 - i * 6} 20`)}
      {id === 'ridge' && rings(5, (i) => `M${20 + i * 6} 130 Q110 ${92 - i * 11} ${200 - i * 6} 130`)}
      {id === 'valley' && rings(5, (i) => `M${10} ${26 + i * 22} Q110 ${-20 + i * 22} 210 ${26 + i * 22}`)}
      {id === 'draw' && rings(4, (i) => `M${40} ${34 + i * 26} Q110 ${6 + i * 24} 180 ${34 + i * 26}`)}
      {id === 'spur' && rings(5, (i) => `M${8} ${24 + i * 10} Q${100 + i * 16} ${40 + i * 13} ${196} ${120 - i * 8}`)}
      {id === 'saddle' && (
        <>
          {rings(4, (i) => `M${48 - (36 - i * 9)} 46 a${36 - i * 9} ${30 - i * 7} 0 1 0 ${(36 - i * 9) * 2} 0 a${36 - i * 9} ${30 - i * 7} 0 1 0 ${-(36 - i * 9) * 2} 0`)}
          {rings(4, (i) => `M${172 - (36 - i * 9)} 104 a${36 - i * 9} ${30 - i * 7} 0 1 0 ${(36 - i * 9) * 2} 0 a${36 - i * 9} ${30 - i * 7} 0 1 0 ${-(36 - i * 9) * 2} 0`)}
          <path d="M70 72 Q110 90 150 88" fill="none" stroke={BROWN} strokeWidth={1.2} strokeDasharray="4 3" />
          <text x={110} y={110} textAnchor="middle" fontSize={10} fontWeight={700} fill={BROWN}>the waist</text>
        </>
      )}
      {id === 'cliff' && (
        <>
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M20 ${54 + i * 2.4} Q110 ${34 + i * 2.4} 200 ${58 + i * 2.4}`} fill="none" stroke={BROWN} strokeWidth={1.6} />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <line key={i} x1={24 + i * 11} y1={72} x2={24 + i * 11} y2={86} stroke={BROWN} strokeWidth={1.6} />
          ))}
          <text x={110} y={112} textAnchor="middle" fontSize={10} fill={BROWN}>ticks on the downhill side</text>
        </>
      )}
      {(id === 'valley' || id === 'draw') && (
        <g>
          <path d="M110 148 L110 96" stroke="#c0392b" strokeWidth={2} markerEnd="" />
          <path d="M110 92 l-6 12 12 0 Z" fill="#c0392b" />
          <text x={116} y={140} fontSize={10} fontWeight={700} fill="#c0392b">V points UPHILL</text>
        </g>
      )}
      {(id === 'ridge' || id === 'spur') && (
        <g>
          <path d="M110 58 L110 110" stroke="#c0392b" strokeWidth={2} />
          <path d="M110 114 l-6 -12 12 0 Z" fill="#c0392b" />
          <text x={116} y={30} fontSize={10} fontWeight={700} fill="#c0392b">V points DOWNHILL</text>
        </g>
      )}
    </svg>
  )
}

function FormProfile({ id }: { id: string }) {
  const d: Record<string, string> = {
    hill: 'M10 120 Q110 14 210 120',
    depression: 'M10 48 Q60 44 80 92 Q110 120 140 92 Q160 44 210 48',
    ridge: 'M10 120 Q60 40 110 36 Q160 40 210 120',
    valley: 'M10 30 Q60 50 110 112 Q160 50 210 30',
    draw: 'M10 54 Q60 62 110 96 Q160 62 210 54',
    spur: 'M10 36 Q70 44 120 78 Q170 104 210 118',
    saddle: 'M10 110 Q46 26 80 40 Q110 78 140 40 Q174 26 210 110',
    cliff: 'M10 118 L96 112 L104 36 L210 28',
  }
  return (
    <svg viewBox="0 0 220 150" className="w-full" role="img" aria-label={`${id} in profile`}>
      <path d={`${d[id]} L210 142 L10 142 Z`} fill="#e4d8bd" stroke={BROWN} strokeWidth={2} />
      <line x1={10} y1={142} x2={210} y2={142} stroke="var(--line)" strokeWidth={1} />
      <text x={110} y={14} textAnchor="middle" fontSize={9} fill="var(--ink-soft)">as you would see it, standing off to one side</text>
    </svg>
  )
}

/** Cut a section through the real sheet: the bridge between rings and ground. */
export function ProfileCutter({ color }: { color: string }) {
  const [a, setA] = useState<[number, number]>([61.0, 36.2])
  const [b, setB] = useState<[number, number]>([65.2, 32.0])
  const [next, setNext] = useState<'a' | 'b'>('a')
  const [vx, setVx] = useState(3)

  const samples = useMemo(() => {
    const n = 180
    return Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n
      const e = a[0] + (b[0] - a[0]) * t
      const nn = a[1] + (b[1] - a[1]) * t
      return { t, h: height(e, nn) }
    })
  }, [a, b])
  const dist = Math.hypot(b[0] - a[0], b[1] - a[1])
  const maxH = Math.max(...samples.map((s) => s.h), 10)
  const minH = Math.min(...samples.map((s) => s.h), 0)

  // Is B visible from A? Walk the line of sight and look for ground above it.
  const los = useMemo(() => {
    const hA = Math.max(samples[0].h, 0) + 1.7
    const hB = Math.max(samples[samples.length - 1].h, 0) + 1.7
    let blockedAt: number | null = null
    for (const s of samples.slice(1, -1)) {
      const sight = hA + (hB - hA) * s.t
      if (s.h > sight) { blockedAt = s.t; break }
    }
    return { hA, hB, blockedAt }
  }, [samples])

  const Y = (h: number) => 150 - ((h - minH) / (maxH - minH || 1)) * 110 * (vx / 3)
  const X = (t: number) => 14 + t * 430

  return (
    <Card
      title="Cutting a section"
      color={color}
      note="This is the single exercise that turns contour reading from recall into sight. Cut a line, look at the profile, then look back at the rings and see the profile in them."
    >
      <MapSheet
        height={300}
        layers={{ relief: true, water: true, vegetation: false, cultural: false, grid: true, labels: false, heights: true }}
        onPick={(pe, pn) => { if (next === 'a') { setA([pe, pn]); setNext('b') } else { setB([pe, pn]); setNext('a') } }}
        ariaLabel="Whole sheet; click to set each end of the section line"
      >
        <line x1={toX(a[0])} y1={toY(a[1])} x2={toX(b[0])} y2={toY(b[1])} stroke="#c0392b" strokeWidth={3} />
        <circle cx={toX(a[0])} cy={toY(a[1])} r={7} fill="#c0392b" stroke="#fff" strokeWidth={2} />
        <circle cx={toX(b[0])} cy={toY(b[1])} r={7} fill="#fff" stroke="#c0392b" strokeWidth={3} />
        <text x={toX(a[0])} y={toY(a[1]) - 12} textAnchor="middle" fontSize={14} fontWeight={700} fill="#c0392b" stroke="#f3eddf" strokeWidth={3} paintOrder="stroke">A</text>
        <text x={toX(b[0])} y={toY(b[1]) - 12} textAnchor="middle" fontSize={14} fontWeight={700} fill="#c0392b" stroke="#f3eddf" strokeWidth={3} paintOrder="stroke">B</text>
      </MapSheet>
      <svg viewBox="0 0 460 170" className="w-full" style={{ background: 'var(--paper-2)', borderRadius: 'var(--radius)' }} role="img" aria-label="Ground profile along the section line">
        <path d={`M${X(0)} ${Y(samples[0].h)} ${samples.map((s) => `L${X(s.t).toFixed(1)} ${Y(s.h).toFixed(1)}`).join(' ')} L${X(1)} 162 L${X(0)} 162 Z`} fill="#e4d8bd" stroke={BROWN} strokeWidth={2} />
        <path d={`M${X(0)} ${Y(0)} L${X(1)} ${Y(0)}`} stroke="#2f6fb5" strokeWidth={1.6} strokeDasharray="5 4" />
        <line x1={X(0)} y1={Y(los.hA)} x2={X(1)} y2={Y(los.hB)} stroke={los.blockedAt == null ? '#2f9e6e' : '#c0392b'} strokeWidth={2} strokeDasharray="6 4" />
        {los.blockedAt != null && (
          <g>
            <circle cx={X(los.blockedAt)} cy={Y(samples.find((s) => s.t >= los.blockedAt!)!.h)} r={5} fill="#c0392b" />
            <rect x={X(los.blockedAt)} y={10} width={X(1) - X(los.blockedAt)} height={152} fill="#c0392b" opacity={0.07} />
            <text x={X(los.blockedAt) + 6} y={158} fontSize={10} fontWeight={700} fill="#c0392b">dead ground from A</text>
          </g>
        )}
        <text x={X(0)} y={Y(samples[0].h) - 8} fontSize={12} fontWeight={700} fill="#c0392b">A</text>
        <text x={X(1) - 8} y={Y(samples[samples.length - 1].h) - 8} fontSize={12} fontWeight={700} fill="#c0392b">B</text>
        <text x={14} y={14} fontSize={9} fill="var(--ink-soft)">vertical exaggeration ×{vx}</text>
      </svg>
      <div className="flex flex-wrap items-center gap-2">
        <Slider label="Vertical exaggeration" value={vx} min={1} max={8} step={1} onChange={setVx} show={`×${vx}`} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Stat label="Section length" value={`${dist.toFixed(2)} km`} />
        <Stat label="Highest on the line" value={`${Math.round(maxH)} m`} />
        <Stat label="Climb A to B" value={`${Math.round(Math.max(samples[samples.length - 1].h, 0) - Math.max(samples[0].h, 0))} m`} />
        <Stat label="B visible from A" value={los.blockedAt == null ? 'Yes' : 'No'} tone={los.blockedAt == null ? '#2f9e6e' : '#d9534f'} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        The dashed line is the line of sight from head height at A to head height at B. Where the ground pushes above it, B is in <strong>dead ground</strong> — you cannot see it, and it cannot see you. Every intervisibility question in the field is this picture, drawn or imagined.
      </p>
    </Card>
  )
}

/** Slope from the spacing of the lines, which is the only thing spacing ever means. */
export function SlopeLab({ color }: { color: string }) {
  const [spacing, setSpacing] = useState(140)
  const interval = 20
  const grad = interval / spacing
  const deg = (Math.atan(grad) * 180) / Math.PI
  const band = deg < 3 ? 'Flat. You will not feel it.' : deg < 8 ? 'Gentle. Normal walking pace, no hands.' : deg < 17 ? 'Moderate. You will slow and you will notice the pack.' : deg < 27 ? 'Steep. Switchbacks, and hands on the way down.' : 'Very steep to impassable. Plan round it, not up it.'
  return (
    <Card
      title="Slope from the spacing"
      color={color}
      note="Contours close together means steep; far apart means gentle. That is the whole rule, and it only works if you know the interval — which is why the contour interval note sits in the margin."
    >
      <svg viewBox="0 0 300 150" className="w-full" style={{ background: '#f3eddf', borderRadius: 'var(--radius)', maxHeight: 200 }} role="img" aria-label="Contour spacing and the slope it means">
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1={20 + i * (spacing / 5)} y1={14} x2={20 + i * (spacing / 5)} y2={76} stroke={BROWN} strokeWidth={i % 5 === 0 ? 2.4 : 1.4} style={{ transition: 'all 0.2s' }} />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <text key={i} x={20 + i * (spacing / 5)} y={88} textAnchor="middle" fontSize={9} fill={BROWN}>
            {80 + i * interval}
          </text>
        ))}
        <g transform="translate(0,96)">
          <path d={`M20 48 L${20 + spacing * 0.8} ${48 - spacing * 0.8 * grad * 6} L${20 + spacing * 0.8} 48 Z`} fill="#e4d8bd" stroke={BROWN} strokeWidth={2} style={{ transition: 'all 0.2s' }} />
          <text x={24} y={44} fontSize={10} fill="var(--ink-soft)">the ground</text>
        </g>
      </svg>
      <Slider label="Spacing between contours on the paper" value={spacing} min={20} max={260} step={10} onChange={setSpacing} show={spacing < 50 ? 'very close' : spacing < 120 ? 'close' : 'wide'} />
      <div className="flex flex-wrap gap-2">
        <Stat label="Interval" value={`${interval} m`} />
        <Stat label="Gradient" value={`1 in ${Math.round(1 / grad)}`} />
        <Stat label="Angle" value={`${deg.toFixed(1)}°`} tone={color} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>{band}</p>
      <p className="text-xs leading-relaxed" style={soft}>
        Index contours — every {INDEX_EVERY} m on this sheet — are drawn heavier and carry the figure, so you can count height without counting every line. The figure is written so its top faces uphill, which means you can read which way the ground rises from the label alone.
      </p>
    </Card>
  )
}

/** Name the landform, from the real sheet. */
const SPOTS: { at: [number, number]; form: string; why: string }[] = [
  { at: [61.8, 34.6], form: 'Hill', why: 'Closed rings with the trig point and 168 at the centre; heights rise inwards.' },
  { at: [62.8, 35.5], form: 'Ridge', why: 'Long parallel lines along a high line running south-west to north-east, Vs pointing away from the crest.' },
  { at: [62.4, 33.1], form: 'Valley', why: 'Contours bending into Vs that point uphill, with a stream in the crease.' },
  { at: [63.2, 33.6], form: 'Saddle', why: 'Between the Tinggi mass and the ridge: lower than both, higher than the ground either side.' },
  { at: [64.3, 32.4], form: 'Hill', why: 'The second summit, Bukit Kechil at 133.' },
  { at: [62.6, 35.7], form: 'Cliff', why: 'Contours merged into a band with ticks on the downhill side.' },
]
const FORM_NAMES = ['Hill', 'Ridge', 'Valley', 'Saddle', 'Spur', 'Depression', 'Cliff']

export function LandformDrill({ color }: { color: string }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState({ right: 0, asked: 0 })
  const spot = SPOTS[i % SPOTS.length]
  const win = [spot.at[0] - 1.0, spot.at[1] - 0.75, spot.at[0] + 1.0, spot.at[1] + 0.75] as [number, number, number, number]
  return (
    <Card title="Name the landform" color={color} note="Contours only. No labels, no symbols, no colour to lean on — which is the condition you read a map in at four in the morning.">
      <div className="flex flex-wrap gap-2">
        <Stat label="Correct" value={`${score.right} / ${score.asked}`} tone={color} />
        <Btn onClick={() => { setI(i + 1); setPicked(null) }}>Next</Btn>
      </div>
      <MapSheet window={win} height={240} layers={{ relief: true, grid: false, labels: false, heights: false, water: false, vegetation: false, cultural: false }} ariaLabel="Contours only">
        <circle cx={toX(spot.at[0])} cy={toY(spot.at[1])} r={26} fill="none" stroke="#c0392b" strokeWidth={3} />
      </MapSheet>
      <div className="flex flex-wrap gap-1.5">
        {FORM_NAMES.map((f) => (
          <Btn key={f} onClick={() => { if (picked) return; setPicked(f); setScore({ right: score.right + (f === spot.form ? 1 : 0), asked: score.asked + 1 }) }} active={picked === f} disabled={!!picked && picked !== f && f !== spot.form}>
            {f}
          </Btn>
        ))}
      </div>
      {picked && (
        <p className="text-xs leading-relaxed" style={{ color: picked === spot.form ? '#2f9e6e' : '#c0392b' }}>
          <strong>{spot.form}.</strong> <span style={soft}>{spot.why}</span>
        </p>
      )}
    </Card>
  )
}

/** The whole sheet with the contour layers peeled apart. */
export function ReliefLayers({ color }: { color: string }) {
  const [top, setTop] = useState(LEVELS.length)
  return (
    <Card title="The sheet, one layer at a time" color={color} note="Build the relief up from sea level and the structure of the ground arrives in the order the ground was built: coast, then the low bowl, then the two summits.">
      <MapSheet height={360} layers={{ relief: false, water: true, vegetation: false, cultural: false, grid: true, labels: false, heights: false }} ariaLabel="Relief built up contour by contour">
        <g fill="none" stroke={BROWN} strokeLinecap="round">
          {LEVELS.slice(0, top).map((lv) => (
            <g key={lv} strokeWidth={lv % INDEX_EVERY === 0 ? 2.4 : 1.2}>
              {contour(lv).map((s, k) => (
                <line key={k} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} />
              ))}
            </g>
          ))}
        </g>
        {top >= LEVELS.length &&
          POINTS.filter((p) => p.symbol === 'trig').map((p) => (
            <text key={p.id} x={toX(p.at[0])} y={toY(p.at[1])} textAnchor="middle" fontSize={14} fontWeight={700} fill={BROWN} stroke="#f3eddf" strokeWidth={3} paintOrder="stroke">
              {p.h}
            </text>
          ))}
      </MapSheet>
      <Slider label="Highest contour drawn" value={top} min={0} max={LEVELS.length} step={1} onChange={setTop} show={top ? `${LEVELS[top - 1]} m` : 'coast only'} />
      <div className="flex flex-wrap gap-2">
        <Pills value="x" options={[['x', `Interval ${LEVELS[1] - LEVELS[0]} m`]]} onChange={() => {}} label="Interval" />
        <Stat label="Lines drawn" value={top} tone={color} />
      </div>
    </Card>
  )
}
