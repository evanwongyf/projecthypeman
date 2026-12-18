import { useState } from 'react'
import { Btn, Card, Pills, Stat, soft } from '../military/shared'

type Method = 'quarter' | 'concertina' | 'case' | 'ranger'

type Fold = {
  label: string
  blurb: string
  /** vertical crease positions as fractions of the sheet width */
  v: number[]
  /** horizontal crease positions as fractions of the sheet height */
  h: number[]
  steps: { t: string; d: string }[]
  /** how the folded sheet stacks, as a count of layers under the working face */
  layers: number
  good: string[]
  bad: string[]
}

const FOLDS: Record<Method, Fold> = {
  quarter: {
    label: 'Quarter fold',
    blurb: 'Two creases, four faces. What a sheet arrives in and what most people do without thinking.',
    v: [0.5],
    h: [0.5],
    layers: 3,
    steps: [
      { t: 'Fold in half along the long axis', d: 'Printed side in if the sheet is going straight into a pocket, printed side out if you are about to walk on it. Bring the edges together before you press the crease — a crease set on a skewed edge never lines up again.' },
      { t: 'Fold in half again', d: 'Across the short axis. You now have four faces, one of which is the margin.' },
      { t: 'Note what you lost', d: 'The grid is continuous but your view of it is not: a route that crosses the centre crease has to be read in two sittings, and the crease sits exactly where the sheet will wear through first.' },
    ],
    good: ['Fast', 'No planning', 'Returns flat'],
    bad: ['Working area usually straddles a crease', 'Must be opened fully to re-orient', 'Wear concentrates at the centre'],
  },
  concertina: {
    label: 'Concertina (accordion) fold',
    blurb: 'The standard field fold. Alternating creases both ways, so any panel can be brought to the top without unfolding the rest.',
    v: [0.25, 0.5, 0.75],
    h: [0.5],
    layers: 7,
    steps: [
      { t: 'Lay the sheet face up and square it', d: 'Flat ground, no wind, and get the sheet genuinely square to you. Every later crease inherits the error in this one.' },
      { t: 'Fold the long axis in half, then into quarters alternating', d: 'Valley, mountain, valley. Each panel ends up a quarter of the sheet width, and the alternation is what lets the stack open like a fan instead of a parcel.' },
      { t: 'Fold the short axis in half', d: 'One crease only. More than one and the fan stops working — you cannot pull a middle panel up without lifting its neighbours.' },
      { t: 'Check the fan', d: 'Hold the folded sheet by the spine and riffle it. Any panel should come to the face in one movement. If a panel drags its neighbour, a crease has gone the wrong way: reverse it now, while the paper is still fresh.' },
      { t: 'Crease hard, once', d: 'Thumbnail or the back of a spoon, one pass. Paper remembers the first hard crease and resents the second; a crease re-set in the opposite direction is where the sheet tears.' },
    ],
    good: ['Any panel to the face in one move', 'Opens one-handed', 'Fits a thigh pocket', 'Wear spreads over eight creases'],
    bad: ['Takes a minute to set up properly', 'Needs flat ground and no wind', 'Easy to get a crease backwards the first time'],
  },
  case: {
    label: 'Fold to the map case window',
    blurb: 'Not a fold of the sheet so much as a fold around the task: the area of operations is folded to sit in the case window with its margin scale visible.',
    v: [0.18, 0.62],
    h: [0.22, 0.7],
    layers: 5,
    steps: [
      { t: 'Find the box your task sits in', d: 'Mark the four corner grid squares of the area you will actually work in. Be generous: add a square on every side for the leg you did not plan.' },
      { t: 'Fold the surplus behind, not away', d: 'The unused parts fold behind the working face. Nothing is cut and nothing is lost, so the moment the task shifts you unfold rather than go back to stores for a fresh sheet.' },
      { t: 'Bring a scale into the window', d: 'Fold so that one bar scale and the grid magnetic angle stay visible at an edge of the window. Measuring against a scale you cannot see means estimating, and estimating under contact means guessing.' },
      { t: 'Seat it in the case', d: 'Printed face against the clear panel, pressed out from the centre so no air pocket distorts the grid when you read through it.' },
      { t: 'Mark the case, not the map', d: 'Chinagraph or alcohol pen on the outside of the clear panel. The sheet underneath stays issuable, and a compromised case is destroyed without destroying the map.' },
    ],
    good: ['Working area always in view', 'Writing surface that wipes clean', 'Rain and mud handled by the case'],
    bad: ['Only covers the folded-in area', 'Case glare at night and under white light', 'Re-folding to a new area takes it out of service'],
  },
  ranger: {
    label: 'Roll (ranger roll)',
    blurb: 'No creases at all. Rolled around a tube or on itself and stowed in a cylinder.',
    v: [],
    h: [],
    layers: 1,
    steps: [
      { t: 'Roll printed side in', d: 'Printed side inward protects the ink and keeps the roll from catching. Start from the long edge and keep the roll loose: a tight roll sets its own curl.' },
      { t: 'Stow in something rigid', d: 'A section of pipe, a poster tube, a cut water bottle. A roll in a soft bag is worse than a fold, because it crushes into random creases instead of planned ones.' },
      { t: 'Flatten before use', d: 'Roll it backwards over a knee or under a pack for a minute. A map that will not lie flat cannot be used with a protractor.' },
    ],
    good: ['No creases to wear through', 'No crease ever crosses the working area', 'Best for a sheet that must stay archival'],
    bad: ['Will not lie flat without coaxing', 'Needs a rigid container', 'Useless in a pocket', 'Cannot be read while rolled'],
  },
}

export function FoldLab({ color }: { color: string }) {
  const [m, setM] = useState<Method>('concertina')
  const [step, setStep] = useState(0)
  const f = FOLDS[m]
  const s = Math.min(step, f.steps.length - 1)
  const W = 300
  const H = 210
  // creases revealed progressively: the vertical set on step 1, horizontal on step 2
  const showV = m === 'ranger' ? false : s >= 1
  const showH = m === 'ranger' ? false : s >= 2

  return (
    <Card
      title="Folding a sheet"
      color={color}
      note="A fold is a decision about which part of the sheet you expect to need and where you are willing to let it wear out. Making that decision in the light, before you move, is the whole of the technique."
    >
      <Pills
        value={m}
        options={(Object.keys(FOLDS) as Method[]).map((k) => [k, FOLDS[k].label])}
        onChange={(v) => { setM(v); setStep(0) }}
        label="Folding method"
      />
      <p className="text-sm leading-relaxed">{f.blurb}</p>

      <div className="flex flex-wrap items-start gap-4">
        <svg viewBox={`-10 -10 ${W + 80} ${H + 76}`} width={W + 40} className="max-w-full" role="img" aria-label={`${f.label}: crease pattern and resulting stack`}>
          {/* the sheet */}
          <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={1.4} />
          {/* a hint of map content so the creases read as crossing something */}
          <g opacity={0.5}>
            <path d={`M10 ${H * 0.7} Q ${W * 0.3} ${H * 0.55} ${W * 0.55} ${H * 0.72} T ${W - 8} ${H * 0.6}`} fill="none" stroke="#2f6fb5" strokeWidth={1.4} />
            <path d={`M${W * 0.1} 16 L ${W * 0.42} ${H * 0.48} L ${W * 0.78} ${H * 0.3}`} fill="none" stroke="#c0392b" strokeWidth={1.2} />
            {[0.3, 0.45, 0.6].map((_t, k) => (
              <ellipse key={k} cx={W * 0.3} cy={H * 0.34} rx={40 - k * 12} ry={26 - k * 8} fill="none" stroke="#9a6b2f" strokeWidth={1} />
            ))}
          </g>
          {/* margin band */}
          <rect x={0} y={H - 18} width={W} height={18} fill="var(--surface)" stroke="var(--line)" strokeWidth={0.8} />
          <text x={6} y={H - 6} fontSize={8} fill="var(--ink-soft)">
            margin · bar scale · grid magnetic angle
          </text>
          {showV &&
            f.v.map((t, k) => (
              <line key={k} x1={t * W} y1={-4} x2={t * W} y2={H + 4} stroke={color} strokeWidth={1.6} strokeDasharray={k % 2 ? '2 3' : '7 4'} />
            ))}
          {showH &&
            f.h.map((t, k) => (
              <line key={k} x1={-4} y1={t * H} x2={W + 4} y2={t * H} stroke={color} strokeWidth={1.6} strokeDasharray="7 4" />
            ))}
          {m === 'case' && s >= 1 && (
            <rect x={f.v[0] * W} y={f.h[0] * H} width={(f.v[1] - f.v[0]) * W} height={(f.h[1] - f.h[0]) * H} fill={color} fillOpacity={0.18} stroke={color} strokeWidth={2} />
          )}
          {m === 'ranger' && (
            <g>
              <path d={`M${W - 60} 10 a 26 26 0 1 1 0 52`} fill="none" stroke={color} strokeWidth={2} />
              <path d={`M${W - 60} 18 a 18 18 0 1 1 0 36`} fill="none" stroke={color} strokeWidth={1.4} opacity={0.6} />
            </g>
          )}
          {/* edge-on stack */}
          <g transform={`translate(0 ${H + 22})`}>
            <text x={0} y={-4} fontSize={9} fill="var(--ink-soft)">
              edge on, after folding
            </text>
            {m === 'ranger' ? (
              <g>
                <circle cx={30} cy={16} r={14} fill="none" stroke="var(--ink)" strokeWidth={1.4} />
                <circle cx={30} cy={16} r={5} fill="none" stroke="var(--line)" strokeWidth={1} />
                <text x={52} y={20} fontSize={10} fill="var(--ink-soft)">
                  one continuous layer, no crease
                </text>
              </g>
            ) : (
              <g>
                {Array.from({ length: f.layers }, (_, k) => (
                  <line key={k} x1={10 + (k % 2 ? 0 : 4)} y1={6 + k * 4} x2={10 + 150 - (k % 2 ? 0 : 4)} y2={6 + k * 4} stroke={k === 0 ? color : 'var(--ink)'} strokeWidth={k === 0 ? 2.4 : 1.2} opacity={k === 0 ? 1 : 0.55} />
                ))}
                <text x={172} y={16} fontSize={10} fill="var(--ink-soft)">
                  {f.layers + 1} layers · working face on top
                </text>
              </g>
            )}
          </g>
        </svg>

        <div className="flex min-w-56 flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-1.5">
            {f.steps.map((_, k) => (
              <Btn key={k} onClick={() => setStep(k)} active={k === s}>
                {k + 1}
              </Btn>
            ))}
          </div>
          <p className="font-bold">{f.steps[s].t}</p>
          <p className="text-sm leading-relaxed">{f.steps[s].d}</p>
          <div className="mt-1 grid gap-2 sm:grid-cols-2">
            <div>
              <p className="eyebrow">Buys you</p>
              <ul className="mt-1 list-disc pl-4 text-xs leading-relaxed">
                {f.good.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Costs you</p>
              <ul className="mt-1 list-disc pl-4 text-xs leading-relaxed" style={soft}>
                {f.bad.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

type Proof = {
  id: string
  label: string
  how: string[]
  water: number
  wear: number
  write: number
  weight: number
  reversible: boolean
  note: string
}

const PROOFS: Proof[] = [
  {
    id: 'case',
    label: 'Map case',
    how: [
      'Fold the working area to the window and seat the sheet printed-side against the clear panel.',
      'Press out from the centre so no air pocket sits over the grid.',
      'Close the flap and run a thumb along the seal; most leaks are a seal that was never closed, not a seal that failed.',
      'Mark the outside of the panel with chinagraph or an alcohol pen, never the sheet.',
    ],
    water: 4,
    wear: 4,
    write: 5,
    weight: 3,
    reversible: true,
    note: 'The issued answer, and the only one that gives you a writing surface you can wipe. Its weakness is that it protects only the folded-in area, and the clear panel glares under white light and moonlight alike.',
  },
  {
    id: 'tape',
    label: 'Tape method',
    how: [
      'Fold the sheet to its final working pattern first. Tape applied flat and folded afterwards cracks along every crease.',
      'Lay clear packing tape in overlapping strips across the back of each panel, overlapping each strip by about a centimetre.',
      'Turn it over and tape the printed face the same way, strips running the other direction.',
      'Trim flush at the sheet edge, then re-crease by hand: the tape has stiffened the paper and the old creases need persuading.',
      'Leave the fold lines un-taped on one face if you want the sheet to keep folding easily — a taped crease is a hinge that will eventually split.',
    ],
    water: 3,
    wear: 4,
    write: 3,
    weight: 1,
    reversible: false,
    note: 'Cheap, field-expedient, and permanent. Grease pencil and alcohol pen both work on the tape. The trade is that the sheet is now stiff, slightly glossy, and can never be returned to stores in issuable condition.',
  },
  {
    id: 'laminate',
    label: 'Heat laminate',
    how: [
      'Trim the margin only if you have photographed or copied it first — the scale and the grid magnetic angle live there.',
      'Laminate in one pass at the lowest temperature that seals; heat shrinks paper unevenly and a shrunk sheet lies about distance.',
      'Measure a known grid interval against a ruler afterwards and write the measured interval on the sheet if it has moved.',
    ],
    water: 5,
    wear: 5,
    write: 4,
    weight: 2,
    reversible: false,
    note: 'The most durable and the most dangerous. Lamination can shrink a sheet by a percent or more, which is 500 m across a 1:50,000 sheet, and the grid squares no longer match the romer you are reading them with.',
  },
  {
    id: 'bag',
    label: 'Zip bag',
    how: [
      'Fold to the working area, slide in, press the air out from the bottom, then seal.',
      'Fold the sealed end over once and tape it down so the zip is not the thing taking the strain.',
      'Carry a spare bag: the failure mode is a puncture, not a leak, and a punctured bag holds water against the sheet instead of off it.',
    ],
    water: 4,
    wear: 2,
    write: 2,
    weight: 1,
    reversible: true,
    note: 'Light, silent, replaceable and instantly available. It abrades and punctures quickly in a pocket with anything sharp, and it is the only option on this list that will happily keep water in.',
  },
  {
    id: 'spray',
    label: 'Fixative or wax',
    how: [
      'Test on the margin first, outside the printed area.',
      'Two light coats, each allowed to dry, rather than one heavy one. A heavy coat lifts the ink.',
      'Expect the sheet to darken and the blues to go slightly green; check that you can still tell a stream from a track before you rely on it.',
    ],
    water: 2,
    wear: 2,
    write: 1,
    weight: 1,
    reversible: false,
    note: 'Keeps a drizzle off and nothing more. Worth knowing because it is what you can improvise from a stores shelf, not because it is good.',
  },
]

const BARS: [keyof Proof & ('water' | 'wear' | 'write' | 'weight'), string][] = [
  ['water', 'Keeps water off'],
  ['wear', 'Survives handling'],
  ['write', 'Can be written on'],
  ['weight', 'Bulk and weight'],
]

export function WeatherProof({ color }: { color: string }) {
  const [id, setId] = useState('case')
  const p = PROOFS.find((x) => x.id === id) ?? PROOFS[0]

  return (
    <Card
      title="Weatherproofing"
      color={color}
      note="Paper maps fail in three ways: they get wet, they wear through at the creases, and they get marked in a way that cannot be undone. Every method below trades one of those against the others, and the bulk column is not a joke — a method you leave behind protects nothing."
    >
      <Pills value={id} options={PROOFS.map((x) => [x.id, x.label])} onChange={setId} label="Weatherproofing method" />
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-56 flex-1">
          <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed">
            {p.how.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ol>
        </div>
        <div className="flex min-w-48 flex-col gap-2">
          {BARS.map(([k, label]) => (
            <div key={k}>
              <p className="flex justify-between text-[11px] font-bold">
                <span>{label}</span>
                <span className="font-mono" style={soft}>
                  {p[k]}/5
                </span>
              </p>
              <div className="mt-1 h-2 overflow-hidden rounded-full" style={{ background: 'var(--paper-2)' }}>
                <div className="h-full rounded-full" style={{ width: `${(p[k] as number) * 20}%`, background: k === 'weight' ? '#e07b2a' : color }} />
              </div>
            </div>
          ))}
          <Stat label="Reversible" value={p.reversible ? 'yes — sheet stays issuable' : 'no — the sheet is now yours'} tone={p.reversible ? '#2f9e6e' : '#c0392b'} />
        </div>
      </div>
      <p className="text-sm leading-relaxed">{p.note}</p>
      {(id === 'laminate' || id === 'tape') && (
        <div className="rounded-[var(--radius)] border p-3 text-xs leading-relaxed" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
          <p className="font-bold">Check the scale afterwards, every time.</p>
          <p className="mt-1" style={soft}>
            Lay a steel rule across ten grid intervals and compare with the printed bar scale. On a 1:50,000 sheet, ten intervals should measure 200 mm. If it reads 198 mm the sheet has shrunk one percent, every distance you measure is one percent short, and a 10 km leg is 100 m wrong before you have made a single error of your own.
          </p>
        </div>
      )}
    </Card>
  )
}
