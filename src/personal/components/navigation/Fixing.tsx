import { useMemo, useState } from 'react'
import { Btn, Card, Pills, Slider, Stat, soft } from '../military/shared'
import { MapSheet } from './Sheet'
import { toX, toY } from '../../lib/navigation/terrain'
import { POINTS, SHEET } from '../../lib/navigation/sheet'

const MILS = 6400
const pad4 = (m: number) => String(Math.round(((m % MILS) + MILS) % MILS)).padStart(4, '0')
const bearingTo = (from: [number, number], to: [number, number]) => {
  const deg = (Math.atan2(to[0] - from[0], to[1] - from[1]) * 180) / Math.PI
  return ((deg + 360) % 360 / 360) * MILS
}

const LANDMARKS = POINTS.filter((p) => ['trig', 'wireless-mast', 'lighthouse', 'quarry'].includes(p.symbol))

/** Resection: three back bearings, and the cocked hat they leave. */
export function Resection({ color }: { color: string }) {
  const [truth, setTruth] = useState<[number, number]>([63.2, 34.6])
  const [error, setError] = useState(0)
  const [count, setCount] = useState(3)
  const marks = LANDMARKS.slice(0, count)

  const rays = useMemo(
    () =>
      marks.map((m, i) => {
        const b = bearingTo(truth, m.at)
        // A deterministic wobble per landmark, so the cocked hat looks like a real one.
        const wob = error * (i === 0 ? 1 : i === 1 ? -0.7 : 0.45)
        return { m, bearing: b + wob, back: (b + wob + 3200) % MILS }
      }),
    [truth, error, marks],
  )

  return (
    <Card
      title="Resection: finding yourself"
      color={color}
      note="You are somewhere, and you can see three things you can name. Take a bearing to each, convert each to grid, turn each into a back bearing, and draw it from the landmark. Where the three lines meet is you."
    >
      <MapSheet
        height={380}
        layers={{ relief: true, water: true, vegetation: false, cultural: true, grid: true, labels: false, heights: true }}
        onPick={(pe, pn) => setTruth([pe, pn])}
        ariaLabel="Sheet with resection rays drawn back from known landmarks"
      >
        {rays.map(({ m, back }) => {
          const rad = ((back - 1600) / MILS) * Math.PI * 2
          const len = 900
          return (
            <g key={m.id}>
              <line
                x1={toX(m.at[0])}
                y1={toY(m.at[1])}
                x2={toX(m.at[0]) + Math.cos(rad) * len}
                y2={toY(m.at[1]) + Math.sin(rad) * len}
                stroke="#c0392b"
                strokeWidth={2.4}
              />
              <circle cx={toX(m.at[0])} cy={toY(m.at[1])} r={8} fill="none" stroke="#c0392b" strokeWidth={3} />
              <text x={toX(m.at[0])} y={toY(m.at[1]) - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill="#c0392b" stroke="#f3eddf" strokeWidth={3} paintOrder="stroke">
                {m.label ?? m.id}
              </text>
            </g>
          )
        })}
        <circle cx={toX(truth[0])} cy={toY(truth[1])} r={7} fill="#2f9e6e" stroke="#fff" strokeWidth={2} />
      </MapSheet>
      <Slider label="Error in each bearing" value={error} min={0} max={200} step={10} onChange={setError} show={`${error} mils`} />
      <Pills value={String(count) as '2' | '3' | '4'} options={[['2', 'Two landmarks'], ['3', 'Three'], ['4', 'Four']]} onChange={(v) => setCount(Number(v))} label="Landmarks used" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-80 text-xs">
          <thead>
            <tr className="text-left" style={soft}>
              <th className="py-1">Landmark</th>
              <th>Magnetic</th>
              <th>Grid</th>
              <th>Back bearing</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {rays.map(({ m, bearing, back }) => (
              <tr key={m.id} className="border-t" style={{ borderColor: 'var(--line)' }}>
                <td className="py-1 font-sans font-bold">{m.label ?? m.id}</td>
                <td>{pad4(bearing - Math.round((SHEET.gridMagneticAngle / 60 / 360) * MILS))}</td>
                <td>{pad4(bearing)}</td>
                <td>{pad4(back)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        Click the map to move where you really are and watch the rays follow. Then put an error on the bearings: the three lines stop meeting at a point and enclose a small triangle — the <strong>cocked hat</strong>. You are somewhere in it, and the size of it is the honest statement of how well you know where you are. Two landmarks give you a crossing with no check at all; the third is what tells you whether to believe it. Pick landmarks spread around you, {error > 0 ? 'because ' : 'because '}two in nearly the same direction cross at a shallow angle and the fix slides along the line.
      </p>
    </Card>
  )
}

/** Intersection: the inverse, for plotting something you can see but cannot reach. */
export function Intersection({ color }: { color: string }) {
  const [target, setTarget] = useState<[number, number]>([65.0, 32.8])
  const a: [number, number] = [61.8, 34.6]
  const b: [number, number] = [64.3, 32.4]
  const ba = bearingTo(a, target)
  const bb = bearingTo(b, target)
  const cross = Math.abs(((ba - bb + MILS) % MILS) - 3200)
  const quality = Math.abs(3200 - cross)
  return (
    <Card
      title="Intersection: plotting something else"
      color={color}
      note="The same geometry run backwards. You know where you are; you want the grid reference of something you can see but cannot walk to. Take a bearing from two known positions and the target is where the forward bearings cross."
    >
      <MapSheet
        height={340}
        layers={{ relief: true, water: true, vegetation: false, cultural: true, grid: true, labels: false, heights: true }}
        onPick={(pe, pn) => setTarget([pe, pn])}
        ariaLabel="Sheet with two forward bearings crossing on a target"
      >
        {[a, b].map((p, i) => {
          const bear = i === 0 ? ba : bb
          const rad = ((bear - 1600) / MILS) * Math.PI * 2
          return (
            <g key={i}>
              <line x1={toX(p[0])} y1={toY(p[1])} x2={toX(p[0]) + Math.cos(rad) * 900} y2={toY(p[1]) + Math.sin(rad) * 900} stroke="#2f6fb5" strokeWidth={2.4} />
              <rect x={toX(p[0]) - 8} y={toY(p[1]) - 8} width={16} height={16} fill="none" stroke="#2f6fb5" strokeWidth={3} />
              <text x={toX(p[0])} y={toY(p[1]) - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill="#2f6fb5" stroke="#f3eddf" strokeWidth={3} paintOrder="stroke">
                {i === 0 ? 'OP A' : 'OP B'}
              </text>
            </g>
          )
        })}
        <circle cx={toX(target[0])} cy={toY(target[1])} r={8} fill="#c0392b" stroke="#fff" strokeWidth={2} />
      </MapSheet>
      <div className="flex flex-wrap gap-2">
        <Stat label="From OP A" value={`${pad4(ba)} mils`} />
        <Stat label="From OP B" value={`${pad4(bb)} mils`} />
        <Stat label="Angle of cut" value={`${Math.round((Math.min(cross, MILS - cross) / MILS) * 360)}°`} tone={quality > 2200 ? '#d9534f' : color} />
        <Stat label="Reference" value={`WR ${String(Math.floor(target[0])).padStart(2, '0')}${Math.floor((target[0] % 1) * 10)} ${String(Math.floor(target[1])).padStart(2, '0')}${Math.floor((target[1] % 1) * 10)}`} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        Move the target and watch the angle of cut. Near 90° the fix is sharp; below about 30° the two lines graze each other and a small error in either bearing slides the crossing a long way along the line. That is why a forward observer wants his two observation posts well separated, and why a resection wants its landmarks spread.
      </p>
    </Card>
  )
}

/** The techniques that make a bearing survive contact with real ground. */
const TECHNIQUES = [
  {
    id: 'handrail',
    name: 'Handrail',
    idea: 'Follow a long linear feature that runs the way you want to go: a stream, a ridge, a track, a treeline, a fence.',
    when: 'Whenever one exists. It is faster than a bearing, it needs no instrument, and it cannot be lost.',
    cost: 'Everyone else can see it too, and it rarely goes exactly where you want. You leave the handrail at a known point, not when it feels right.',
  },
  {
    id: 'attack',
    name: 'Attack point',
    idea: 'Navigate confidently to a large feature near your objective, then run a short, careful, measured leg from there.',
    when: 'When the objective is small, low, or hidden — a culvert, a junction in forest, a cache.',
    cost: 'Nothing. This is the single highest-value habit in navigation: it converts one long leg with accumulating error into one easy leg plus one short precise one.',
  },
  {
    id: 'aiming-off',
    name: 'Aiming off',
    idea: 'Deliberately aim to one side of your objective when it sits on a linear feature, so when you hit the feature you know which way to turn.',
    when: 'A bridge on a river, a gate in a fence, a hut on a track.',
    cost: 'A slightly longer walk, in exchange for never standing on a riverbank guessing left or right.',
  },
  {
    id: 'catching',
    name: 'Catching feature',
    idea: 'Pick something unmissable beyond your objective — a road, a river, a sharp change of slope. If you reach it, you have overshot.',
    when: 'Every leg at night, and every leg into ground you do not know.',
    cost: 'None. It is a backstop, not a plan.',
  },
  {
    id: 'boxing',
    name: 'Boxing an obstacle',
    idea: 'Walk a rectangle round what you cannot cross: 90° off, count the paces, resume the original bearing, pass it, then 90° back and walk the same count.',
    when: 'A lake, a swamp, a minefield, a compound.',
    cost: 'Discipline. The count on the return leg must equal the count on the way out, or the whole leg is offset from there on.',
  },
  {
    id: 'ground',
    name: 'Reading ground over instruments',
    idea: 'Hold the map set, keep your thumb on your position, and move it at every feature you pass.',
    when: 'Always. The compass gives you a direction; thumbing the map gives you a continuous position.',
    cost: 'Attention. The moment you stop updating your thumb, you have no idea how long ago you were last certain.',
  },
]

export function Techniques({ color }: { color: string }) {
  const [id, setId] = useState('attack')
  const t = TECHNIQUES.find((x) => x.id === id)!
  return (
    <Card
      title="Making a bearing survive the ground"
      color={color}
      note="A bearing and a pace count will get you within a few per cent. On a two-kilometre leg a few per cent is fifty metres — which is nothing in open country and everything when the objective is a culvert in a treeline. These six techniques are how that gap gets closed."
    >
      <div className="flex flex-wrap gap-1.5">
        {TECHNIQUES.map((x) => (
          <Btn key={x.id} onClick={() => setId(x.id)} active={id === x.id}>{x.name}</Btn>
        ))}
      </div>
      <svg viewBox="0 0 320 160" className="w-full" style={{ maxHeight: 200, background: '#f3eddf', borderRadius: 'var(--radius)' }} role="img" aria-label={t.name}>
        {id === 'handrail' && (
          <g>
            <path d="M20 130 Q90 110 150 80 Q220 44 300 36" fill="none" stroke="#2f6fb5" strokeWidth={5} />
            <path d="M24 122 Q94 102 154 72 Q224 36 300 28" fill="none" stroke="#c0392b" strokeWidth={2.4} strokeDasharray="8 5" />
            <circle cx={24} cy={122} r={5} fill="#c0392b" />
            <text x={150} y={150} textAnchor="middle" fontSize={10} fill="var(--ink-soft)">you follow the stream; you never take a bearing</text>
          </g>
        )}
        {id === 'attack' && (
          <g>
            <circle cx={60} cy={120} r={5} fill="#c0392b" />
            <circle cx={210} cy={60} r={16} fill="none" stroke="#9a6b2f" strokeWidth={2.4} />
            <text x={210} y={40} textAnchor="middle" fontSize={10} fontWeight={700} fill="#9a6b2f">attack point</text>
            <line x1={60} y1={120} x2={210} y2={60} stroke="#c0392b" strokeWidth={3} />
            <line x1={210} y1={60} x2={270} y2={98} stroke="#2f9e6e" strokeWidth={3} />
            <rect x={266} y={94} width={9} height={9} fill="#2f9e6e" />
            <text x={272} y={120} textAnchor="middle" fontSize={10} fontWeight={700} fill="#2f9e6e">objective</text>
            <text x={120} y={86} fontSize={9} fill="var(--ink-soft)">long, rough</text>
            <text x={218} y={88} fontSize={9} fill="var(--ink-soft)">short, exact</text>
          </g>
        )}
        {id === 'aiming-off' && (
          <g>
            <path d="M40 20 Q120 80 300 92" fill="none" stroke="#2f6fb5" strokeWidth={5} />
            <rect x={196} y={74} width={16} height={6} fill="var(--ink)" />
            <text x={204} y={68} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--ink)">bridge</text>
            <circle cx={70} cy={140} r={5} fill="#c0392b" />
            <line x1={70} y1={140} x2={130} y2={84} stroke="#c0392b" strokeWidth={3} />
            <line x1={130} y1={84} x2={196} y2={79} stroke="#2f9e6e" strokeWidth={3} strokeDasharray="6 4" />
            <text x={130} y={120} fontSize={9} fill="#c0392b">aim LEFT of it…</text>
            <text x={140} y={70} fontSize={9} fill="#2f9e6e">…then turn right along the bank</text>
          </g>
        )}
        {id === 'catching' && (
          <g>
            <line x1={10} y1={40} x2={310} y2={32} stroke="var(--ink)" strokeWidth={6} />
            <text x={160} y={22} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--ink)">road — if you reach this, you have gone too far</text>
            <circle cx={60} cy={140} r={5} fill="#c0392b" />
            <rect x={176} y={86} width={9} height={9} fill="#2f9e6e" />
            <text x={182} y={112} textAnchor="middle" fontSize={10} fontWeight={700} fill="#2f9e6e">objective</text>
            <line x1={60} y1={140} x2={180} y2={90} stroke="#c0392b" strokeWidth={3} />
            <line x1={180} y1={90} x2={222} y2={36} stroke="#c0392b" strokeWidth={2} strokeDasharray="5 4" opacity={0.6} />
          </g>
        )}
        {id === 'boxing' && (
          <g>
            <ellipse cx={160} cy={80} rx={56} ry={34} fill="#9ec9e8" stroke="#2f6fb5" strokeWidth={2} />
            <text x={160} y={84} textAnchor="middle" fontSize={10} fontWeight={700} fill="#2f6fb5">swamp</text>
            <circle cx={40} cy={80} r={5} fill="#c0392b" />
            <path d="M40 80 L92 80 L92 26 L232 26 L232 80 L296 80" fill="none" stroke="#c0392b" strokeWidth={3} />
            <text x={96} y={20} fontSize={9} fill="#c0392b">120 paces out…</text>
            <text x={200} y={20} fontSize={9} fill="#c0392b">…120 paces back</text>
          </g>
        )}
        {id === 'ground' && (
          <g>
            <rect x={40} y={20} width={240} height={120} fill="var(--surface)" stroke="var(--ink)" strokeWidth={2} />
            {[0, 1, 2, 3].map((i) => <line key={i} x1={40 + i * 60} y1={20} x2={40 + i * 60} y2={140} stroke="#2f6fb5" strokeWidth={1} opacity={0.5} />)}
            <path d="M60 126 Q120 96 170 104 Q230 114 266 70" fill="none" stroke="var(--ink)" strokeWidth={2.4} />
            <path d="M152 108 q-14 22 4 30 q18 6 20 -14 q0 -12 -10 -14 Z" fill="#e8bda0" stroke="var(--ink)" strokeWidth={1.4} />
            <circle cx={164} cy={104} r={4} fill="#c0392b" />
            <text x={160} y={160} textAnchor="middle" fontSize={10} fill="var(--ink-soft)">thumb on the position, moved at every feature</text>
          </g>
        )}
      </svg>
      <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: color, borderLeftWidth: 5, background: 'var(--paper-2)' }}>
        <p className="text-sm font-bold">{t.name}</p>
        <p className="text-xs leading-relaxed"><strong>What it is.</strong> {t.idea}</p>
        <p className="mt-1 text-xs leading-relaxed"><strong>When.</strong> {t.when}</p>
        <p className="mt-1 text-xs leading-relaxed" style={soft}><strong>What it costs.</strong> {t.cost}</p>
      </div>
    </Card>
  )
}

/** Error accumulation: why the attack point is not optional. */
export function ErrorGrowth({ color }: { color: string }) {
  const [legKm, setLegKm] = useState(2)
  const [bearErr, setBearErr] = useState(50)
  const [paceErr, setPaceErr] = useState(3)
  const across = legKm * 1000 * Math.tan((bearErr / MILS) * Math.PI * 2)
  const along = legKm * 1000 * (paceErr / 100)
  const radius = Math.hypot(across, along)
  return (
    <Card
      title="How far off you will be"
      color={color}
      note="A mil of bearing error is a metre at a kilometre. That arithmetic is the entire argument for breaking a long leg at an attack point: the error grows with the length of the leg you are relying on, and nothing else."
    >
      <Slider label="Leg length" value={legKm} min={0.2} max={6} step={0.2} onChange={setLegKm} show={`${legKm.toFixed(1)} km`} />
      <Slider label="Bearing error held" value={bearErr} min={0} max={200} step={10} onChange={setBearErr} show={`${bearErr} mils`} />
      <Slider label="Pace count error" value={paceErr} min={0} max={10} step={1} onChange={setPaceErr} show={`${paceErr}%`} />
      <svg viewBox="0 0 320 150" className="w-full" style={{ maxHeight: 190, background: '#f3eddf', borderRadius: 'var(--radius)' }} role="img" aria-label="The error ellipse at the end of a leg">
        <line x1={24} y1={120} x2={250} y2={48} stroke="#c0392b" strokeWidth={3} />
        <circle cx={24} cy={120} r={5} fill="#c0392b" />
        <ellipse
          cx={250}
          cy={48}
          rx={Math.min(66, 4 + across / 12)}
          ry={Math.min(48, 4 + along / 12)}
          fill="#c0392b"
          fillOpacity={0.18}
          stroke="#c0392b"
          strokeWidth={2}
          transform="rotate(-18 250 48)"
          style={{ transition: 'all 0.3s' }}
        />
        <circle cx={250} cy={48} r={3.5} fill="#2f9e6e" />
        <text x={250} y={22} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--ink-soft)">where you think you are</text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Across the line" value={`±${Math.round(across)} m`} />
        <Stat label="Along the line" value={`±${Math.round(along)} m`} />
        <Stat label="Search radius on arrival" value={`${Math.round(radius)} m`} tone={radius > 150 ? '#d9534f' : color} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        {radius < 50
          ? 'Tight enough to walk onto a small objective.'
          : radius < 120
            ? 'You will arrive in the right field and have to look around. Fine for a large feature; not for a culvert.'
            : 'Too loose to find anything small. Break the leg: navigate to a feature you cannot miss, then run a short leg from there.'}
      </p>
    </Card>
  )
}

/** The route card: the plan written down in the form you can actually use at night. */
const LEGS = [
  { from: 'Start, Kg. Merbau', to: 'CP1 road junction', bearing: 1050, km: 1.9, ground: 'Track then scrub, gentle rise', catching: 'The railway — overshoot if you cross it' },
  { from: 'CP1', to: 'Bridge over Sungei Merbau', bearing: 800, km: 1.1, ground: 'Flat, open, fast', catching: 'The river itself; aim left and turn right' },
  { from: 'Bridge', to: 'CP2 Pasir Avenue', bearing: 1400, km: 1.4, ground: 'Through secondary growth, slow', catching: 'Pasir Avenue, metalled, unmissable' },
  { from: 'CP2', to: 'Trig, Bukit Kechil', bearing: 3100, km: 2.2, ground: 'Climb 90 m, steep in the last 400 m', catching: 'The crest — if the ground falls away, you are past it' },
]

export function RouteCard({ color }: { color: string }) {
  const [pace, setPace] = useState(68)
  const [unit, setUnit] = useState<'mils' | 'deg'>('mils')
  const total = LEGS.reduce((s, l) => s + l.km, 0)
  return (
    <Card
      title="The route card"
      color={color}
      note="Written before you move, and written so a tired person can read it by red light: one line per leg, bearing, distance, paces, what the ground does, and what tells you that you have gone too far. If a leg needs a sentence of explanation, it is two legs."
    >
      <div className="flex flex-wrap gap-2">
        <Pills value={unit} options={[['mils', 'Mils'], ['deg', 'Degrees']]} onChange={setUnit} label="Units" />
        <Stat label="Total" value={`${total.toFixed(1)} km`} tone={color} />
        <Stat label="Legs" value={LEGS.length} />
      </div>
      <Slider label="Your paces per 100 m on this ground" value={pace} min={55} max={85} step={1} onChange={setPace} show={`${pace}`} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-xs">
          <thead>
            <tr className="text-left" style={soft}>
              <th className="py-1">#</th>
              <th>Leg</th>
              <th>Bearing</th>
              <th>Distance</th>
              <th>Paces</th>
              <th>Ground</th>
              <th>Catching feature</th>
            </tr>
          </thead>
          <tbody>
            {LEGS.map((l, i) => (
              <tr key={l.to} className="border-t align-top" style={{ borderColor: 'var(--line)' }}>
                <td className="py-1.5 font-mono font-bold">{i + 1}</td>
                <td className="py-1.5">
                  <span className="font-bold">{l.to}</span>
                  <br />
                  <span style={soft}>from {l.from}</span>
                </td>
                <td className="py-1.5 font-mono">{unit === 'mils' ? pad4(l.bearing) : `${((l.bearing / MILS) * 360).toFixed(0)}°`}</td>
                <td className="py-1.5 font-mono">{(l.km * 1000).toFixed(0)} m</td>
                <td className="py-1.5 font-mono">{Math.round((l.km * 1000 * pace) / 100)}</td>
                <td className="py-1.5" style={soft}>{l.ground}</td>
                <td className="py-1.5" style={soft}>{l.catching}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        The bearings here are <strong>grid</strong> bearings, measured with the protractor. Before you walk any of them, subtract the grid magnetic angle — {SHEET.gridMagneticAngle}′ on this sheet — or write both columns on the card and never think about it again in the field. Writing both is the better habit.
      </p>
    </Card>
  )
}

/** The lost drill, which is a procedure and not a feeling. */
const LOST = [
  { t: 'Stop.', d: 'Do not walk on "to see". Every further metre is added to an error you have not measured yet, and it is almost always walked in the wrong direction.' },
  { t: 'Say it out loud.', d: 'Tell the person with you that you are not certain of the position. Uncertainty announced is a navigation problem; uncertainty hidden is a search-and-rescue problem.' },
  { t: 'Find your last certainty.', d: 'Not where you think you are — the last point you were *sure* of, and roughly when. That point, plus the time, plus your speed, bounds a circle you must be inside.' },
  { t: 'Set the map and look up.', d: 'Set it properly, then read the ground against it: slope direction, the shape of the skyline, which way water runs, any linear feature. Most fixes come from the shape of the ground, not from a symbol.' },
  { t: 'Resect if you can see anything named.', d: 'Two bearings give a crossing, three give a cocked hat you can believe. If nothing is visible, this step is simply unavailable — do not invent a landmark.' },
  { t: 'Otherwise, go to a handrail.', d: 'Walk a deliberate bearing to a feature you cannot miss — a road, a river, a ridge, the coast. Reaching a known line beats guessing at a known point.' },
  { t: 'Re-plan from where you actually are.', d: 'Not from where you intended to be. Rewrite the remaining legs from the new position, out loud, before you move.' },
]

export function LostDrill({ color }: { color: string }) {
  const [open, setOpen] = useState(0)
  return (
    <Card
      title="When you do not know where you are"
      color={color}
      note="Everybody gets lost. The difference between a navigator and a passenger is what happens in the first two minutes after noticing, and those two minutes are a procedure you can rehearse sitting down."
    >
      <ol className="flex flex-col gap-1.5">
        {LOST.map((s, i) => (
          <li key={s.t}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="w-full rounded-[var(--radius)] border p-2.5 text-left pointer-coarse:min-h-10"
              style={{ borderColor: open === i ? color : 'var(--line)', borderWidth: open === i ? 2 : 1, background: open === i ? 'var(--surface)' : 'var(--paper-2)' }}
            >
              <p className="text-xs font-bold">
                {i + 1}. {s.t}
              </p>
              {open === i && (
                <p className="mt-1 text-xs leading-relaxed" style={soft}>
                  {s.d}
                </p>
              )}
            </button>
          </li>
        ))}
      </ol>
      <p className="text-xs leading-relaxed" style={soft}>
        Note what is <em>not</em> on the list: walking to high ground to have a look. It is sometimes right and it is often a climb that costs an hour and shows you nothing, taken because it feels like doing something. Decide it as a step, with a reason, not as a reflex.
      </p>
    </Card>
  )
}
