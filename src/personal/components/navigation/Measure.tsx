import { useMemo, useState } from 'react'
import { Btn, Card, Pills, Slider, Stat, soft } from '../military/shared'
import { MapSheet, curve } from './Sheet'
import { toX, toY } from '../../lib/navigation/terrain'
import { LINES, POINTS, SHEET } from '../../lib/navigation/sheet'

const SQ = 'WR'

function figures(e: number, n: number, digits: 4 | 6 | 8) {
  const per = digits / 2
  const f = (v: number) => {
    const whole = Math.floor(v)
    const frac = v - whole
    const tail = Math.floor(frac * 10 ** (per - 2))
    return String(whole).padStart(2, '0') + (per > 2 ? String(tail).padStart(per - 2, '0') : '')
  }
  return `${f(e)} ${f(n)}`
}

/** Click a point; watch the reference get built one rule at a time. */
export function GridRefLab({ color }: { color: string }) {
  const [at, setAt] = useState<[number, number]>([63.47, 33.62])
  const [digits, setDigits] = useState<4 | 6 | 8>(6)
  const [step, setStep] = useState(4)
  const [e, n] = at
  const le = Math.floor(e)
  const ln = Math.floor(n)
  const te = Math.floor((e - le) * 10)
  const tn = Math.floor((n - ln) * 10)

  const steps = [
    { t: 'The point', d: 'Put your finger, or a pencil dot, on the feature. Everything after this is reading lines, not guessing.' },
    { t: 'The 100,000 m square', d: `Read the letters printed in the margin. On this sheet every reference begins ${SQ}.` },
    { t: 'Eastings first', d: `Find the first vertical grid line to the LEFT of the point. Read its large figures: ${String(le).padStart(2, '0')}. Never the line to the right.` },
    { t: 'Tenths east', d: `Estimate how far the point sits between that line and the next, in tenths: ${te}. That tenth is 100 m on the ground.` },
    { t: 'Northings second', d: `Now the first horizontal grid line BELOW the point: ${String(ln).padStart(2, '0')}. Never the one above.` },
    { t: 'Tenths north', d: `Tenths up from that line: ${tn}.` },
    { t: 'Read it out', d: `Eastings then northings, no gap, no decimal point: ${SQ} ${figures(e, n, digits)}.` },
  ]
  const shown = Math.min(step, steps.length - 1)

  return (
    <Card
      title="Giving a grid reference"
      color={color}
      note="Along the corridor, then up the stairs. Every reference in the army is eastings before northings, and the two mistakes that actually happen are taking the line on the wrong side and reversing the pair."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Pills
          value={String(digits) as '4' | '6' | '8'}
          options={[['4', '4-figure · 1 km'], ['6', '6-figure · 100 m'], ['8', '8-figure · 10 m']]}
          onChange={(v) => setDigits(Number(v) as 4 | 6 | 8)}
          label="Reference precision"
        />
      </div>
      <MapSheet
        window={[le - 1.2, ln - 1.0, le + 2.2, ln + 2.0]}
        height={320}
        onPick={(pe, pn) => { setAt([pe, pn]); setStep(6) }}
        ariaLabel="Map extract; click to place a point and read its grid reference"
      >
        {shown >= 2 && <line x1={toX(le)} y1={toY(ln - 1)} x2={toX(le)} y2={toY(ln + 2)} stroke="#c0392b" strokeWidth={4} />}
        {shown >= 4 && <line x1={toX(le - 1)} y1={toY(ln)} x2={toX(le + 2)} y2={toY(ln)} stroke="#c0392b" strokeWidth={4} />}
        {shown >= 3 && (
          <g>
            <line x1={toX(le)} y1={toY(n)} x2={toX(e)} y2={toY(n)} stroke="#c0392b" strokeWidth={2} strokeDasharray="6 4" />
            <text x={toX(le + (e - le) / 2)} y={toY(n) - 8} textAnchor="middle" fontSize={14} fontWeight={700} fill="#c0392b" stroke="#f3eddf" strokeWidth={3} paintOrder="stroke">
              ·{te}
            </text>
          </g>
        )}
        {shown >= 5 && (
          <g>
            <line x1={toX(e)} y1={toY(ln)} x2={toX(e)} y2={toY(n)} stroke="#c0392b" strokeWidth={2} strokeDasharray="6 4" />
            <text x={toX(e) + 10} y={toY(ln + (n - ln) / 2)} fontSize={14} fontWeight={700} fill="#c0392b" stroke="#f3eddf" strokeWidth={3} paintOrder="stroke">
              ·{tn}
            </text>
          </g>
        )}
        <circle cx={toX(e)} cy={toY(n)} r={7} fill="#c0392b" stroke="#fff" strokeWidth={2} />
      </MapSheet>
      <div className="flex flex-wrap items-center gap-2">
        <Btn onClick={() => setStep(Math.max(0, shown - 1))} disabled={shown === 0}>Back</Btn>
        <Btn onClick={() => setStep(Math.min(steps.length - 1, shown + 1))} disabled={shown === steps.length - 1}>Next</Btn>
        <Stat label="Reference" value={`${SQ} ${figures(e, n, digits)}`} tone={color} />
        <Stat label="Box on the ground" value={digits === 4 ? '1 km square' : digits === 6 ? '100 m square' : '10 m square'} />
      </div>
      <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
        <p className="text-xs font-bold">
          {shown + 1}. {steps[shown].t}
        </p>
        <p className="text-xs leading-relaxed" style={soft}>
          {steps[shown].d}
        </p>
      </div>
    </Card>
  )
}

/** The reverse: given the figures, find the ground. This is the half that gets skipped. */
const FIND = POINTS.filter((p) => p.label).slice(0, 10)

export function GridRefDrill({ color }: { color: string }) {
  const [i, setI] = useState(0)
  const [guess, setGuess] = useState<[number, number] | null>(null)
  const [score, setScore] = useState({ within: 0, asked: 0 })
  const target = FIND[i % FIND.length]
  const ref = `${SQ} ${figures(target.at[0], target.at[1], 6)}`
  const err = guess ? Math.hypot(guess[0] - target.at[0], guess[1] - target.at[1]) * 1000 : 0

  return (
    <Card
      title="Finding a point from a reference"
      color={color}
      note="Judge yourself against 100 m, not against the pixel. A six-figure reference only ever promises you a 100 m box — if you land inside it you read it correctly."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Stat label="Find" value={ref} tone={color} />
        <Stat label="Inside 100 m" value={`${score.within} / ${score.asked}`} />
        <Btn onClick={() => { setI(i + 1); setGuess(null) }}>New reference</Btn>
      </div>
      <MapSheet
        height={360}
        layers={{ relief: true, water: true, vegetation: true, cultural: true, grid: true, labels: false, heights: false }}
        onPick={guess ? undefined : (pe, pn) => { setGuess([pe, pn]); const d = Math.hypot(pe - target.at[0], pn - target.at[1]) * 1000; setScore({ within: score.within + (d <= 100 ? 1 : 0), asked: score.asked + 1 }) }}
        ariaLabel="Whole sheet; click where the given reference falls"
      >
        {guess && (
          <g>
            <circle cx={toX(target.at[0])} cy={toY(target.at[1])} r={10} fill="none" stroke="#2f9e6e" strokeWidth={3} />
            <circle cx={toX(guess[0])} cy={toY(guess[1])} r={6} fill="#c0392b" />
            <line x1={toX(guess[0])} y1={toY(guess[1])} x2={toX(target.at[0])} y2={toY(target.at[1])} stroke="#c0392b" strokeWidth={2} strokeDasharray="5 4" />
          </g>
        )}
      </MapSheet>
      {guess && (
        <p className="text-xs leading-relaxed" style={soft}>
          {err <= 100 ? 'Inside the box.' : 'Outside the box.'} You were <strong>{Math.round(err)} m</strong> from {target.label ?? 'the point'}
          {err > 400 ? '. An error that size is almost always a swapped pair — check you read eastings first.' : '.'}
        </p>
      )}
    </Card>
  )
}

/** Straight-line and curved-line measurement against the bar scale. */
const ROUTE = LINES.find((l) => l.id === 'main-1')!.pts

export function DistanceLab({ color }: { color: string }) {
  const [mode, setMode] = useState<'straight' | 'curved'>('straight')
  const [legs, setLegs] = useState(2)
  const [a, setA] = useState<[number, number]>([61.6, 35.1])
  const [b, setB] = useState<[number, number]>([63.6, 31.6])
  const [next, setNext] = useState<'a' | 'b'>('a')

  const straight = Math.hypot(b[0] - a[0], b[1] - a[1])
  const curved = useMemo(() => {
    let d = 0
    for (let i = 0; i < Math.min(legs, ROUTE.length - 1); i++) d += Math.hypot(ROUTE[i + 1][0] - ROUTE[i][0], ROUTE[i + 1][1] - ROUTE[i][1])
    return d
  }, [legs])
  const km = mode === 'straight' ? straight : curved
  const paperCm = (km * 1000 * 100) / SHEET.scale

  return (
    <Card
      title="Measuring distance"
      color={color}
      note="Both methods end the same way: lay what you measured against the bar scale and read the ground distance off. Never do the arithmetic in your head when a printed ruler is sitting in the margin."
    >
      <Pills
        value={mode}
        options={[['straight', 'Straight line'], ['curved', 'Curved route']]}
        onChange={(v) => { setMode(v); setNext('a') }}
        label="Measurement method"
      />
      {mode === 'straight' ? (
        <p className="text-xs leading-relaxed" style={soft}>
          Lay the straight edge of the protractor from one point to the other, mark both ends, then carry the marks to the bar scale. Click the map to move the ends.
        </p>
      ) : (
        <p className="text-xs leading-relaxed" style={soft}>
          A curved route is measured in straight pieces. Line the edge up with the first piece and tick where the route leaves it; pivot the edge about that tick onto the next piece; tick again; repeat to the end. The marks accumulate along the edge, and the total length of edge used is the route.
        </p>
      )}
      <MapSheet
        window={[60.6, 30.8, 64.6, 37.2]}
        height={360}
        layers={{ relief: true, water: true, vegetation: false, cultural: true, grid: true, labels: false, heights: false }}
        onPick={mode === 'straight' ? (pe, pn) => { if (next === 'a') { setA([pe, pn]); setNext('b') } else { setB([pe, pn]); setNext('a') } } : undefined}
        ariaLabel="Map extract with a measured line"
      >
        {mode === 'straight' ? (
          <g>
            <line x1={toX(a[0])} y1={toY(a[1])} x2={toX(b[0])} y2={toY(b[1])} stroke="#c0392b" strokeWidth={3} />
            <circle cx={toX(a[0])} cy={toY(a[1])} r={6} fill="#c0392b" />
            <circle cx={toX(b[0])} cy={toY(b[1])} r={6} fill="#c0392b" />
          </g>
        ) : (
          <g>
            <path d={curve(ROUTE)} fill="none" stroke="#c0392b" strokeWidth={2} strokeDasharray="4 4" opacity={0.5} />
            <path d={ROUTE.slice(0, legs + 1).map(([e, n], i) => `${i ? 'L' : 'M'}${toX(e)} ${toY(n)}`).join(' ')} fill="none" stroke="#c0392b" strokeWidth={4} />
            {ROUTE.slice(0, legs + 1).map(([e, n], i) => (
              <circle key={i} cx={toX(e)} cy={toY(n)} r={i === legs ? 7 : 5} fill={i === legs ? '#c0392b' : '#fff'} stroke="#c0392b" strokeWidth={2} />
            ))}
          </g>
        )}
      </MapSheet>
      {mode === 'curved' && <Slider label="Pivots ticked off" value={legs} min={1} max={ROUTE.length - 1} step={1} onChange={setLegs} show={`${legs}`} />}
      <div className="flex flex-wrap gap-2">
        <Stat label="On the paper" value={`${paperCm.toFixed(1)} cm`} />
        <Stat label="On the ground" value={`${km.toFixed(2)} km`} tone={color} />
        <Stat label="At a brisk 5 km/h" value={`${Math.round((km / 5) * 60)} min`} />
      </div>
      <BarScale measured={paperCm} />
    </Card>
  )
}

/** The bar scale itself, with the measured length laid against it. */
export function BarScale({ measured }: { measured?: number }) {
  // The sheet draws 100 SVG units per kilometre of ground, and 1 km of ground is
  // 100000/scale centimetres of paper, so one paper centimetre is this many units.
  const unitsPerCm = (100 * SHEET.scale) / 100_000
  const kms = 5
  const U = 86 // SVG units per kilometre on the bar itself
  return (
    <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
      <p className="eyebrow mb-1">Bar scale · 1:{SHEET.scale.toLocaleString('en-GB')}</p>
      <svg viewBox={`-${U + 24} -10 ${kms * U + U + 70} 104`} className="w-full" style={{ maxHeight: 150 }} role="img" aria-label="Bar scale in kilometres and metres">
        <g>
          {Array.from({ length: kms }, (_, i) => (
            <rect key={i} x={i * U} y={0} width={U} height={13} fill={i % 2 ? '#fff' : 'var(--ink)'} stroke="var(--ink)" strokeWidth={1.2} />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={`t${i}`} x={-U + (i * U) / 10} y={0} width={U / 10} height={13} fill={i % 2 ? 'var(--ink)' : '#fff'} stroke="var(--ink)" strokeWidth={0.7} />
          ))}
          {Array.from({ length: kms + 1 }, (_, i) => (
            <text key={`k${i}`} x={i * U} y={26} fontSize={10} textAnchor="middle" fill="var(--ink)" fontWeight={700}>
              {i}
            </text>
          ))}
          <text x={-U} y={26} fontSize={10} textAnchor="middle" fill="var(--ink)" fontWeight={700}>1</text>
          <text x={kms * U + 7} y={11} fontSize={10} fill="var(--ink)" fontWeight={700}>km</text>
        </g>
        <g transform="translate(0,40)">
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={(i * kms * U) / 10} y={0} width={(kms * U) / 10} height={11} fill={i % 2 ? '#fff' : 'var(--ink)'} stroke="var(--ink)" strokeWidth={0.9} />
          ))}
          {[0, 1000, 2000, 3000, 4000, 5000].map((m, i) => (
            <text key={m} x={(i * kms * U) / 5} y={23} fontSize={9} textAnchor="middle" fill="var(--ink)" fontWeight={700}>
              {m}
            </text>
          ))}
          <text x={kms * U + 7} y={9} fontSize={10} fill="var(--ink)" fontWeight={700}>m</text>
        </g>
        {measured != null && (
          <g>
            <rect x={0} y={74} width={Math.max(2, measured * unitsPerCm * (U / 100))} height={6} fill="#c0392b" rx={3} />
            <text x={Math.max(2, measured * unitsPerCm * (U / 100)) + 6} y={81} fontSize={9} fill="#c0392b" fontWeight={700}>
              what you measured
            </text>
          </g>
        )}
      </svg>
      <p className="mt-1 text-xs leading-relaxed" style={soft}>
        The left-hand unit is divided into tenths and sits <em>left</em> of the zero, so you lay your right-hand mark on a whole number and read the remainder back off the divided part. At 1:{SHEET.scale.toLocaleString('en-GB')}, 2 cm of paper is {(2 * SHEET.scale) / 100_000} km of ground.
      </p>
    </div>
  )
}

/** Scale arithmetic, both directions, with the trap stated. */
export function ScaleLab({ color }: { color: string }) {
  const [scale, setScale] = useState(SHEET.scale)
  const [paper, setPaper] = useState(2)
  const ground = (paper * scale) / 100_000
  return (
    <Card
      title="What the scale means"
      color={color}
      note="A larger-scale map has the smaller number. 1:25,000 shows more detail over less ground than 1:50,000 — it is the fraction that is larger, which is why the naming feels backwards."
    >
      <div className="flex flex-wrap gap-2">
        <Pills
          value={String(scale) as '25000' | '50000' | '100000'}
          options={[['25000', '1:25,000'], ['50000', '1:50,000'], ['100000', '1:100,000']]}
          onChange={(v) => setScale(Number(v))}
          label="Scale"
        />
      </div>
      <Slider label="Measured on the paper" value={paper} min={0.5} max={10} step={0.5} onChange={setPaper} show={`${paper} cm`} />
      <div className="flex flex-wrap gap-2">
        <Stat label="On the ground" value={ground >= 1 ? `${ground.toFixed(2)} km` : `${Math.round(ground * 1000)} m`} tone={color} />
        <Stat label="1 cm is" value={`${(scale / 100_000).toFixed(2)} km`} />
        <Stat label="1 km grid square draws as" value={`${(100_000 / scale).toFixed(1)} cm`} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        The whole of it: ground = paper × scale. {paper} cm × {scale.toLocaleString('en-GB')} = {(paper * scale).toLocaleString('en-GB')} cm = {ground >= 1 ? `${ground.toFixed(2)} km` : `${Math.round(ground * 1000)} m`}.
      </p>
    </Card>
  )
}
