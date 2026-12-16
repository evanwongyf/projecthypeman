import { useState } from 'react'
import { Btn, Card, Pills, Slider, Stat, soft } from '../military/shared'
import { SHEET } from '../../lib/navigation/sheet'
import { MapSheet } from './Sheet'
import { toX, toY } from '../../lib/navigation/terrain'

const MILS = 6400
const degToMil = (d: number) => Math.round((d / 360) * MILS)
const milToDeg = (m: number) => (m / MILS) * 360
const pad4 = (m: number) => String(((m % MILS) + MILS) % MILS).padStart(4, '0')

/** The three norths, drawn to the sheet's own angles, with the diagram exaggerated. */
export function ThreeNorths({ color }: { color: string }) {
  const [show, setShow] = useState<'all' | 'true' | 'grid' | 'magnetic'>('all')
  const [exaggerate, setExaggerate] = useState(true)
  const gma = SHEET.gridMagneticAngle / 60 // degrees, magnetic east of grid
  const conv = SHEET.gridConvergence / 60 // degrees, grid east of true
  const k = exaggerate ? 40 : 1
  const arms: { id: 'true' | 'grid' | 'magnetic'; label: string; deg: number; col: string; note: string; r: number }[] = [
    { id: 'true', label: 'True north', deg: 0, col: 'var(--ink)', r: 0.5, note: 'The direction of the North Pole: where every meridian meets. Marked with a star.' },
    { id: 'grid', label: 'Grid north', deg: conv * k, col: '#2f6fb5', r: 0.72, note: 'The direction the vertical grid lines run. The grid is a flat net laid on a curved Earth, so it cannot point at the pole everywhere. Marked GN.' },
    { id: 'magnetic', label: 'Magnetic north', deg: (conv + gma) * k, col: '#c0392b', r: 0.9, note: 'Where the needle actually settles, pulled by the Earth\u2019s field. It drifts year on year, which is why the diagram carries a date and an annual change.' },
  ]
  return (
    <Card
      title="Three norths"
      color={color}
      note="Only one of the three is a direction you can measure with an instrument in your hand. The compass gives magnetic; the map gives grid; true north is the reference the other two are quoted against."
    >
      <div className="flex flex-wrap gap-2">
        <Pills
          value={show}
          options={[['all', 'All three'], ['true', 'True'], ['grid', 'Grid'], ['magnetic', 'Magnetic']]}
          onChange={setShow}
          label="Which north"
        />
        <Btn onClick={() => setExaggerate(!exaggerate)} active={exaggerate}>
          {exaggerate ? 'Exaggerated' : 'True to scale'}
        </Btn>
      </div>
      <svg viewBox="-130 -180 260 215" className="w-full" style={{ maxHeight: 260 }} role="img" aria-label="Declination diagram">
        {arms.map((a) => {
          const on = show === 'all' || show === a.id
          const rad = ((a.deg - 90) * Math.PI) / 180
          const x = Math.cos(rad) * 150
          const y = Math.sin(rad) * 150
          return (
            <g key={a.id} opacity={on ? 1 : 0.14} style={{ transition: 'opacity 0.3s' }}>
              <line x1={0} y1={0} x2={x} y2={y} stroke={a.col} strokeWidth={2.5} />
              {a.id === 'true' && <path d="M0 -14 l3.2 9.6 10.1 0 -8.2 6 3.2 9.6 -8.3 -6 -8.3 6 3.2 -9.6 -8.2 -6 10.1 0 Z" fill={a.col} transform={`translate(${x} ${y + 6})`} />}
              {a.id === 'grid' && <text x={x} y={y - 7} textAnchor="middle" fontSize={14} fontWeight={700} fill={a.col}>GN</text>}
              {a.id === 'magnetic' && <path d={`M${x} ${y} l-4.5 13 9 0 Z`} fill={a.col} transform={`rotate(${a.deg} ${x} ${y})`} />}
              <text
                x={Math.cos(rad) * 150 * a.r + (a.id === 'magnetic' ? 12 : -12)}
                y={Math.sin(rad) * 150 * a.r + 4}
                textAnchor={a.id === 'magnetic' ? 'start' : 'end'}
                fontSize={11}
                fontWeight={700}
                fill={a.col}
                stroke="var(--surface)"
                strokeWidth={3}
                paintOrder="stroke"
              >
                {a.label}
              </text>
            </g>
          )
        })}
        <circle cx={0} cy={0} r={4} fill="var(--ink)" />
        {exaggerate && (
          <text x={0} y={28} textAnchor="middle" fontSize={10} fill="var(--ink-soft)">
            drawn out of proportion — read the figures, never measure the diagram
          </text>
        )}
      </svg>
      <div className="grid gap-2 sm:grid-cols-3">
        {arms.map((a) => (
          <div key={a.id} className="rounded-[var(--radius)] border p-2" style={{ borderColor: a.col, borderLeftWidth: 5, background: 'var(--paper-2)' }}>
            <p className="text-xs font-bold" style={{ color: a.col }}>{a.label}</p>
            <p className="text-[11px] leading-snug" style={soft}>{a.note}</p>
          </div>
        ))}
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        On this sheet the grid magnetic angle is <strong>{SHEET.gridMagneticAngle}′ east</strong> and the grid convergence <strong>{Math.abs(SHEET.gridConvergence)}′ west</strong>. The angles on a real declination diagram are usually too small to draw honestly, so the diagram is printed out of proportion and labelled with the figures — never measure it with a protractor.
      </p>
    </Card>
  )
}

/** The conversion, as arithmetic you can get wrong and be shown why. */
export function BearingConvert({ color }: { color: string }) {
  const [dir, setDir] = useState<'m2g' | 'g2m'>('m2g')
  const [mil, setMil] = useState(1200)
  const [unit, setUnit] = useState<'mils' | 'deg'>('mils')
  const gma = SHEET.gridMagneticAngle // minutes
  const gmaMil = Math.round((gma / 60 / 360) * MILS)
  const out = dir === 'm2g' ? mil + gmaMil : mil - gmaMil
  return (
    <Card
      title="Magnetic and grid bearings"
      color={color}
      note="Learn it as a sentence, not a sign: magnetic to grid, ADD the grid magnetic angle. Going the other way, subtract. Get the direction of travel of the conversion right and the arithmetic cannot bite you."
    >
      <div className="flex flex-wrap gap-2">
        <Pills
          value={dir}
          options={[['m2g', 'Compass → map'], ['g2m', 'Map → compass']]}
          onChange={setDir}
          label="Conversion direction"
        />
        <Pills value={unit} options={[['mils', 'Mils'], ['deg', 'Degrees']]} onChange={setUnit} label="Units" />
      </div>
      <Slider
        label={dir === 'm2g' ? 'Magnetic bearing read off the compass' : 'Grid bearing measured on the map'}
        value={mil}
        min={0}
        max={6400}
        step={25}
        onChange={setMil}
        show={unit === 'mils' ? `${pad4(mil)} mils` : `${milToDeg(mil).toFixed(1)}°`}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Stat label={dir === 'm2g' ? 'Magnetic' : 'Grid'} value={unit === 'mils' ? pad4(mil) : `${milToDeg(mil).toFixed(1)}°`} />
        <span className="font-mono text-lg font-bold">{dir === 'm2g' ? '+' : '−'}</span>
        <Stat label="Grid magnetic angle" value={unit === 'mils' ? `${gmaMil}` : `${(gma / 60).toFixed(2)}°`} />
        <span className="font-mono text-lg font-bold">=</span>
        <Stat label={dir === 'm2g' ? 'Grid' : 'Magnetic'} value={unit === 'mils' ? pad4(out) : `${milToDeg(out).toFixed(1)}°`} tone={color} />
      </div>
      <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
        <p className="text-xs leading-relaxed">
          {dir === 'm2g' ? (
            <>You are standing on the ground with a compass. The needle has given you <strong>{pad4(mil)} mils</strong> magnetic. To draw that line on the map you need it in the map&apos;s own reference, so you <strong>add</strong> the grid magnetic angle: <strong>{pad4(out)} mils</strong> grid.</>
          ) : (
            <>You measured <strong>{pad4(mil)} mils</strong> on the map with the protractor, against the vertical grid lines. To walk it you need what the needle will read, so you <strong>subtract</strong> the grid magnetic angle: <strong>{pad4(out)} mils</strong> magnetic.</>
          )}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed" style={soft}>
          6400 mils to the circle, so 1 mil is a touch under 0.06°. A mil is also roughly one metre of error at a kilometre — which is the whole reason the army counts in mils rather than degrees.
        </p>
      </div>
    </Card>
  )
}

/** The prismatic compass dial, with a bearing you can take, and the back bearing. */
export function CompassDial({ color }: { color: string }) {
  const [bearing, setBearing] = useState(1200)
  const [back, setBack] = useState(false)
  const shown = back ? (bearing + 3200) % 6400 : bearing
  const deg = milToDeg(shown)
  return (
    <Card
      title="Reading the card"
      color={color}
      note="The card is fixed to the magnet and stays still while the body of the compass turns around it. You are not turning a dial to a number — you are turning the instrument until the lubber line crosses the number the card already held."
    >
      <svg viewBox="-130 -130 260 260" className="w-full" style={{ maxHeight: 320 }} role="img" aria-label={`Compass card reading ${pad4(shown)} mils`}>
        <circle cx={0} cy={0} r={120} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={4} />
        {/* The card itself: it does not rotate, north stays north. */}
        <g>
          {Array.from({ length: 64 }, (_, i) => {
            const a = ((i * 100) / MILS) * 360
            const major = i % 4 === 0
            const r = ((a - 90) * Math.PI) / 180
            return (
              <line
                key={i}
                x1={Math.cos(r) * (major ? 96 : 104)}
                y1={Math.sin(r) * (major ? 96 : 104)}
                x2={Math.cos(r) * 112}
                y2={Math.sin(r) * 112}
                stroke="var(--ink)"
                strokeWidth={major ? 2 : 1}
                opacity={major ? 1 : 0.5}
              />
            )
          })}
          {Array.from({ length: 16 }, (_, i) => {
            const m = i * 400
            const r = ((milToDeg(m) - 90) * Math.PI) / 180
            return (
              <text key={m} x={Math.cos(r) * 80} y={Math.sin(r) * 80 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--ink)">
                {m / 100}
              </text>
            )
          })}
          <path d="M0 -62 l9 50 -9 14 -9 -14 Z" fill="#c0392b" />
          <path d="M0 62 l9 -50 -9 -14 -9 14 Z" fill="var(--ink)" opacity={0.6} />
          <text x={0} y={-68} textAnchor="middle" fontSize={13} fontWeight={700} fill="#c0392b">N</text>
        </g>
        {/* The body, turned so the lubber line sits on the bearing. */}
        <g style={{ transition: 'transform 0.5s' }} transform={`rotate(${deg})`}>
          <line x1={0} y1={0} x2={0} y2={-120} stroke="#2f6fb5" strokeWidth={2.5} />
          <path d="M0 -120 l-7 -14 14 0 Z" fill="#2f6fb5" />
          <circle cx={0} cy={0} r={6} fill="#2f6fb5" />
          <text x={16} y={-104} fontSize={11} fontWeight={700} fill="#2f6fb5">lubber line</text>
        </g>
      </svg>
      <Slider label="Bearing taken" value={bearing} min={0} max={6375} step={25} onChange={setBearing} show={`${pad4(bearing)} mils`} />
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => setBack(!back)} active={back}>{back ? 'Showing back bearing' : 'Show back bearing'}</Btn>
        <Stat label="Reading" value={`${pad4(shown)} mils`} tone={color} />
        <Stat label="In degrees" value={`${deg.toFixed(1)}°`} />
        <Stat label="Back bearing" value={`${pad4((bearing + 3200) % 6400)} mils`} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        A back bearing is the same line walked the other way: add 3200 mils, and if that takes you over 6400, take 6400 off. It is how you check you are still on the line you set out on — turn round, sight the feature you left, and the reading should be your bearing plus 3200.
      </p>
    </Card>
  )
}

/** The two holds, stepped, with what each is for. */
const HOLDS = {
  cheek: {
    title: 'Compass-to-cheek',
    use: 'Taking a bearing to something you can see. The most accurate reading the instrument will give you.',
    steps: [
      'Open the lid to about 90° so the sighting wire stands up in front of the glass.',
      'Raise the prism housing until the prism sits parallel to the glass and the scale comes into focus.',
      'Brace the compass in the left palm; the right hand steadies the lid.',
      'Bring the prism up to eye level and rest your thumb against your cheek — the thumb is the stop that makes the hold repeatable.',
      'Line the sighting wire on the object, and read the figure under the hairline through the prism.',
      'Take it three times and use the middle reading. A single reading is a guess with a number on it.',
    ],
  },
  centre: {
    title: 'Centre-hold',
    use: 'Walking on a bearing, and taking a rough bearing on the move. Faster, steadier, and good to roughly one degree.',
    steps: [
      'Open the lid fully, flat at 180°, so the whole instrument lies open in your hands.',
      'Leave the prism housing DOWN — folded flat. You read this hold from above, not through the prism.',
      'Loosen the tightening screw so the card can swing free.',
      'Cup the compass in both hands against your chest, elbows into your sides.',
      'Look down and turn your whole body until the lubber line crosses the azimuth you want.',
      'Walk in the direction the lubber line points, keeping your body square to it.',
    ],
  },
}

export function CompassHolds({ color }: { color: string }) {
  const [hold, setHold] = useState<'cheek' | 'centre'>('cheek')
  const [step, setStep] = useState(0)
  const h = HOLDS[hold]
  const s = Math.min(step, h.steps.length - 1)
  const lid = hold === 'cheek' ? 90 : 180
  return (
    <Card
      title="How to hold it"
      color={color}
      note="One instrument, two drills, and the difference is not the grip — it is whether the prism is up. Prism up and at your cheek is for accuracy; prism down and at your chest is for movement."
    >
      <Pills
        value={hold}
        options={[['cheek', 'Compass-to-cheek'], ['centre', 'Centre-hold']]}
        onChange={(v) => { setHold(v); setStep(0) }}
        label="Hold"
      />
      <svg viewBox="-110 -120 220 180" className="w-full" style={{ maxHeight: 230 }} role="img" aria-label={`${h.title} hold`}>
        {/* Body: head and shoulders, seen from the side. */}
        <g stroke="var(--line)" strokeWidth={2} fill="none">
          <circle cx={-42} cy={-62} r={26} fill="var(--paper-2)" />
          <path d="M-70 -36 q28 20 56 0 l12 60 -80 0 Z" fill="var(--paper-2)" />
        </g>
        {/* Compass, positioned by hold. */}
        <g transform={hold === 'cheek' ? 'translate(-6,-58)' : 'translate(-2,-8)'} style={{ transition: 'transform 0.5s' }}>
          <rect x={-22} y={-7} width={44} height={14} rx={3} fill="var(--surface)" stroke="var(--ink)" strokeWidth={2.5} />
          <g style={{ transition: 'transform 0.5s' }} transform={`rotate(${-lid} -22 -7)`}>
            <rect x={-22} y={-9} width={44} height={3} fill="var(--ink)" />
            <line x1={0} y1={-9} x2={0} y2={-6} stroke="#c0392b" strokeWidth={1.5} />
          </g>
          {/* Prism: up for cheek, folded for centre. */}
          <g transform={hold === 'cheek' ? 'translate(20,-10) rotate(-70)' : 'translate(20,2)'} style={{ transition: 'transform 0.5s' }}>
            <rect x={-4} y={-9} width={8} height={12} fill="#2f6fb5" />
          </g>
          {hold === 'cheek' && (
            <g>
              <line x1={22} y1={-2} x2={70} y2={-2} stroke="#c0392b" strokeWidth={1.5} strokeDasharray="4 3" />
              <text x={34} y={-8} fontSize={9} fill="#c0392b" fontWeight={700}>line of sight</text>
            </g>
          )}
        </g>
        {hold === 'cheek' ? (
          <text x={6} y={-84} fontSize={10} fontWeight={700} fill="var(--ink)">prism UP, thumb to cheek</text>
        ) : (
          <text x={10} y={-20} fontSize={10} fontWeight={700} fill="var(--ink)">prism DOWN, read from above</text>
        )}
        <text x={-100} y={44} fontSize={10} fill="var(--ink-soft)">lid at {lid}°</text>
      </svg>
      <div className="flex flex-wrap items-center gap-2">
        <Btn onClick={() => setStep(Math.max(0, s - 1))} disabled={s === 0}>Back</Btn>
        <span className="font-mono text-xs" style={soft}>
          {s + 1} / {h.steps.length}
        </span>
        <Btn onClick={() => setStep(Math.min(h.steps.length - 1, s + 1))} disabled={s === h.steps.length - 1}>Next</Btn>
      </div>
      <ol className="flex flex-col gap-1">
        {h.steps.map((t, i) => (
          <li
            key={t}
            className="rounded-[var(--radius)] border px-2.5 py-1.5 text-xs leading-relaxed"
            style={{
              borderColor: i === s ? color : 'var(--line)',
              borderWidth: i === s ? 2 : 1,
              background: i === s ? 'var(--surface)' : 'var(--paper-2)',
              opacity: i > s ? 0.5 : 1,
            }}
          >
            <strong>{i + 1}.</strong> {t}
          </li>
        ))}
      </ol>
      <p className="text-xs leading-relaxed" style={soft}>
        <strong>What it is for.</strong> {h.use}
      </p>
    </Card>
  )
}

/** Calibration against a known bearing, and what the correction does to every later reading. */
export function Calibration({ color }: { color: string }) {
  const [reading, setReading] = useState(6350)
  const known = 0
  const error = ((reading - known + 3200) % 6400) - 3200
  const correction = -error
  const [field, setField] = useState(1600)
  return (
    <Card
      title="Calibrating the compass"
      color={color}
      note="Every compass is a little wrong and yours is wrong by a fixed amount. Find that amount once, write it on the back in masking tape, and apply it to every reading for the life of the instrument."
    >
      <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
        <p className="text-xs leading-relaxed">
          Stand at the calibration stone and sight the marker whose true bearing is published — call it {pad4(known)}. Whatever the compass says instead is your error.
        </p>
      </div>
      <Slider label="What your compass reads" value={reading} min={6200} max={6400 + 200} step={25} onChange={setReading} show={pad4(reading)} />
      <div className="flex flex-wrap gap-2">
        <Stat label="Published bearing" value={pad4(known)} />
        <Stat label="Your reading" value={pad4(reading)} />
        <Stat label="Error" value={`${error > 0 ? '+' : ''}${error} mils`} />
        <Stat label="Write on the back" value={`${correction > 0 ? '+' : ''}${correction} mils`} tone={color} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        Reads {pad4(reading)} where it should read {pad4(known)}, so it is reading {Math.abs(error)} mils {error > 0 ? 'high' : 'low'}, and the correction is {correction > 0 ? 'plus' : 'minus'} {Math.abs(correction)}. The label goes on the <em>back</em> of the compass, in masking tape, so it is in your hand when you need it and not in a notebook in your pack.
      </p>
      <Slider label="A bearing taken in the field" value={field} min={0} max={6375} step={25} onChange={setField} show={pad4(field)} />
      <div className="flex flex-wrap items-center gap-2">
        <Stat label="Raw" value={pad4(field)} />
        <span className="font-mono text-lg font-bold">{correction >= 0 ? '+' : '−'}</span>
        <Stat label="Correction" value={`${Math.abs(correction)}`} />
        <span className="font-mono text-lg font-bold">=</span>
        <Stat label="Corrected" value={pad4(field + correction)} tone={color} />
      </div>
    </Card>
  )
}

/** Setting the map: the step people skip, and the reason it matters. */
export function SettingTheMap({ color }: { color: string }) {
  const [set, setSet] = useState(false)
  const [method, setMethod] = useState<'compass' | 'features'>('compass')
  const rot = set ? 0 : -38
  return (
    <Card
      title="Setting the map"
      color={color}
      note="A set map is one whose north points at north, so a road that bends left on the paper bends left in front of you. Until it is set, every judgement you make from it has to be mentally rotated, and under load you will get that rotation wrong."
    >
      <Pills
        value={method}
        options={[['compass', 'By compass'], ['features', 'By features']]}
        onChange={setMethod}
        label="Method"
      />
      <div className="relative overflow-hidden rounded-[var(--radius)]" style={{ background: 'var(--paper-2)' }}>
        <div style={{ transform: `rotate(${rot}deg)`, transition: 'transform 0.7s', transformOrigin: 'center' }}>
          <MapSheet
            window={[61.4, 33.2, 65.4, 36.4]}
            height={280}
            layers={{ relief: true, water: true, vegetation: true, cultural: true, grid: true, labels: false, heights: false }}
            ariaLabel={set ? 'Map set to north' : 'Map held unset'}
          />
        </div>
        <svg viewBox="-40 -40 80 80" width={72} height={72} className="absolute right-2 top-2" aria-hidden>
          <circle cx={0} cy={0} r={34} fill="var(--surface)" stroke="var(--ink)" strokeWidth={2} opacity={0.92} />
          <g transform={`rotate(${-rot})`} style={{ transition: 'transform 0.7s' }}>
            <path d="M0 -26 l7 40 -7 10 -7 -10 Z" fill="#c0392b" />
            <path d="M0 26 l7 -40 -7 -10 -7 10 Z" fill="var(--ink)" opacity={0.5} />
          </g>
          <text x={0} y={-28} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--ink)">N</text>
        </svg>
      </div>
      <Btn onClick={() => setSet(!set)} active={set}>{set ? 'Map is set' : 'Set the map'}</Btn>
      <ol className="flex flex-col gap-1 text-xs leading-relaxed">
        {(method === 'compass'
          ? [
              'Lay the map flat, somewhere the needle is not near metal — not on a vehicle bonnet, not next to a rifle.',
              'Put the compass on the map with its edge along a vertical grid line, north on the card towards the top of the sheet.',
              'Turn the map and the compass together, as one, until the needle settles on north.',
              `If you want it exact, offset by the grid magnetic angle first — ${SHEET.gridMagneticAngle}′ on this sheet, which at map-reading precision you can usually ignore.`,
              'The map is now set. Leave it that way: do not rotate it to read a label.',
            ]
          : [
              'Find two features you can both see and identify on the map — a road junction and a hill, a coastline and a tower.',
              'Turn the map until the line between them on the paper lies along the line between them on the ground.',
              'Check a third feature agrees. Two features can line up in two opposite ways; a third resolves it.',
              'This works with no compass at all, and it is faster than the compass method once you can identify ground.',
            ]
        ).map((t, i) => (
          <li key={t} className="rounded-[var(--radius)] border px-2.5 py-1.5" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
            <strong>{i + 1}.</strong> {t}
          </li>
        ))}
      </ol>
    </Card>
  )
}

/** Measure a grid bearing on the map with the protractor, then convert and walk it. */
export function ProtractorLab({ color }: { color: string }) {
  const [from] = useState<[number, number]>([62.2, 34.1])
  const [to, setTo] = useState<[number, number]>([65.0, 35.4])
  const dE = to[0] - from[0]
  const dN = to[1] - from[1]
  const gridDeg = (Math.atan2(dE, dN) * 180) / Math.PI
  const gridMil = degToMil((gridDeg + 360) % 360)
  const magMil = gridMil - Math.round((SHEET.gridMagneticAngle / 60 / 360) * MILS)
  const dist = Math.hypot(dE, dN)
  return (
    <Card
      title="Taking a bearing off the map"
      color={color}
      note="The protractor measures against the grid, so what comes off the paper is a grid bearing — always. Converting it to magnetic is not an optional refinement; it is the difference between the leg you planned and the leg you walk."
    >
      <MapSheet
        window={[61.4, 33.0, 66.4, 36.6]}
        height={330}
        layers={{ relief: true, water: true, vegetation: false, cultural: true, grid: true, labels: false, heights: true }}
        onPick={(pe, pn) => setTo([pe, pn])}
        ariaLabel="Map extract with a bearing drawn from a fixed origin"
      >
        <line x1={toX(from[0])} y1={toY(from[1] - 1)} x2={toX(from[0])} y2={toY(from[1] + 1.4)} stroke="#2f6fb5" strokeWidth={3} strokeDasharray="8 5" />
        <line x1={toX(from[0])} y1={toY(from[1])} x2={toX(to[0])} y2={toY(to[1])} stroke="#c0392b" strokeWidth={3} />
        <circle cx={toX(from[0])} cy={toY(from[1])} r={7} fill="#c0392b" stroke="#fff" strokeWidth={2} />
        <circle cx={toX(to[0])} cy={toY(to[1])} r={7} fill="#fff" stroke="#c0392b" strokeWidth={3} />
        <path
          d={`M${toX(from[0])} ${toY(from[1]) - 56} A56 56 0 ${gridMil > 3200 ? 1 : 0} 1 ${toX(from[0]) + Math.sin((gridDeg * Math.PI) / 180) * 56} ${toY(from[1]) - Math.cos((gridDeg * Math.PI) / 180) * 56}`}
          fill="none"
          stroke="#c0392b"
          strokeWidth={2}
        />
      </MapSheet>
      <div className="flex flex-wrap gap-2">
        <Stat label="Grid bearing" value={`${pad4(gridMil)} mils`} />
        <Stat label="Grid bearing" value={`${((gridDeg + 360) % 360).toFixed(1)}°`} />
        <Stat label="Magnetic to walk" value={`${pad4(magMil)} mils`} tone={color} />
        <Stat label="Leg length" value={`${(dist * 1000).toFixed(0)} m`} />
        <Stat label="Back bearing" value={`${pad4((gridMil + 3200) % 6400)} mils`} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        Click anywhere on the extract to move the far end of the leg. The blue dashed line is grid north through the origin — the protractor&apos;s zero goes on that line, not on the edge of the paper and not on the needle.
      </p>
    </Card>
  )
}
