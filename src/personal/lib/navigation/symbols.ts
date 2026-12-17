// The map's symbol set, drawn rather than photographed, so every symbol can be shown at
// any size, in the legend and on the sheet itself, from one definition. The families and
// the colour rule follow the convention used on topographic map sheets: man-made features
// in black, main roads and special features in red, relief in brown, water in blue,
// vegetation in green.

export type Family = 'cultural' | 'relief' | 'water' | 'vegetation'

export type SymbolKind = 'line' | 'point' | 'area'

export type MapSymbol = {
  id: string
  name: string
  family: Family
  kind: SymbolKind
  /** What it is on the ground, in one line. */
  what: string
  /** How to tell it apart from the symbol it is most often confused with. */
  tell?: string
  tags?: string[]
}

export const FAMILY_COLOR: Record<Family, string> = {
  cultural: 'var(--ink)',
  relief: '#9a6b2f',
  water: '#2f6fb5',
  vegetation: '#3f8a4a',
}

export const FAMILY_LABEL: Record<Family, string> = {
  cultural: 'Cultural (man-made)',
  relief: 'Relief',
  water: 'Water',
  vegetation: 'Vegetation',
}

export const FAMILY_RULE: Record<Family, string> = {
  cultural: 'Black, with main roads and other special features picked out in red.',
  relief: 'Brown: the shape of the ground, drawn as contours and heights.',
  water: 'Blue: anything that is water, holds water or carries it.',
  vegetation: 'Green: what is growing on the ground, and how thick it is.',
}

export const SYMBOLS: MapSymbol[] = [
  // ── cultural ───────────────────────────────────────────────────────────
  { id: 'expressway', name: 'Expressway', family: 'cultural', kind: 'line', what: 'A grade-separated highway, drawn as the heaviest red road on the sheet.', tell: 'Heavier and redder than a main road, and it never ends at a junction with a track.', tags: ['road', 'highway', 'pie', 'bke'] },
  { id: 'main-road', name: 'Main road', family: 'cultural', kind: 'line', what: 'A sealed through road, in red, with kilometre posts along it.', tell: 'Red like an expressway but thinner, and it meets other roads at ordinary junctions.', tags: ['road', 'trunk'] },
  { id: 'secondary-1', name: 'Secondary road, class I', family: 'cultural', kind: 'line', what: 'A sealed road of lesser importance, drawn as a thinner orange-red line.', tags: ['road'] },
  { id: 'secondary-2', name: 'Secondary road, class II', family: 'cultural', kind: 'line', what: 'A minor sealed or metalled road, thinner again.', tags: ['road'] },
  { id: 'track', name: 'Track', family: 'cultural', kind: 'line', what: 'An unsealed vehicle route: passable by vehicle in good conditions, not in bad.', tell: 'Two thin grey casing lines with nothing between them; a footpath is a dashed single line.', tags: ['trail', 'unsealed'] },
  { id: 'footpath', name: 'Footpath', family: 'cultural', kind: 'line', what: 'A walking route only, drawn as a dashed line.', tell: 'Dashed and single. A track is a pair of lines; a boundary dash is longer and interrupted by dots.', tags: ['trail', 'path'] },
  { id: 'railway', name: 'Railway', family: 'cultural', kind: 'line', what: 'A railway line, drawn with cross ticks along it.', tell: 'Ticks across the line. A monorail carries ticks too, but finer and far closer together.', tags: ['rail', 'train'] },
  { id: 'bridge', name: 'Road bridge', family: 'cultural', kind: 'point', what: 'Where a road crosses over water or another road, drawn as a break with splayed ends.', tags: ['crossing'] },
  { id: 'tunnel', name: 'Underground tunnel', family: 'cultural', kind: 'line', what: 'A route running below the surface, drawn as a heavy dashed line.', tags: ['underground'] },
  { id: 'building', name: 'Individual building', family: 'cultural', kind: 'point', what: 'A single building large enough to be plotted in its own right.', tags: ['house', 'structure'] },
  { id: 'built-up', name: 'Built-up area', family: 'cultural', kind: 'area', what: 'A block of continuous development, shown as a tinted area rather than building by building.', tags: ['town', 'estate', 'urban'] },
  { id: 'church', name: 'Church', family: 'cultural', kind: 'point', what: 'A place of worship with a cross.', tell: 'Cross on top. The mosque has a crescent, the Chinese temple a squared top, the Hindu temple a trident.', tags: ['worship', 'religion'] },
  { id: 'mosque', name: 'Mosque', family: 'cultural', kind: 'point', what: 'A place of worship marked with a crescent.', tags: ['worship', 'religion', 'masjid'] },
  { id: 'temple-ch', name: 'Chinese temple', family: 'cultural', kind: 'point', what: 'A place of worship with a squared, tiered top.', tags: ['worship', 'religion'] },
  { id: 'temple-hin', name: 'Hindu temple', family: 'cultural', kind: 'point', what: 'A place of worship marked with a trident.', tags: ['worship', 'religion'] },
  { id: 'cemetery', name: 'Cemetery', family: 'cultural', kind: 'area', what: 'A burial ground, shown as a dotted outline labelled Cemy.', tags: ['graveyard', 'burial'] },
  { id: 'quarry', name: 'Quarry', family: 'cultural', kind: 'point', what: 'A working or disused excavation, drawn as a hatched crescent cut into the ground.', tags: ['pit', 'granite'] },
  { id: 'rifle-range', name: 'Rifle range', family: 'cultural', kind: 'point', what: 'A range, drawn as a long box with the firing lanes ruled across it.', tags: ['range', 'training'] },
  { id: 'lighthouse', name: 'Lighthouse', family: 'cultural', kind: 'point', what: 'A fixed light marking the coast, drawn with rays.', tell: 'Rays going outwards. A beacon is a plain tower; a buoy floats, so it sits in the water with no legs.', tags: ['light', 'coast'] },
  { id: 'wireless-mast', name: 'Wireless mast', family: 'cultural', kind: 'point', what: 'A radio or transmission mast.', tell: 'A plain mast with a dot above. Easy to confuse with a trigonometrical station, which is a triangle with a dot inside.', tags: ['radio', 'tower', 'antenna'] },
  { id: 'beacon', name: 'Beacon', family: 'cultural', kind: 'point', what: 'A fixed navigation mark, with or without a light.', tags: ['navigation', 'mark'] },
  { id: 'buoy', name: 'Buoy', family: 'cultural', kind: 'point', what: 'A floating navigation mark, with or without a light.', tags: ['navigation', 'mark', 'sea'] },
  { id: 'boundary-intl', name: 'International boundary', family: 'cultural', kind: 'line', what: 'A national border, drawn as a heavy dash-and-cross band.', tags: ['border'] },
  { id: 'boundary-dist', name: 'District boundary', family: 'cultural', kind: 'line', what: 'An administrative boundary, drawn dash-dot.', tell: 'Dash, dot, dash. A footpath is dashes alone.', tags: ['border', 'admin'] },
  { id: 'fence', name: 'Fence', family: 'cultural', kind: 'line', what: 'A fence line, drawn as a thin line with uprights.', tags: ['barrier'] },
  { id: 'mrt', name: 'MRT station', family: 'cultural', kind: 'point', what: 'A rapid transit station.', tags: ['metro', 'rail', 'station'] },

  // ── relief ─────────────────────────────────────────────────────────────
  { id: 'contour', name: 'Contour', family: 'relief', kind: 'line', what: 'An imaginary line joining every point at the same height. On this sheet the interval is 20 m.', tell: 'Contours never cross and never split. If two seem to merge, you are looking at a cliff.', tags: ['height', 'elevation', 'relief'] },
  { id: 'index-contour', name: 'Index contour', family: 'relief', kind: 'line', what: 'Every fifth contour, drawn heavier and labelled with its height so elevations can be read quickly.', tell: 'Thicker, and it carries a number written into a gap in the line.', tags: ['height', 'elevation'] },
  { id: 'supp-contour', name: 'Supplementary contour', family: 'relief', kind: 'line', what: 'A dashed contour at half the interval, added where the ground is too flat for the normal interval to say anything.', tell: 'Dashed, not solid, and the margin note gives its interval separately.', tags: ['height', 'flat'] },
  { id: 'cliff', name: 'Cliff', family: 'relief', kind: 'line', what: 'Ground too steep to carry separate contours, drawn with ticks on the downhill side.', tags: ['steep', 'crag'] },
  { id: 'trig', name: 'Trigonometrical station', family: 'relief', kind: 'point', what: 'A fixed surveying station whose position and height are known precisely. Its height is printed beside it.', tell: 'A triangle with a dot at its centre. A wireless mast has no triangle; a spot height has no symbol at all, only a dot and a number.', tags: ['survey', 'trig', 'station', 'geodetic'] },
  { id: 'spot-height', name: 'Spot height', family: 'relief', kind: 'point', what: 'An exact point with its height above the datum printed beside it, and no other marking.', tell: 'Just a small dot and a number. A bench mark has an arrow head pointing at it.', tags: ['height', 'elevation'] },
  { id: 'bench-mark', name: 'Bench mark', family: 'relief', kind: 'point', what: 'A permanently marked point of known height, used for levelling.', tags: ['height', 'survey', 'levelling'] },

  // ── water ──────────────────────────────────────────────────────────────
  { id: 'stream', name: 'Stream', family: 'water', kind: 'line', what: 'A watercourse too narrow to show both banks, drawn as a single blue line.', tell: 'One line. A double-line river shows both banks with water tinted between them.', tags: ['river', 'sungei', 'creek'] },
  { id: 'river', name: 'Double line river', family: 'water', kind: 'line', what: 'A watercourse wide enough that both banks are plotted, with the water tinted between them.', tags: ['river', 'sungei'] },
  { id: 'coastline', name: 'Coastline', family: 'water', kind: 'line', what: 'The line where the land meets the sea: on this sheet, the zero contour.', tags: ['shore', 'sea', 'beach'] },
  { id: 'pier', name: 'Pier / jetty', family: 'water', kind: 'point', what: 'A structure built out into the water.', tell: 'A thin arm off the shore. A breakwater is heavier and usually detached or hooked.', tags: ['jetty', 'wharf', 'dock'] },
  { id: 'breakwater', name: 'Breakwater', family: 'water', kind: 'line', what: 'A barrier built to take the force of the sea off a harbour.', tags: ['harbour', 'mole'] },
  { id: 'reservoir', name: 'Reservoir', family: 'water', kind: 'area', what: 'An impounded body of fresh water, tinted blue with a firm outline.', tags: ['lake', 'water', 'catchment'] },
  { id: 'dam', name: 'Dam', family: 'water', kind: 'point', what: 'The wall holding a reservoir back, drawn across the valley it closes.', tags: ['wall', 'barrage'] },
  { id: 'pond', name: 'Pond', family: 'water', kind: 'area', what: 'A small standing body of water.', tags: ['water'] },
  { id: 'water-tank', name: 'Water tank', family: 'water', kind: 'point', what: 'A storage tank, drawn as a small blue square or circle.', tell: 'A service reservoir is a larger rectangle; a well is a small open circle.', tags: ['tank', 'storage'] },
  { id: 'well', name: 'Well', family: 'water', kind: 'point', what: 'A well, drawn as a small open circle.', tags: ['water point'] },
  { id: 'canal', name: 'Canal / drain', family: 'water', kind: 'line', what: 'An engineered water channel, drawn with straight, hard edges.', tell: 'Straightness is the giveaway: a stream wanders, a drain does not.', tags: ['drain', 'channel'] },
  { id: 'swamp-fresh', name: 'Fresh water swamp', family: 'water', kind: 'area', what: 'Permanently wet ground inland, drawn as blue tufts over a pale tint.', tell: 'A tidal swamp sits against the coast and is drawn in green with the mangrove pattern.', tags: ['marsh', 'wet', 'bog'] },
  { id: 'sand', name: 'Sand', family: 'water', kind: 'area', what: 'A sand bank or beach, stippled.', tags: ['beach', 'bank'] },
  { id: 'mud', name: 'Mud', family: 'water', kind: 'area', what: 'Tidal mud, drawn with a looser, dirtier stipple than sand.', tags: ['tidal', 'flat'] },
  { id: 'rock-awash', name: 'Rock awash', family: 'water', kind: 'point', what: 'A rock at about the level of the water: a hazard, marked with a cross of dots.', tell: 'A submerged rock is drawn with a dotted ring; an exposed rock is a solid blob.', tags: ['hazard', 'reef', 'sea'] },

  // ── vegetation ─────────────────────────────────────────────────────────
  { id: 'primary-forest', name: 'Primary forest', family: 'vegetation', kind: 'area', what: 'Mature, uncleared forest: the densest green, with a heavy irregular tree pattern.', tell: 'Darker and denser than secondary forest, which is a lighter tint with a sparser pattern.', tags: ['jungle', 'forest', 'dense'] },
  { id: 'secondary-forest', name: 'Secondary forest', family: 'vegetation', kind: 'area', what: 'Regrown forest on land once cleared: lighter, with a thinner pattern.', tags: ['forest', 'regrowth', 'belukar'] },
  { id: 'mangrove', name: 'Mangrove', family: 'vegetation', kind: 'area', what: 'Tidal forest on the shoreline, drawn with a looping pattern over a wet tint.', tell: 'It only ever occurs against the water. Inland tufts are swamp, not mangrove.', tags: ['tidal', 'coast', 'swamp'] },
  { id: 'scrub', name: 'Scrub / lalang', family: 'vegetation', kind: 'area', what: 'Low, coarse growth, drawn as scattered short strokes.', tags: ['lalang', 'bush', 'grass'] },
  { id: 'grassfield', name: 'Grassfield', family: 'vegetation', kind: 'area', what: 'Open grass, drawn as a pale tint with fine tufts.', tags: ['field', 'open'] },
  { id: 'park', name: 'Park', family: 'vegetation', kind: 'area', what: 'Managed open ground with planting.', tags: ['garden', 'green'] },
  { id: 'rubber', name: 'Rubber', family: 'vegetation', kind: 'area', what: 'A rubber plantation, drawn as regularly spaced tree marks.', tell: 'Regular spacing means a plantation. Forest is irregular.', tags: ['plantation', 'estate'] },
  { id: 'coconut', name: 'Coconut', family: 'vegetation', kind: 'area', what: 'A coconut plantation, with its own regular tree mark.', tags: ['plantation', 'palm'] },
  { id: 'oil-palm', name: 'Oil palm', family: 'vegetation', kind: 'area', what: 'An oil palm plantation, drawn as regular T-shaped marks.', tags: ['plantation', 'palm'] },
]

export const BY_ID: Record<string, MapSymbol> = Object.fromEntries(SYMBOLS.map((s) => [s.id, s]))

/** The pairs worth drilling, because they are the ones actually mistaken for each other. */
export const CONFUSABLE: [string, string][] = [
  ['trig', 'wireless-mast'],
  ['spot-height', 'bench-mark'],
  ['track', 'footpath'],
  ['boundary-dist', 'footpath'],
  ['stream', 'canal'],
  ['primary-forest', 'secondary-forest'],
  ['mangrove', 'swamp-fresh'],
  ['pier', 'breakwater'],
  ['rubber', 'primary-forest'],
  ['contour', 'index-contour'],
]

export function search(q: string): MapSymbol[] {
  const t = q.trim().toLowerCase()
  if (!t) return SYMBOLS
  return SYMBOLS.filter((s) => `${s.name} ${s.what} ${s.tell ?? ''} ${(s.tags ?? []).join(' ')} ${FAMILY_LABEL[s.family]}`.toLowerCase().includes(t))
}
