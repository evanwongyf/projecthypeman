import { useMemo, useState } from 'react'
import { Card, Pills, Stat, soft } from '../military/shared'
import { MapSheet } from './Sheet'
import { skyline, skylinePath } from '../../lib/navigation/panorama'
import { height, toX, toY } from '../../lib/navigation/terrain'

type Landmark = {
  id: string
  label: string
  /** Where you are standing. */
  from: [number, number]
  /** The feature itself. */
  at: [number, number]
  ground: string
  paper: string
  tell: string
}

const LANDMARKS: Landmark[] = [
  {
    id: 'summit',
    label: 'A trig point on a summit',
    from: [62.9, 33.9],
    at: [61.8, 34.6],
    ground: 'A rounded top with a concrete pillar on it, standing clear of the trees because a trig pillar is only useful if it can see and be seen. From below, the pillar is a vertical line in a place where everything else is horizontal.',
    paper: 'A small triangle with a dot at its centre and a height beside it. The contours around it close into concentric rings, and the innermost ring is the only place the pillar can be.',
    tell: 'The height printed beside a trig point is the height of the ground, not the top of the pillar. If you are using it as a known elevation, you are standing beside it, not on it.',
  },
  {
    id: 'saddle',
    label: 'A saddle between two tops',
    from: [63.4, 33.6],
    at: [62.3, 35.0],
    ground: 'Two high points with a dip between them, and from the dip the ground falls away to left and right while rising ahead and behind. Standing in a saddle you feel the shape before you see it: the wind comes through from one side.',
    paper: 'An hourglass of contours. Two sets of rings, and between them a pair of contours that bulge towards each other without ever joining.',
    tell: 'A saddle is the only landform that is a low point along one axis and a high point along the other at the same time, which is why it is also the obvious ambush position and the obvious place to be expected.',
  },
  {
    id: 'reentrant',
    label: 'A re-entrant with a stream in it',
    from: [63.0, 33.2],
    at: [63.3, 33.9],
    ground: 'A fold running into the hillside, darker and wetter than the ground on either side, usually with thicker vegetation and often with water in the bottom. It swallows sound and it hides you completely.',
    paper: 'Contours pointing uphill — the V of the contour points towards the higher ground. A blue line in the axis of the V confirms it.',
    tell: 'The V rule is the single most useful thing on a sheet and the most commonly reversed. Water runs in the bottom of a re-entrant, so if a blue line sits in the axis, the V must point uphill. Find the water first and the rule remembers itself.',
  },
  {
    id: 'spur',
    label: 'A spur running down off a ridge',
    from: [62.2, 32.9],
    at: [62.1, 34.1],
    ground: 'A nose of high ground pushing out from the main mass, falling away on both sides. Walking along it you have a view both ways and you are visible from both ways.',
    paper: 'Contours pointing downhill, the mirror of a re-entrant, with no watercourse in the axis.',
    tell: 'Spurs and re-entrants alternate round a hill like the teeth of a gear. If you have found a spur, the re-entrants are the next folds either side, and that alternation is how you count your way round a hillside in poor visibility.',
  },
  {
    id: 'cliff',
    label: 'A cliff line above a reservoir',
    from: [63.2, 34.4],
    at: [62.9, 35.7],
    ground: 'A hard horizontal break in a slope that otherwise runs evenly. Rock shows through, trees stop in a line, and the ground above it is not visible from below at all.',
    paper: 'Contours crowded until they merge, with a hachured or toothed line where they can no longer be drawn apart. The teeth point down the fall.',
    tell: 'Contours cannot cross, so a vertical face has to be drawn with a different symbol. Where you see that symbol, the contour interval has stopped telling you about the slope and the symbol has taken over.',
  },
  {
    id: 'dam',
    label: 'A dam at the end of a reservoir',
    from: [63.1, 34.2],
    at: [64.0, 35.1],
    ground: 'A straight line in a landscape with no other straight lines, water held flat behind it and a sudden drop in front. From below it reads as an embankment; from above, as a path.',
    paper: 'A short heavy line across the neck of a blue area, with the blue flat against it on one side and a stream leaving on the other.',
    tell: 'A dam is a crossing point, an obstacle, a bottleneck and a man-made feature all at once, which makes it one of the few symbols worth planning a route around on its own account.',
  },
  {
    id: 'mangrove',
    label: 'A mangrove coast',
    from: [64.6, 35.8],
    at: [65.4, 36.9],
    ground: 'A green wall at the waterline with no visible ground under it, roots above the mud, and a tide line that moves the edge of the land twice a day. There is no beach to walk and no bank to follow.',
    paper: 'The mangrove wash with its own symbol, between the low-water line and the land. Note how little of the sheet it takes up and how much of your time it would take.',
    tell: 'A coast on a sheet is drawn at a stated tidal datum, printed in the margin. At another state of tide the line you are navigating to is not where the sheet puts it, and in mangrove it can be a few hundred metres out.',
  },
  {
    id: 'mast',
    label: 'A mast on a low knoll',
    from: [63.1, 34.8],
    at: [63.9, 35.9],
    ground: 'Visible from everywhere and useless up close: a mast is the best resection target on the sheet and the worst thing to try to navigate to, because its base sits in whatever cover happens to be there.',
    paper: 'A small circle with a radiating symbol, usually with a spot height. No contour detail at all, because it is a point feature.',
    tell: 'Masts get built and taken down between editions. Check the sheet date in the margin before you shoot a bearing onto one, and never take a fix from a single mast you cannot cross-check.',
  },
]

export function LandmarkPairs({ color }: { color: string }) {
  const [id, setId] = useState('summit')
  const [show, setShow] = useState<'both' | 'ground' | 'paper'>('both')
  const L = LANDMARKS.find((x) => x.id === id) ?? LANDMARKS[0]
  // The view is always centred on the feature, so the panel shows what a reader would be
  // looking at rather than a fixed arc that the feature may or may not fall inside.
  const look = useMemo(() => ((Math.atan2(L.at[0] - L.from[0], L.at[1] - L.from[1]) * 180) / Math.PI + 360) % 360, [L])
  const sky = useMemo(() => skyline(L.from[0], L.from[1], look, 74, 170), [L, look])
  const W = 440
  const H = 190

  // where the feature falls across the panorama
  const dE = L.at[0] - L.from[0]
  const dN = L.at[1] - L.from[1]
  const az = ((Math.atan2(dE, dN) * 180) / Math.PI + 360) % 360
  const rel = ((az - look + 540) % 360) - 180
  const fx = (0.5 + rel / sky.fov) * W
  const dist = Math.hypot(dE, dN)
  const inFrame = Math.abs(rel) < sky.fov / 2

  return (
    <Card
      title="The same feature, on the ground and on the paper"
      color={color}
      note="The view on the left is not a photograph: it is the horizon computed from the same height field the contours on the right are drawn from, seen from the marked standing point. Both panels therefore agree exactly, which a photograph and a sheet almost never do."
    >
      <Pills value={id} options={LANDMARKS.map((x) => [x.id, x.label.replace(/^A /, '')])} onChange={setId} label="Feature" />
      <Pills
        value={show}
        options={[['both', 'Side by side'], ['ground', 'Ground only'], ['paper', 'Map only']]}
        onChange={setShow}
        label="View"
      />

      <div className="flex flex-wrap gap-4">
        {show !== 'paper' && (
          <div className="min-w-64 flex-1">
            <p className="eyebrow mb-1">What you see, facing {String(Math.round(look)).padStart(3, '0')}°</p>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-[var(--radius)]" style={{ border: '1px solid var(--line)' }} role="img" aria-label={`Computed skyline looking at ${L.label}`}>
              <defs>
                <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#cfe0ee" />
                  <stop offset="100%" stopColor="#eae4d6" />
                </linearGradient>
              </defs>
              <rect x={0} y={0} width={W} height={H} fill={`url(#sky-${id})`} />
              {/* far, mid, near, painted back to front */}
              <path d={skylinePath(sky.bands[2], W, H)} fill="#9aa9a4" opacity={0.75} />
              <path d={skylinePath(sky.bands[1], W, H)} fill="#7b8a72" opacity={0.85} />
              <path d={skylinePath(sky.bands[0], W, H)} fill="#55624c" />
              {inFrame && (
                <g>
                  <line x1={fx} y1={10} x2={fx} y2={H - 10} stroke={color} strokeWidth={1.4} strokeDasharray="4 4" />
                  <circle cx={fx} cy={16} r={4} fill={color} />
                  <text x={fx + 7} y={20} fontSize={10} fontWeight="bold" fill={color}>
                    {L.label.replace(/^A /, '')}
                  </text>
                </g>
              )}
              {/* eye level: the 0° line, which is the only measurable thing in a view */}
              <line x1={0} y1={(9 / 12.5) * H} x2={W} y2={(9 / 12.5) * H} stroke="#1d1d1b" strokeWidth={0.7} strokeDasharray="3 5" opacity={0.55} />
              <text x={W - 6} y={(9 / 12.5) * H - 4} fontSize={8.5} textAnchor="end" fill="#1d1d1b" opacity={0.7}>
                eye level · 0°
              </text>
              <text x={6} y={H - 6} fontSize={9} fill="#f2f2ee">
                near ground · middle distance · far skyline
              </text>
            </svg>
          </div>
        )}
        {show !== 'ground' && (
          <div className="min-w-64 flex-1">
            <p className="eyebrow mb-1">What the sheet shows</p>
            <MapSheet
              window={[Math.min(L.from[0], L.at[0]) - 0.9, Math.min(L.from[1], L.at[1]) - 0.8, Math.max(L.from[0], L.at[0]) + 0.9, Math.max(L.from[1], L.at[1]) + 0.8]}
              height={H}
              ariaLabel={`Map extract showing ${L.label}`}
            >
              <g>
                <line x1={toX(L.from[0])} y1={toY(L.from[1])} x2={toX(L.at[0])} y2={toY(L.at[1])} stroke={color} strokeWidth={1.6} strokeDasharray="5 4" />
                <circle cx={toX(L.from[0])} cy={toY(L.from[1])} r={4} fill="var(--ink)" />
                <circle cx={toX(L.at[0])} cy={toY(L.at[1])} r={5} fill="none" stroke={color} strokeWidth={2.4} />
              </g>
            </MapSheet>
          </div>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="eyebrow">On the ground</p>
          <p className="mt-1 text-sm leading-relaxed">{L.ground}</p>
        </div>
        <div>
          <p className="eyebrow">On the paper</p>
          <p className="mt-1 text-sm leading-relaxed">{L.paper}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Stat label="Standing at" value={`${Math.floor(L.from[0])} ${Math.floor(L.from[1])}`} />
        <Stat label="Range to feature" value={`${(dist * 1000).toFixed(0)} m`} />
        <Stat label="Bearing to feature" value={`${String(Math.round(az)).padStart(3, '0')}° grid`} />
        <Stat label="Height at your feet" value={`${height(L.from[0], L.from[1]).toFixed(0)} m`} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        {L.tell}
      </p>
    </Card>
  )
}

type Family = {
  id: string
  label: string
  scale: string
  interval: string
  shows: string
  hides: string
  use: string
  /** how dense the contours would be, for the sketch */
  dense: number
  /** how much cultural detail, for the sketch */
  culture: number
}

const FAMILIES: Family[] = [
  {
    id: 'topo50',
    label: 'Military topographic, 1:50,000',
    scale: '1:50,000 · 1 cm = 500 m',
    interval: '20 m, index every 100 m',
    shows: 'Relief, vegetation type, every track and building, and a grid you can give references on. The standard sheet for a company or platoon operating on foot across several kilometres.',
    hides: 'Anything smaller than about 25 m across, which includes most ditches, individual trees, and the small cliff that stops your chosen route.',
    use: 'Route planning and navigation on foot. This is the sheet the rest of this shelf is about.',
    dense: 3,
    culture: 3,
  },
  {
    id: 'topo25',
    label: 'Topographic, 1:25,000',
    scale: '1:25,000 · 1 cm = 250 m',
    interval: '10 m, index every 50 m',
    shows: 'Field boundaries, individual buildings, the width of a track, and relief fine enough to pick a covered approach down one side of a spur.',
    hides: 'The wider picture. A 1:25,000 sheet of the same ground is four times the paper, so a battalion area becomes an unmanageable stack.',
    use: 'Close country, urban edges, deliberate operations on a known piece of ground.',
    dense: 5,
    culture: 5,
  },
  {
    id: 'topo250',
    label: 'Joint operations graphic, 1:250,000',
    scale: '1:250,000 · 1 cm = 2.5 km',
    interval: '100 m or layer tints',
    shows: 'Main roads, towns, major rivers, airfields, and the general lie of the land. Designed to be read in an aircraft or a vehicle at speed.',
    hides: 'Everything you navigate by on foot. A village is a dot; the re-entrant you planned to use does not exist.',
    use: 'Movement planning, air coordination, and knowing which 1:50,000 sheets to draw.',
    dense: 1,
    culture: 1,
  },
  {
    id: 'ortho',
    label: 'Orthophoto or satellite imagery',
    scale: 'Usually scaled to match a topo sheet',
    interval: 'None — no contours at all',
    shows: 'What is actually there today: the new building, the felled plantation, the track that was never surveyed. Vegetation state and ground going, which no sheet carries.',
    hides: 'Height. An orthophoto is a plan view with no relief information whatever unless a hillshade or contour layer is laid over it, and shadow is a liar about slope.',
    use: 'Confirming a sheet before you rely on it, and briefing people who have never seen the ground.',
    dense: 0,
    culture: 5,
  },
  {
    id: 'nautical',
    label: 'Nautical chart',
    scale: 'Varies by approach',
    interval: 'Depth contours below datum',
    shows: 'Soundings, drying heights, the nature of the bottom, navigational marks, and the tidal datum everything is reduced to. The land is drawn only where it helps you fix from seaward.',
    hides: 'Inland detail entirely. A chart will show a prominent hill and a church spire and nothing between them.',
    use: 'Any approach from the water, and any coastal feature where tide decides where the land is.',
    dense: 2,
    culture: 1,
  },
  {
    id: 'sketch',
    label: 'Field sketch or panorama',
    scale: 'None, or a stated frontage',
    interval: 'None',
    shows: 'What one person could see from one place at one time, with ranges and arcs annotated. The only product on this list that records a point of view rather than a plan.',
    hides: 'Everything outside the arc, and any pretence of measurable position.',
    use: 'Handing over an observation post, describing an arc of fire, and recording ground that no sheet describes usefully.',
    dense: 0,
    culture: 2,
  },
]

export function MapFamilies({ color }: { color: string }) {
  const [id, setId] = useState('topo50')
  const f = FAMILIES.find((x) => x.id === id) ?? FAMILIES[0]
  // a schematic patch of the same square kilometre, drawn at the chosen family's grain
  const rings = f.dense
  const dots = f.culture

  return (
    <Card
      title="Other kinds of map, and what each refuses to tell you"
      color={color}
      note="Every map is a decision about what to leave out. Naming the omission is more useful than praising the detail, because the omission is what will catch you."
    >
      <Pills value={id} options={FAMILIES.map((x) => [x.id, x.label.split(',')[0]])} onChange={setId} label="Map family" />
      <div className="flex flex-wrap items-start gap-4">
        <svg viewBox="0 0 220 180" width={220} className="max-w-full" role="img" aria-label={`Schematic of the same ground at ${f.label}`}>
          <rect x={0} y={0} width={220} height={180} fill={f.id === 'ortho' ? '#6e7a5c' : f.id === 'nautical' ? '#dceaf4' : 'var(--paper-2)'} stroke="var(--ink)" strokeWidth={1.2} />
          {f.id === 'ortho' && (
            <g opacity={0.65}>
              {Array.from({ length: 70 }, (_, k) => (
                <circle key={k} cx={((k * 53) % 210) + 5} cy={((k * 97) % 170) + 5} r={3 + ((k * 7) % 5)} fill={k % 3 ? '#5b6a4a' : '#8a9168'} />
              ))}
            </g>
          )}
          {f.id === 'nautical' &&
            Array.from({ length: 18 }, (_, k) => (
              <text key={k} x={((k * 61) % 200) + 8} y={((k * 83) % 160) + 16} fontSize={8} fill="#1d4e78" fontFamily="ui-monospace, monospace">
                {5 + ((k * 13) % 40)}
              </text>
            ))}
          {Array.from({ length: rings * 2 }, (_, k) => (
            <ellipse key={k} cx={78} cy={92} rx={76 - k * (70 / Math.max(1, rings * 2))} ry={58 - k * (52 / Math.max(1, rings * 2))} fill="none" stroke="#9a6b2f" strokeWidth={k % Math.max(1, Math.round(rings / 2)) === 0 ? 1.4 : 0.7} />
          ))}
          {rings > 0 && (
            <path d="M8 150 Q 60 130 110 146 T 212 128" fill="none" stroke="#2f6fb5" strokeWidth={1.6} />
          )}
          {Array.from({ length: dots * 6 }, (_, k) => (
            <rect key={k} x={((k * 37) % 190) + 12} y={((k * 71) % 150) + 12} width={3 + (k % 3)} height={3 + (k % 2)} fill="var(--ink)" opacity={0.8} />
          ))}
          {f.id === 'sketch' && (
            <g>
              <path d="M6 130 L 60 96 L 104 118 L 150 80 L 214 112 L 214 174 L 6 174 Z" fill="#8a9470" stroke="var(--ink)" strokeWidth={1} />
              <text x={10} y={26} fontSize={9} fill="var(--ink)">
                arc 1200–1800 mils
              </text>
            </g>
          )}
          <text x={6} y={14} fontSize={9} fill={f.id === 'ortho' ? '#fff' : 'var(--ink-soft)'}>
            the same square kilometre
          </text>
        </svg>
        <div className="flex min-w-56 flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <Stat label="Scale" value={f.scale} />
            <Stat label="Contour interval" value={f.interval} />
          </div>
          <div>
            <p className="eyebrow">Tells you</p>
            <p className="mt-1 text-sm leading-relaxed">{f.shows}</p>
          </div>
          <div>
            <p className="eyebrow">Will not tell you</p>
            <p className="mt-1 text-sm leading-relaxed" style={soft}>
              {f.hides}
            </p>
          </div>
          <div>
            <p className="eyebrow">Reach for it when</p>
            <p className="mt-1 text-sm leading-relaxed">{f.use}</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
