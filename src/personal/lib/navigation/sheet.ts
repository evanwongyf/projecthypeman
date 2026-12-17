// One invented map sheet, used by every diagram on this shelf. Positions are grid
// eastings and northings in kilometres, so a grid reference read off the drawing is
// arithmetically the same as a grid reference read off paper. The place names are made
// up; the relief comes from terrain.ts.

export type Pt = [number, number]

export const SHEET = {
  name: 'TANJONG MERBAU',
  series: 'SMU 075',
  sheetNo: '3',
  edition: '9',
  scale: 50_000,
  /** Metres on the ground per grid square. */
  square: 1000,
  contourInterval: 20,
  supplementary: [5, 10],
  verticalDatum: 'Mean sea level at Tanjong Merbau',
  grid: 'R.S.O. metric grid',
  datum: 'SVY21',
  projection: 'Transverse Mercator',
  spheroid: 'WGS84',
  origin: '1°22′00″N 103°50′00″E',
  falseCoords: '38 744.572 m N, 28 001.642 m E',
  gridMagneticAngle: 32, // minutes east of grid north
  gridConvergence: -10, // minutes
  magneticDeclination: 0.9, // degrees east of true north, for this invented sheet
  publisher: 'Drawn for this archive. Not a real sheet and not for navigation.',
  compiled: ['Generated relief model, 20 m interval', 'Invented place names', 'Symbol set drawn from the conventional topographic key'],
}

/** Line features, each a run of grid positions. */
export const LINES: { id: string; symbol: string; pts: Pt[]; label?: string }[] = [
  { id: 'expressway', symbol: 'expressway', label: 'MERBAU EXPRESSWAY', pts: [[60, 31.3], [61.4, 31.5], [62.8, 31.4], [64.2, 31.9], [65.6, 32.6], [66.8, 33.4], [68, 33.9]] },
  { id: 'main-1', symbol: 'main-road', label: 'KETAM ROAD', pts: [[60.3, 36.9], [61.1, 36.2], [61.6, 35.1], [62.2, 34.1], [62.6, 33.1], [63.1, 32.2], [63.6, 31.6]] },
  { id: 'main-2', symbol: 'main-road', label: 'PASIR AVENUE', pts: [[62.2, 34.1], [63.4, 34.4], [64.6, 34.2], [65.7, 34.6], [66.6, 35.3]] },
  { id: 'sec-1', symbol: 'secondary-1', pts: [[63.1, 32.2], [63.9, 33.1], [64.6, 34.2]] },
  { id: 'sec-2', symbol: 'secondary-2', pts: [[65.7, 34.6], [66.2, 33.6], [66.1, 32.6]] },
  { id: 'track-1', symbol: 'track', pts: [[61.6, 35.1], [62.1, 35.7], [62.9, 36.1], [63.8, 36.0]] },
  { id: 'foot-1', symbol: 'footpath', pts: [[61.6, 35.1], [61.3, 34.8], [61.5, 34.3], [61.9, 34.0]] },
  { id: 'foot-2', symbol: 'footpath', pts: [[64.3, 32.9], [64.6, 32.5], [64.9, 32.2]] },
  { id: 'railway', symbol: 'railway', pts: [[60, 32.4], [61.5, 32.6], [63, 32.9], [64.3, 33.4], [65.4, 34.0]] },
  { id: 'canal', symbol: 'canal', pts: [[63.4, 30.2], [63.5, 31.1], [63.4, 32.0]] },
  { id: 'river', symbol: 'river', label: 'SUNGEI MERBAU', pts: [[61.9, 33.2], [62.6, 33.4], [63.3, 33.9], [64.0, 34.8], [64.6, 35.6], [65.0, 36.4]] },
  { id: 'stream-1', symbol: 'stream', pts: [[61.4, 34.2], [61.7, 33.7], [61.9, 33.2]] },
  { id: 'stream-2', symbol: 'stream', pts: [[63.6, 32.6], [63.4, 33.2], [63.3, 33.9]] },
  { id: 'stream-3', symbol: 'stream', pts: [[65.2, 33.1], [65.0, 33.9], [64.6, 35.6]] },
  { id: 'boundary', symbol: 'boundary-dist', pts: [[60.0, 34.9], [61.0, 34.7], [62.0, 34.6], [63.0, 35.0], [64.0, 35.4]] },
  { id: 'cliff', symbol: 'cliff', pts: [[62.4, 35.5], [62.9, 35.7], [63.4, 35.7]] },
  { id: 'breakwater', symbol: 'breakwater', pts: [[66.0, 36.3], [66.5, 36.5], [66.9, 36.3]] },
]

/** Area features, each a closed polygon. */
export const AREAS: { id: string; symbol: string; pts: Pt[]; label?: string }[] = [
  { id: 'town', symbol: 'built-up', label: 'KAMPONG MERBAU', pts: [[62.6, 31.0], [64.0, 31.0], [64.2, 32.1], [63.0, 32.3], [62.5, 31.8]] },
  { id: 'town-2', symbol: 'built-up', label: 'PASIR EST', pts: [[65.0, 33.6], [66.2, 33.8], [66.3, 34.7], [65.2, 34.6]] },
  { id: 'forest-1', symbol: 'primary-forest', pts: [[60.6, 34.0], [61.8, 33.6], [62.6, 34.4], [62.4, 35.6], [61.2, 36.0], [60.4, 35.3]] },
  { id: 'forest-2', symbol: 'secondary-forest', pts: [[63.4, 35.2], [64.6, 35.0], [65.0, 36.0], [63.8, 36.4]] },
  { id: 'mangrove', symbol: 'mangrove', pts: [[64.9, 36.6], [65.9, 36.5], [66.2, 37.1], [65.0, 37.3]] },
  { id: 'scrub', symbol: 'scrub', pts: [[64.6, 32.6], [65.6, 32.4], [65.8, 33.3], [64.8, 33.4]] },
  { id: 'grass', symbol: 'grassfield', pts: [[61.0, 31.0], [62.3, 31.0], [62.2, 32.0], [61.1, 32.1]] },
  { id: 'rubber', symbol: 'rubber', label: 'MERBAU ESTATE', pts: [[66.2, 31.4], [67.6, 31.5], [67.6, 32.8], [66.3, 32.7]] },
  { id: 'oil-palm', symbol: 'oil-palm', pts: [[60.2, 30.3], [61.6, 30.2], [61.7, 31.0], [60.2, 31.0]] },
  { id: 'reservoir', symbol: 'reservoir', label: 'MERBAU RESERVOIR', pts: [[62.8, 34.6], [63.6, 34.5], [64.0, 35.1], [63.5, 35.5], [62.8, 35.3]] },
  { id: 'swamp', symbol: 'swamp-fresh', pts: [[62.1, 32.6], [62.9, 32.5], [63.0, 33.1], [62.2, 33.2]] },
  { id: 'cemetery', symbol: 'cemetery', pts: [[64.3, 31.2], [64.9, 31.2], [64.9, 31.7], [64.3, 31.7]] },
  { id: 'sand', symbol: 'sand', pts: [[66.6, 35.6], [67.4, 35.9], [67.2, 36.4], [66.4, 36.1]] },
]

/** Point features. `h` prints a height beside the symbol. */
export const POINTS: { id: string; symbol: string; at: Pt; label?: string; h?: number }[] = [
  { id: 'trig-tinggi', symbol: 'trig', at: [61.8, 34.6], label: 'Bt. Tinggi', h: 168 },
  { id: 'trig-kechil', symbol: 'trig', at: [64.3, 32.4], label: 'Bt. Kechil', h: 133 },
  { id: 'spot-1', symbol: 'spot-height', at: [62.9, 35.6], h: 119 },
  { id: 'spot-2', symbol: 'spot-height', at: [65.4, 33.2], h: 60 },
  { id: 'spot-3', symbol: 'spot-height', at: [61.2, 32.4], h: 61 },
  { id: 'bm-1', symbol: 'bench-mark', at: [63.2, 31.5], h: 81.2 },
  { id: 'mast', symbol: 'wireless-mast', at: [63.9, 35.9], label: 'mast' },
  { id: 'church', symbol: 'church', at: [63.2, 31.2] },
  { id: 'mosque', symbol: 'mosque', at: [63.7, 31.6] },
  { id: 'temple', symbol: 'temple-ch', at: [65.5, 34.1] },
  { id: 'mrt', symbol: 'mrt', at: [63.0, 32.9], label: 'Merbau' },
  { id: 'quarry', symbol: 'quarry', at: [66.4, 33.1], label: 'Quarry' },
  { id: 'range', symbol: 'rifle-range', at: [60.8, 33.0], label: 'Rifle Range' },
  { id: 'lighthouse', symbol: 'lighthouse', at: [67.3, 36.9], label: 'Tg. Merbau' },
  { id: 'pier', symbol: 'pier', at: [66.1, 36.2], label: 'Jetty' },
  { id: 'dam', symbol: 'dam', at: [64.0, 35.1], label: 'Dam' },
  { id: 'tank', symbol: 'water-tank', at: [62.5, 34.0] },
  { id: 'well', symbol: 'well', at: [61.4, 31.6] },
  { id: 'rock', symbol: 'rock-awash', at: [66.9, 37.4] },
  { id: 'bridge', symbol: 'bridge', at: [63.3, 33.9], label: 'Bridge' },
  { id: 'building', symbol: 'building', at: [62.0, 36.3] },
]

/** The marginal information, in the order it is lettered round the sheet. */
export type MarginItem = {
  key: string
  title: string
  /** Where the hotspot sits round the sheet, as a fraction of the sheet's width/height. */
  side: 'top' | 'bottom' | 'left' | 'right'
  at: number
  body: string
  /** The literal text or figures as they would be printed on the sheet. */
  printed?: string[]
  /** The question it answers, in the words you would actually ask it. */
  answers: string
}

export const MARGIN: MarginItem[] = [
  { key: 'a', title: 'Sheet name', side: 'top', at: 0.16, body: 'The name of the map, usually taken from the largest settlement in the area it covers. It is printed at the top and repeated at the bottom.', printed: [SHEET.name], answers: 'Which map am I holding?' },
  { key: 'b', title: 'Square identification', side: 'top', at: 0.36, body: 'The instructions for building a grid reference on this sheet: the 100,000 m square letters, and the procedure for reading a reference to the nearest 100 m.', printed: ['100,000 m square: WR', 'To give a standard reference to the nearest 100 m: read EASTINGS first, then NORTHINGS', 'Sample point: WR 608 443'], answers: 'How do I give a reference on this sheet so someone else can find the same spot?' },
  { key: 'c', title: 'Grid scale', side: 'top', at: 0.56, body: 'The numeric scale, usually at the top left: the ratio of a distance on the map to the same distance on the ground. Also called the representative fraction.', printed: [`1:${SHEET.scale.toLocaleString('en-GB')}`], answers: 'What does a centimetre on this paper mean on the ground?' },
  { key: 'd', title: 'Grid note', side: 'top', at: 0.76, body: 'Which metric grid the sheet is plotted on. The grid is the square net the eastings and northings are read from.', printed: [SHEET.grid], answers: 'What are the blue squares I am reading references off?' },
  { key: 'e', title: 'Series and edition', side: 'right', at: 0.1, body: 'The series says which family of sheets this belongs to; the sheet number says which one it is; the edition number counts up, so a higher edition is the newer map.', printed: [`Series ${SHEET.series}`, `Sheet ${SHEET.sheetNo}`, `Edition ${SHEET.edition}`], answers: 'Is this the current map, or is someone else holding a newer one?' },
  { key: 'f', title: 'Logo', side: 'right', at: 0.26, body: 'The mark of the unit or agency that originated the sheet.', answers: 'Who made this?' },
  { key: 'g', title: 'Abbreviations', side: 'right', at: 0.42, body: 'The short forms used in the map\u2019s own labels, many of them local: BT. for bukit (hill), S. for sungei (river), TG. for tanjong (cape), TK. for telok (bay), P. for pulau (island), KG. for kampong.', printed: ['BT. Bukit (hill)', 'S. Sungei (river)', 'TG. Tanjong (cape)', 'TK. Telok (bay)', 'P. Pulau (island)', 'KG. Kampong'], answers: 'What does BT. on this label mean?' },
  { key: 'h', title: 'Contour interval note', side: 'right', at: 0.58, body: 'The vertical distance between one contour and the next, the interval used for any supplementary contours, and the datum heights are measured from.', printed: [`Contour interval ${SHEET.contourInterval} metres`, `Supplementary contours at ${SHEET.supplementary.join(' and ')} metres`, `Vertical datum: ${SHEET.verticalDatum}`], answers: 'How much does the ground rise between two brown lines?' },
  { key: 'i', title: 'Projection note', side: 'right', at: 0.74, body: 'The framework the round Earth was flattened onto. Military sheets use a conformal projection: small areas keep their true shape, measured angles are close to true, and the scale factor is the same in every direction from a point \u2014 which is what makes a bearing taken off the paper usable on the ground.', printed: [`Datum ${SHEET.datum}`, `Projection ${SHEET.projection}`, `Spheroid ${SHEET.spheroid}`, `Origin ${SHEET.origin}`, `False co-ords ${SHEET.falseCoords}`], answers: 'Can I trust an angle I measure on this paper?' },
  { key: 'j', title: 'Legend', side: 'right', at: 0.9, body: 'The key to the symbols, grouped into cultural, relief, water and vegetation. Any feature unusual enough to need its own symbol is defined here and nowhere else.', answers: 'What is that mark?' },
  { key: 'k', title: 'Disclaimer', side: 'bottom', at: 0.84, body: 'What the sheet was compiled from, with the dates of each source, and where to report an error. The dates matter: a road built after the latest source is simply not on your map.', printed: SHEET.compiled, answers: 'How old is what I am looking at?' },
  { key: 'l', title: 'Publisher information', side: 'bottom', at: 0.66, body: 'Who published the sheet, and the copyright line.', printed: [SHEET.publisher], answers: 'Who is answerable for this map?' },
  { key: 'm', title: 'Bar scale', side: 'bottom', at: 0.48, body: 'The rulers printed across the centre of the lower margin, used to convert a measured map distance straight into a ground distance. There are usually three or more, each in a different unit \u2014 so the first thing to do is check which unit you are reading.', printed: ['Metres', 'Kilometres', 'Yards'], answers: 'How far is that, in metres?' },
  { key: 'n', title: 'Declination diagram', side: 'bottom', at: 0.3, body: 'The angles between grid north, true north and magnetic north at this sheet, and the arithmetic for converting between a grid bearing and a magnetic one.', printed: [`Grid magnetic angle ${SHEET.gridMagneticAngle}′ East`, `Grid convergence ${SHEET.gridConvergence}′`, 'Magnetic to grid: ADD the grid magnetic angle', 'Grid to magnetic: SUBTRACT the grid magnetic angle'], answers: 'My compass says 1200 mils. What do I draw on the map?' },
  { key: 'o', title: 'Adjoining sheets diagram', side: 'bottom', at: 0.14, body: 'A small index showing every other sheet published in the same series around this one, each identified by its sheet number \u2014 so you know what to ask for when your route runs off the edge.', answers: 'What map do I need for the ground past this edge?' },
  { key: 'p', title: 'Additional note', side: 'left', at: 0.5, body: 'Anything else about the coverage. Typically what the coloured ticks along the border mean: the blue ticks carry the metric grid, the red ticks carry geographic latitude and longitude.', printed: ['Blue ticks: metric grid', 'Red ticks: geographic latitude and longitude'], answers: 'There are two sets of numbers round the edge. Which is which?' },
]
