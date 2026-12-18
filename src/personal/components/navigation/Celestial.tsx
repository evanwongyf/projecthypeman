import { useState } from 'react'
import { Btn, Card, Pills, Slider, Stat, soft } from '../military/shared'

type Star = { x: number; y: number; m: number; name?: string; hue?: string; lx?: number; ly?: number; anchor?: 'start' | 'end' }
type Pattern = {
  id: string
  label: string
  /** Stars in a local frame, 0–100 in x and y, y increasing downward. */
  stars: Star[]
  /** Lines joining the stars, as index pairs. */
  joins: [number, number][]
  /** The construction that yields a direction. */
  build: { from: number; to: number; extend: number; gives: string; note: string }
  season: string
  found: string
  caution: string
}

// Patterns are drawn schematically, in the proportions they are recognised by rather than to
// catalogue positions: a field card is a recognition aid, not an ephemeris.
const PATTERNS: Pattern[] = [
  {
    id: 'orion',
    label: 'Orion',
    stars: [
      { x: 28, y: 12, m: 1.6, name: 'Betelgeuse', hue: '#ffb184' },
      { x: 66, y: 16, m: 1.6, name: 'Bellatrix' },
      { x: 42, y: 46, m: 2.2, name: 'Alnitak', lx: -5, ly: -4, anchor: 'end' },
      { x: 50, y: 48, m: 1.7, name: 'Alnilam', lx: 0, ly: 11 },
      { x: 58, y: 50, m: 2.2, name: 'Mintaka', lx: 5, ly: -4 },
      { x: 34, y: 82, m: 2.1, name: 'Saiph' },
      { x: 72, y: 80, m: 0.2, name: 'Rigel', hue: '#d8e6ff' },
      { x: 48, y: 62, m: 4.0 },
      { x: 48, y: 68, m: 4.2 },
    ],
    joins: [
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
      [3, 7],
      [7, 8],
    ],
    build: { from: 2, to: 4, extend: 2.2, gives: 'east and west', note: 'The belt is the only asterism in the sky that is useful at every latitude, because Orion sits across the celestial equator.' },
    season: 'Visible from roughly November to March in the evening sky; before dawn in September and October.',
    found: 'Three bright stars in a short straight line, evenly spaced, with a bright orange star above one end and a brilliant blue-white one below the other. Nothing else in the sky looks like it.',
    caution: 'The belt gives you the east–west line, not north. People remember "Orion points east" and then use it as though it pointed north, which puts them ninety degrees out.',
  },
  {
    id: 'plough',
    label: 'The Plough and Polaris',
    stars: [
      { x: 10, y: 54, m: 1.8, name: 'Alkaid' },
      { x: 24, y: 48, m: 2.2, name: 'Mizar', ly: -5 },
      { x: 38, y: 50, m: 1.8, name: 'Alioth' },
      { x: 50, y: 58, m: 3.3, name: 'Megrez', ly: 9 },
      { x: 56, y: 72, m: 2.4, name: 'Phecda' },
      { x: 72, y: 70, m: 2.4, name: 'Merak' },
      { x: 70, y: 54, m: 1.8, name: 'Dubhe', hue: '#ffd9ae' },
      { x: 88, y: 16, m: 2.0, name: 'Polaris' },
    ],
    joins: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
    build: { from: 5, to: 6, extend: 5, gives: 'true north', note: 'The two stars at the outer end of the pan are called the pointers for exactly this reason: extend the line between them five times and you arrive at Polaris.' },
    season: 'All year in the northern hemisphere above about latitude 40°. Low or below the horizon from the tropics, and absent from the southern hemisphere.',
    found: 'Seven stars in a saucepan. The two forming the far side of the pan, away from the handle, are the pointers.',
    caution: 'Polaris is not at the pole — it sits about three quarters of a degree off it and circles the pole once a day. For foot navigation that is negligible; for anything surveyed it is not.',
  },
  {
    id: 'cassiopeia',
    label: 'Cassiopeia',
    stars: [
      { x: 10, y: 70, m: 2.2, name: 'Caph' },
      { x: 30, y: 50, m: 2.2, name: 'Schedar' },
      { x: 50, y: 64, m: 2.5, name: 'Gamma Cas' },
      { x: 70, y: 44, m: 2.7, name: 'Ruchbah' },
      { x: 90, y: 58, m: 3.4, name: 'Segin' },
    ],
    joins: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
    build: { from: 2, to: 1, extend: 3.4, gives: 'the direction of Polaris', note: 'Cassiopeia sits opposite the Plough across the pole, so when one is low the other is high. Between them, something is always available.' },
    season: 'All year in the northern hemisphere; highest in autumn evenings.',
    found: 'A flattened W, or an M depending on the hour. Five stars of similar brightness, which is what distinguishes it from the brighter, unevenly spaced patterns nearby.',
    caution: 'The W is symmetrical enough that it is easy to use the wrong half. The pointer runs from the centre star through the shallower of the two Vs.',
  },
  {
    id: 'crux',
    label: 'The Southern Cross',
    stars: [
      { x: 50, y: 10, m: 1.3, name: 'Gacrux' },
      { x: 56, y: 62, m: 0.8, name: 'Acrux' },
      { x: 26, y: 40, m: 1.3, name: 'Mimosa' },
      { x: 76, y: 34, m: 2.8, name: 'Delta Crucis' },
      { x: 18, y: 70, m: 0.6, name: 'Hadar', ly: 9 },
      { x: 4, y: 80, m: -0.3, name: 'Rigil Kent' },
    ],
    joins: [
      [0, 1],
      [2, 3],
      [4, 5],
    ],
    build: { from: 0, to: 1, extend: 4.5, gives: 'the south celestial pole', note: 'Extend the long axis of the cross four and a half times its own length. There is no star at the south pole, so you drop from that empty point to the horizon.' },
    season: 'All year from the southern hemisphere and from the tropics; best placed from March to June.',
    found: 'Four stars in a kite, with a fifth fainter one inside, and the two bright pointers Alpha and Beta Centauri off to one side. The long axis of the kite is the one to extend.',
    caution: 'The False Cross is larger, dimmer and has no bright pointers beside it, and using it puts you some thirty degrees out. Check for Rigil Kent and Hadar before you trust the cross you have found.',
  },
  {
    id: 'scorpius',
    label: 'Scorpius',
    stars: [
      { x: 14, y: 16, m: 2.6, name: 'Dschubba' },
      { x: 24, y: 26, m: 1.1, name: 'Antares', hue: '#ff8f74' },
      { x: 34, y: 44, m: 2.3, name: 'Tau Sco' },
      { x: 46, y: 62, m: 1.9, name: 'Epsilon' },
      { x: 62, y: 76, m: 2.3, name: 'Mu Sco' },
      { x: 78, y: 70, m: 1.6, name: 'Shaula' },
      { x: 86, y: 58, m: 2.7, name: 'Lesath', ly: -5 },
    ],
    joins: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
    build: { from: 1, to: 5, extend: 1, gives: 'a rough southerly arc', note: 'Scorpius is not a direction-finder so much as a clock: it rises in the south-east and sets in the south-west, so its attitude tells you how far through the night you are.' },
    season: 'Evening skies from May to August, directly overhead from the tropics.',
    found: 'A long curved tail ending in a close bright pair, with a distinctly red star at the head. The red star is Antares — the name means rival of Mars, and it is the reason the colour is worth noticing.',
    caution: 'Treat it as a seasonal and timing reference. Anyone navigating off the tail is reading a curve, and a curve has no single direction.',
  },
]

export function StarFinder({ color }: { color: string }) {
  const [id, setId] = useState('orion')
  const [built, setBuilt] = useState(false)
  const p = PATTERNS.find((x) => x.id === id) ?? PATTERNS[0]
  const a = p.stars[p.build.from]
  const b = p.stars[p.build.to]
  const ex = { x: a.x + (b.x - a.x) * p.build.extend, y: a.y + (b.y - a.y) * p.build.extend }
  const r = (m: number) => Math.max(1.1, 4.6 - m * 0.75)

  return (
    <Card
      title="Patterns worth knowing, and what each one gives you"
      color={color}
      note="A constellation is useful to a navigator only if it yields a line. Everything below is drawn with that line marked, because recognising the pattern and using it are two different skills and only the second one gets you home."
    >
      <Pills value={id} options={PATTERNS.map((x) => [x.id, x.label])} onChange={setId} label="Pattern" />
      <div className="flex flex-wrap items-start gap-4">
        <svg viewBox="-30 -16 158 130" width={360} className="max-w-full rounded-[var(--radius)]" style={{ background: '#101620' }} role="img" aria-label={`${p.label}, with the construction line that gives ${p.build.gives}`}>
          {built && (
            <g>
              <line x1={a.x} y1={a.y} x2={ex.x} y2={ex.y} stroke={color} strokeWidth={0.9} strokeDasharray="3 3" opacity={0.9} />
              <circle cx={ex.x} cy={ex.y} r={3} fill="none" stroke={color} strokeWidth={1.2} />
              <text x={ex.x + 5} y={ex.y + 3} fontSize={6} fill={color} fontWeight="bold">
                {p.build.gives}
              </text>
            </g>
          )}
          {p.joins.map(([i, j], k) => (
            <line key={k} x1={p.stars[i].x} y1={p.stars[i].y} x2={p.stars[j].x} y2={p.stars[j].y} stroke="#6f8ba8" strokeWidth={0.5} opacity={0.75} />
          ))}
          {p.stars.map((s, k) => (
            <g key={k}>
              <circle cx={s.x} cy={s.y} r={r(s.m) + 1.6} fill={s.hue ?? '#cfe2f5'} opacity={0.2} />
              <circle cx={s.x} cy={s.y} r={r(s.m)} fill={s.hue ?? '#f2f7ff'} />
              {s.name && (
                <text
                  x={s.x + (s.lx ?? r(s.m) + 2)}
                  y={s.y + (s.ly ?? 2)}
                  textAnchor={s.anchor ?? 'start'}
                  fontSize={4.6}
                  fill="#9db6cf"
                >
                  {s.name}
                </text>
              )}
            </g>
          ))}
        </svg>
        <div className="flex min-w-56 flex-1 flex-col gap-2">
          <Btn onClick={() => setBuilt(!built)} active={built}>
            {built ? 'Hide the construction' : 'Draw the construction'}
          </Btn>
          <Stat label="Gives you" value={p.build.gives} tone={color} />
          <p className="text-sm leading-relaxed">{p.build.note}</p>
          <div>
            <p className="eyebrow">How you pick it out</p>
            <p className="mt-1 text-sm leading-relaxed">{p.found}</p>
          </div>
          <div>
            <p className="eyebrow">When it is up</p>
            <p className="mt-1 text-sm leading-relaxed" style={soft}>
              {p.season}
            </p>
          </div>
        </div>
      </div>
      <div className="rounded-[var(--radius)] border p-3 text-xs leading-relaxed" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
        <p className="font-bold">The mistake</p>
        <p className="mt-1" style={soft}>
          {p.caution}
        </p>
      </div>
    </Card>
  )
}

/**
 * What the sky actually offers at a given latitude. The point for a reader near the equator
 * is that both pole stars are useless and the belt of Orion is the thing that works.
 */
export function SkyAtLatitude({ color }: { color: string }) {
  const [lat, setLat] = useState(1.3)
  const polaris = lat // altitude of Polaris equals latitude
  const crux = -lat // altitude of the south celestial pole equals the latitude south
  const usable = (alt: number) => alt > 10

  const rows = [
    { what: 'Polaris', alt: polaris, gives: 'true north within a degree', why: 'Its altitude above the horizon equals your latitude, so at the equator it sits on the horizon and at 1°N it is a degree up — inside the haze, the trees and the refraction.' },
    { what: 'South celestial pole', alt: crux, gives: 'true south, by construction from Crux', why: 'The same geometry mirrored. North of the equator the pole itself is below the horizon, though the Cross can still be above it for part of the night.' },
    { what: "Orion's belt", alt: 90 - Math.abs(lat), gives: 'east and west to within a few degrees', why: 'Orion straddles the celestial equator, so the belt rises close to due east and sets close to due west from every latitude on Earth. It is the one pattern that does not care where you are standing.' },
  ]

  return (
    <Card
      title="What the sky gives you where you are"
      color={color}
      note="Celestial navigation textbooks are written for middle latitudes. Near the equator the two pole references are both on the horizon at once, which is a real operational fact and not a footnote."
    >
      <Slider label="Latitude" value={lat} min={-45} max={60} step={0.5} onChange={setLat} show={`${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}`} />
      <svg viewBox="0 0 420 180" width={460} className="max-w-full" role="img" aria-label="Horizon diagram showing the altitude of each celestial reference at the chosen latitude">
        <rect x={0} y={0} width={420} height={150} fill="#101620" />
        <rect x={0} y={150} width={420} height={30} fill="#2b2b28" />
        <line x1={0} y1={150} x2={420} y2={150} stroke="#8a9bb0" strokeWidth={1} />
        {[0, 15, 30, 45, 60, 75, 90].map((alt) => (
          <g key={alt}>
            <line x1={0} y1={150 - (alt / 90) * 140} x2={420} y2={150 - (alt / 90) * 140} stroke="#2e3d4e" strokeWidth={0.6} />
            <text x={4} y={150 - (alt / 90) * 140 - 2} fontSize={7} fill="#6f8ba8">
              {alt}°
            </text>
          </g>
        ))}
        {/* haze and canopy band */}
        <rect x={0} y={150 - (10 / 90) * 140} width={420} height={(10 / 90) * 140} fill="#c0392b" opacity={0.17} />
        <text x={330} y={146} fontSize={7.5} fill="#e08b80">
          haze, trees, refraction
        </text>
        {rows.map((r, k) => {
          const y = 150 - (Math.max(-6, Math.min(90, r.alt)) / 90) * 140
          const x = 110 + k * 110
          const up = r.alt > 0
          return (
            <g key={r.what}>
              <circle cx={x} cy={up ? y : 158} r={4} fill={up && usable(r.alt) ? '#f2f7ff' : '#7a8698'} />
              <text x={x} y={(up ? y : 158) - 9} fontSize={8} textAnchor="middle" fill={usable(r.alt) ? '#f2f7ff' : '#9db6cf'} fontWeight="bold">
                {r.what}
              </text>
              <text x={x} y={(up ? y : 158) + 14} fontSize={7.5} textAnchor="middle" fill={usable(r.alt) ? '#8fd0a8' : '#e08b80'}>
                {up ? `${r.alt.toFixed(1)}° up` : `${Math.abs(r.alt).toFixed(1)}° below`}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Polaris altitude" value={polaris > 0 ? `${polaris.toFixed(1)}°` : 'below horizon'} tone={usable(polaris) ? '#2f9e6e' : '#c0392b'} />
        <Stat label="South pole altitude" value={crux > 0 ? `${crux.toFixed(1)}°` : 'below horizon'} tone={usable(crux) ? '#2f9e6e' : '#c0392b'} />
        <Stat label="Orion's belt at transit" value={`${(90 - Math.abs(lat)).toFixed(0)}° up`} tone="#2f9e6e" />
      </div>
      {Math.abs(lat) < 10 && (
        <p className="text-sm leading-relaxed">
          At {Math.abs(lat).toFixed(1)}° neither pole reference clears the haze. In the tropics the practical celestial references are the rising and setting points of the sun, the belt of Orion, and the overhead passage of Scorpius for time — not a pole star.
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-3">
        {rows.map((r) => (
          <div key={r.what}>
            <p className="eyebrow">{r.what}</p>
            <p className="mt-1 text-xs leading-relaxed" style={soft}>
              {r.why}
            </p>
          </div>
        ))}
      </div>
    </Card>
  )
}

/** The shadow-tip method, which is the daytime half of the same skill. */
export function ShadowStick({ color }: { color: string }) {
  const [t, setT] = useState(0)
  const steps = [
    { t: 'Plant a stick', d: 'A metre or so, upright, on flat clear ground. Upright matters more than tall: a leaning stick traces a shadow that does not lie on a straight line.' },
    { t: 'Mark the tip of the shadow', d: 'A stone or a scratch, exactly at the tip. This mark is the west end of your line, in both hemispheres, because the sun moves from east to west and the shadow therefore moves from west to east.' },
    { t: 'Wait', d: 'Fifteen minutes is enough for a rough line; an hour gives a good one. The longer the wait, the longer the baseline and the smaller the angular error in it.' },
    { t: 'Mark the tip again', d: 'The second mark is the east end. Join the two marks: that line is close to east–west.' },
    { t: 'Stand across it', d: 'Left foot on the first mark, right foot on the second, and you are facing roughly north in the northern hemisphere, roughly south in the southern. Which one depends on where you are, so decide it before you need it.' },
  ]
  const s = Math.min(t, steps.length - 1)
  const cx = 150
  const cy = 120

  return (
    <Card
      title="The shadow-tip method"
      color={color}
      note="The daytime equivalent of a star sight, needing nothing but a stick and patience. Accurate to perhaps ten degrees, which is useless for a bearing and entirely sufficient for deciding which way out of a valley."
    >
      <div className="flex flex-wrap gap-1.5">
        {steps.map((_, k) => (
          <Btn key={k} onClick={() => setT(k)} active={k === s}>
            {k + 1}
          </Btn>
        ))}
      </div>
      <div className="flex flex-wrap items-start gap-4">
        <svg viewBox="0 0 300 170" width={300} className="max-w-full" role="img" aria-label="Shadow stick method diagram">
          <rect x={0} y={0} width={300} height={170} fill="var(--paper-2)" />
          <ellipse cx={cx} cy={cy} rx={120} ry={30} fill="none" stroke="var(--line)" strokeWidth={0.8} />
          <line x1={cx} y1={cy} x2={cx} y2={cy - 52} stroke="var(--ink)" strokeWidth={3} />
          {s >= 1 && (
            <g>
              <line x1={cx} y1={cy} x2={cx - 86} y2={cy + 14} stroke="#9a6b2f" strokeWidth={2.2} opacity={0.8} />
              <circle cx={cx - 86} cy={cy + 14} r={4} fill="#c0392b" />
              <text x={cx - 108} y={cy + 32} fontSize={9} fill="#c0392b" fontWeight="bold">
                mark 1 · west
              </text>
            </g>
          )}
          {s >= 3 && (
            <g>
              <line x1={cx} y1={cy} x2={cx + 74} y2={cy + 20} stroke="#9a6b2f" strokeWidth={2.2} opacity={0.8} />
              <circle cx={cx + 74} cy={cy + 20} r={4} fill="#2f9e6e" />
              <text x={cx + 50} y={cy + 38} fontSize={9} fill="#2f9e6e" fontWeight="bold">
                mark 2 · east
              </text>
              <line x1={cx - 86} y1={cy + 14} x2={cx + 74} y2={cy + 20} stroke={color} strokeWidth={2} />
            </g>
          )}
          {s >= 4 && (
            <g>
              <line x1={cx - 6} y1={cy + 17} x2={cx - 6} y2={cy - 34} stroke={color} strokeWidth={1.6} strokeDasharray="4 3" />
              <text x={cx + 2} y={cy - 36} fontSize={9} fontWeight="bold" fill={color}>
                roughly north
              </text>
            </g>
          )}
          <circle cx={s >= 3 ? 250 : 60} cy={34} r={11} fill="#e0a92a" />
          <text x={s >= 3 ? 226 : 42} y={18} fontSize={9} fill="var(--ink-soft)">
            {s >= 3 ? 'afternoon' : 'morning'}
          </text>
        </svg>
        <div className="min-w-56 flex-1">
          <p className="font-bold">{steps[s].t}</p>
          <p className="mt-1 text-sm leading-relaxed">{steps[s].d}</p>
        </div>
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        Near the equator and near local noon the shadow is short and moves fast through a large angle, which makes the method least reliable exactly when the sun is most obvious. Take the sight mid-morning or mid-afternoon instead.
      </p>
    </Card>
  )
}
