import { useState } from 'react'
import { Btn, Card, Pills, Slider, Stat, soft } from '../military/shared'
import { SHEET } from '../../lib/navigation/sheet'

const AIDS = [
  {
    id: 'map',
    name: 'Topographic map',
    gives: 'Where everything is, and what shape the ground is.',
    fails: 'It is a snapshot with a date on it. A track cut last year is not on it; a bridge washed out last month still is.',
    pair: 'Pairs with the compass: the map gives you the line, the compass lets you hold it.',
  },
  {
    id: 'compass',
    name: 'Prismatic compass',
    gives: 'Direction, to about a degree at the cheek and a few degrees on the move.',
    fails: 'It points at magnetic north, not at the map\u2019s north, and it lies near anything ferrous — a vehicle, a rifle, a power line, the eyelets of your own webbing.',
    pair: 'Useless alone. With the map it gives bearings; without it, it gives you a direction with no destination.',
  },
  {
    id: 'protractor',
    name: 'Protractor',
    gives: 'The measurement. Grid bearings against the grid lines, distances against its straight edge, references through its scaled corner.',
    fails: 'It measures grid bearings only. Everything it gives you has to be converted before the compass can use it.',
    pair: 'The instrument that joins the other two: it turns a line on the map into a number the compass understands.',
  },
  {
    id: 'pace',
    name: 'Pace counter',
    gives: 'Distance travelled, by counting. Beads on a cord: one bead per hundred metres, one on the upper section per kilometre.',
    fails: 'Your pace is not a constant. It shortens uphill, in mud, in the dark, under weight, and when you are tired — which is most of the time that matters.',
    pair: 'The only aid that measures how far you have actually come rather than how far there is to go.',
  },
  {
    id: 'gps',
    name: 'GPS',
    gives: 'A grid reference, instantly, to within a few metres.',
    fails: 'Batteries, canopy, terrain shadow, jamming, and the habit it builds. A navigator who stops reading ground stops being able to.',
    pair: 'A check on your own navigation, not a replacement for it. Use it to confirm a position you have already worked out.',
  },
]

export function NavAids({ color }: { color: string }) {
  const [id, setId] = useState('map')
  const a = AIDS.find((x) => x.id === id)!
  return (
    <Card
      title="The five basic aids"
      color={color}
      note="No one of these navigates. The map says where, the protractor measures it, the compass holds the line, the pace counter says how far you have come, and the GPS checks your arithmetic. Take any one away and the others still work; lean on any one alone and you will be lost."
    >
      <div className="flex flex-wrap gap-1.5">
        {AIDS.map((x) => (
          <Btn key={x.id} onClick={() => setId(x.id)} active={id === x.id}>{x.name}</Btn>
        ))}
      </div>
      <svg viewBox="0 0 300 120" className="w-full" style={{ maxHeight: 150, background: 'var(--paper-2)', borderRadius: 'var(--radius)' }} role="img" aria-label={a.name}>
        {id === 'map' && (
          <g>
            <rect x={60} y={20} width={180} height={80} fill="#f3eddf" stroke="var(--ink)" strokeWidth={2} />
            {[0, 1, 2, 3].map((i) => <line key={i} x1={60 + i * 45} y1={20} x2={60 + i * 45} y2={100} stroke="#2f6fb5" strokeWidth={1} opacity={0.6} />)}
            {[0, 1].map((i) => <line key={i} x1={60} y1={46 + i * 28} x2={240} y2={46 + i * 28} stroke="#2f6fb5" strokeWidth={1} opacity={0.6} />)}
            <path d="M90 84 Q130 40 170 66 Q210 86 232 44" fill="none" stroke="#9a6b2f" strokeWidth={1.8} />
            <path d="M94 92 Q134 50 172 76 Q212 94 234 56" fill="none" stroke="#9a6b2f" strokeWidth={1.8} />
          </g>
        )}
        {id === 'compass' && (
          <g>
            <rect x={100} y={34} width={100} height={52} rx={6} fill="var(--surface)" stroke="var(--ink)" strokeWidth={2.5} />
            <circle cx={150} cy={60} r={20} fill="#f3eddf" stroke="var(--ink)" strokeWidth={1.6} />
            <path d="M150 44 l5 24 -10 0 Z" fill="#c0392b" />
            <rect x={96} y={26} width={108} height={5} fill="var(--ink)" />
            <line x1={150} y1={26} x2={150} y2={31} stroke="#c0392b" strokeWidth={1.4} />
            <rect x={196} y={46} width={10} height={18} fill="#2f6fb5" />
          </g>
        )}
        {id === 'protractor' && (
          <g>
            <rect x={90} y={24} width={120} height={72} fill="none" stroke="var(--ink)" strokeWidth={2.5} />
            {Array.from({ length: 13 }, (_, i) => <line key={i} x1={90 + i * 10} y1={24} x2={90 + i * 10} y2={i % 5 === 0 ? 34 : 29} stroke="var(--ink)" strokeWidth={1} />)}
            {Array.from({ length: 8 }, (_, i) => <line key={`v${i}`} x1={90} y1={24 + i * 10} x2={i % 5 === 0 ? 100 : 95} y2={24 + i * 10} stroke="var(--ink)" strokeWidth={1} />)}
            <circle cx={150} cy={60} r={30} fill="none" stroke="var(--ink)" strokeWidth={1} />
            {Array.from({ length: 24 }, (_, i) => {
              const r = (i / 24) * Math.PI * 2
              return <line key={`t${i}`} x1={150 + Math.cos(r) * 26} y1={60 + Math.sin(r) * 26} x2={150 + Math.cos(r) * 30} y2={60 + Math.sin(r) * 30} stroke="var(--ink)" strokeWidth={0.8} />
            })}
            <circle cx={150} cy={60} r={2.5} fill="var(--ink)" />
          </g>
        )}
        {id === 'pace' && (
          <g>
            <line x1={150} y1={16} x2={150} y2={104} stroke="var(--ink)" strokeWidth={2} />
            {Array.from({ length: 4 }, (_, i) => <circle key={`u${i}`} cx={150} cy={24 + i * 11} r={5} fill="var(--ink)" />)}
            <rect x={140} y={68} width={20} height={4} fill="var(--ink)" />
            {Array.from({ length: 9 }, (_, i) => <circle key={`l${i}`} cx={150} cy={78 + i * 3} r={0} fill="none" />)}
            {Array.from({ length: 9 }, (_, i) => <circle key={`b${i}`} cx={118 + i * 8} cy={92} r={4} fill="var(--surface)" stroke="var(--ink)" strokeWidth={1.6} />)}
            <text x={178} y={30} fontSize={9} fill="var(--ink-soft)">km beads</text>
            <text x={178} y={96} fontSize={9} fill="var(--ink-soft)">100 m beads</text>
          </g>
        )}
        {id === 'gps' && (
          <g>
            <rect x={120} y={22} width={60} height={86} rx={8} fill="var(--surface)" stroke="var(--ink)" strokeWidth={2.5} />
            <rect x={128} y={32} width={44} height={34} fill="#9ec9e8" stroke="var(--ink)" strokeWidth={1.2} />
            <text x={150} y={52} textAnchor="middle" fontSize={8} fontFamily="monospace" fill="var(--ink)">WR 608</text>
            <text x={150} y={61} textAnchor="middle" fontSize={8} fontFamily="monospace" fill="var(--ink)">443</text>
            {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={132 + (i % 3) * 18} cy={78 + Math.floor(i / 3) * 16} r={5} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={1.2} />)}
            {[0, 1, 2].map((i) => <path key={i} d={`M${100 - i * 14} ${20 + i * 6} q10 -10 22 -6`} fill="none" stroke="#2f6fb5" strokeWidth={1.6} />)}
          </g>
        )}
      </svg>
      <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: color, borderLeftWidth: 5, background: 'var(--paper-2)' }}>
        <p className="text-sm font-bold">{a.name}</p>
        <p className="text-xs leading-relaxed"><strong>Gives you.</strong> {a.gives}</p>
        <p className="mt-1 text-xs leading-relaxed"><strong>Fails when.</strong> {a.fails}</p>
        <p className="mt-1 text-xs leading-relaxed" style={soft}><strong>In the set.</strong> {a.pair}</p>
      </div>
    </Card>
  )
}

/** Pace counting, including the part the source leaves out: your pace is not constant. */
const GROUND = [
  { id: 'road', name: 'Road, flat, daylight', factor: 1 },
  { id: 'track', name: 'Track, light pack', factor: 1.04 },
  { id: 'scrub', name: 'Scrub and undergrowth', factor: 1.2 },
  { id: 'up', name: 'Uphill, moderate', factor: 1.22 },
  { id: 'down', name: 'Steep downhill', factor: 1.1 },
  { id: 'mud', name: 'Mud or soft sand', factor: 1.3 },
  { id: 'night', name: 'Night, no light', factor: 1.18 },
  { id: 'heavy', name: 'Full load, tired', factor: 1.26 },
]

export function PaceLab({ color }: { color: string }) {
  const [base, setBase] = useState(64)
  const [ground, setGround] = useState('road')
  const [dist, setDist] = useState(800)
  const g = GROUND.find((x) => x.id === ground)!
  const perHundred = base * g.factor
  const paces = (dist / 100) * perHundred
  const beads = Math.floor(dist / 100)
  const naive = (dist / 100) * base
  const errM = ((paces - naive) / perHundred) * 100
  return (
    <Card
      title="Pace counting"
      color={color}
      note="Measure your own pace over a known hundred metres, both ways, and average. Then measure it again with a pack on, and again at night, because those are three different numbers and you will need all three."
    >
      <Slider label="Your double paces per 100 m, measured on a flat road" value={base} min={55} max={80} step={1} onChange={setBase} show={`${base}`} />
      <div className="flex flex-wrap gap-1.5">
        {GROUND.map((x) => (
          <Btn key={x.id} onClick={() => setGround(x.id)} active={ground === x.id}>{x.name}</Btn>
        ))}
      </div>
      <Slider label="Leg length" value={dist} min={100} max={2000} step={100} onChange={setDist} show={`${dist} m`} />
      <div className="flex flex-wrap gap-2">
        <Stat label="Paces per 100 m here" value={perHundred.toFixed(0)} />
        <Stat label="Paces for this leg" value={Math.round(paces)} tone={color} />
        <Stat label="Beads to move" value={`${beads} × 100 m`} />
        <Stat label="If you used your road count" value={`${errM > 0 ? 'short by ' : 'over by '}${Math.abs(Math.round(errM))} m`} tone={Math.abs(errM) > 80 ? '#d9534f' : undefined} />
      </div>
      <svg viewBox="0 0 320 70" className="w-full" style={{ maxHeight: 90 }} role="img" aria-label="Pace counter beads with the current count">
        <line x1={10} y1={35} x2={310} y2={35} stroke="var(--ink)" strokeWidth={2} />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={24 + i * 20} cy={35} r={7} fill={i < beads % 10 ? 'var(--ink)' : 'var(--surface)'} stroke="var(--ink)" strokeWidth={1.8} style={{ transition: 'fill 0.2s' }} />
        ))}
        <rect x={206} y={27} width={6} height={16} fill="var(--ink)" />
        {Array.from({ length: 4 }, (_, i) => (
          <circle key={`k${i}`} cx={232 + i * 20} cy={35} r={7} fill={i < Math.floor(beads / 10) ? 'var(--ink)' : 'var(--surface)'} stroke="var(--ink)" strokeWidth={1.8} />
        ))}
        <text x={24} y={60} fontSize={9} fill="var(--ink-soft)">hundreds</text>
        <text x={232} y={60} fontSize={9} fill="var(--ink-soft)">kilometres</text>
      </svg>
      <p className="text-xs leading-relaxed" style={soft}>
        Count <em>double</em> paces — every time the same foot lands — because counting every footfall doubles the number and doubles the chance of losing it. Move a bead at every hundred and your hands hold the count, not your head; the moment someone speaks to you, your head has lost it.
      </p>
    </Card>
  )
}

/** Time and distance: the other way of measuring a leg. */
export function TimeDistance({ color }: { color: string }) {
  const [km, setKm] = useState(4)
  const [speed, setSpeed] = useState(4)
  const [climb, setClimb] = useState(200)
  const flat = (km / speed) * 60
  const naismith = flat + (climb / 10)
  return (
    <Card
      title="Time and distance"
      color={color}
      note="Pacing fails over long legs because the count fails. Over a kilometre or more, time is the better measure — but only if you have been honest about your speed over this ground, with this load."
    >
      <Slider label="Leg length" value={km} min={0.5} max={15} step={0.5} onChange={setKm} show={`${km} km`} />
      <Slider label="Your speed over this ground" value={speed} min={1.5} max={6} step={0.5} onChange={setSpeed} show={`${speed} km/h`} />
      <Slider label="Height gained on the leg" value={climb} min={0} max={800} step={25} onChange={setClimb} show={`${climb} m`} />
      <div className="flex flex-wrap gap-2">
        <Stat label="Flat time" value={`${Math.round(flat)} min`} />
        <Stat label="Plus the climb" value={`+${Math.round(climb / 10)} min`} />
        <Stat label="Estimate" value={`${Math.floor(naismith / 60)} h ${Math.round(naismith % 60)} min`} tone={color} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        Naismith&apos;s rule, which is old and still right: time for the distance, then add a minute for every ten metres of climb. It says nothing about descent, nothing about rest, and nothing about a slow man in the section — add those yourself, and write the figure you actually plan on the route card rather than the one the rule gave you.
      </p>
    </Card>
  )
}

/** Why the GPS reference and the map reference can disagree. */
export function DatumNote({ color }: { color: string }) {
  const [datum, setDatum] = useState<'match' | 'mismatch'>('match')
  return (
    <Card
      title="When the GPS and the map disagree"
      color={color}
      note="A GPS set to the wrong datum gives a reference that is internally perfect and hundreds of metres from where the map says it is. It will not warn you. Check the datum against the margin before the exercise, not during it."
    >
      <Pills value={datum} options={[['match', `Set to ${SHEET.datum}`], ['mismatch', 'Set to the wrong datum']]} onChange={setDatum} label="GPS datum" />
      <svg viewBox="0 0 300 140" className="w-full" style={{ maxHeight: 180, background: '#f3eddf', borderRadius: 'var(--radius)' }} role="img" aria-label="The same position plotted under two datums">
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={30 + i * 60} y1={16} x2={30 + i * 60} y2={124} stroke="#2f6fb5" strokeWidth={1} opacity={0.6} />)}
        {[0, 1].map((i) => <line key={i} x1={30} y1={52 + i * 40} x2={270} y2={52 + i * 40} stroke="#2f6fb5" strokeWidth={1} opacity={0.6} />)}
        <circle cx={150} cy={72} r={7} fill="#2f9e6e" />
        <text x={150} y={62} textAnchor="middle" fontSize={9} fontWeight={700} fill="#2f9e6e">where you are</text>
        <g style={{ transition: 'transform 0.5s' }} transform={datum === 'match' ? 'translate(0,0)' : 'translate(34,-22)'}>
          <circle cx={150} cy={72} r={7} fill="none" stroke="#c0392b" strokeWidth={3} />
          <text x={150} y={96} textAnchor="middle" fontSize={9} fontWeight={700} fill="#c0392b">where the GPS says</text>
        </g>
        {datum === 'mismatch' && (
          <>
            <line x1={150} y1={72} x2={184} y2={50} stroke="#c0392b" strokeWidth={2} strokeDasharray="4 3" />
            <text x={196} y={44} fontSize={10} fontWeight={700} fill="#c0392b">≈ 400 m</text>
          </>
        )}
      </svg>
      <p className="text-xs leading-relaxed">
        This sheet is on <strong>{SHEET.datum}</strong>, projected {SHEET.projection}, spheroid {SHEET.spheroid}. A receiver reporting in anything else is answering a different question. The margin&apos;s projection note is where you check.
      </p>
    </Card>
  )
}
