/**
 * A little pixel-art fruit, used as a class's picture. Each class gets its
 * own fruit (see fruitFor), drawn on a 10 × 10 grid inside a round badge.
 */

type Fruit = { name: string; bg: string; colours: Record<string, string>; rows: string[] }

const R = '#e5484d'
const W = '#ffffff'
const G = '#3fa34d'
const B = '#7a4b2a'

const FRUITS: Fruit[] = [
  {
    name: 'apple',
    bg: '#fde2e1',
    colours: { r: R, w: W, g: G, b: B },
    rows: ['....b.g...', '....bgg...', '..rrbrrr..', '.rwrrrrrr.', '.rwrrrrrr.', '.rrrrrrrr.', '.rrrrrrrr.', '.rrrrrrrr.', '..rrrrrr..', '...rr.rr..'],
  },
  {
    name: 'orange',
    bg: '#ffe8cc',
    colours: { o: '#f08c1f', w: '#ffd8a8', g: G, b: B },
    rows: ['.....gg...', '....bg....', '..oooooo..', '.owoooooo.', '.owoooooo.', '.oooooooo.', '.oooooooo.', '.oooooooo.', '..oooooo..', '..........'],
  },
  {
    name: 'grapes',
    bg: '#ede4fb',
    colours: { p: '#8b5cf6', l: '#c4b5fd', g: G, b: B },
    rows: ['....bgg...', '....b.....', '..pp.pp...', '.plpplpp..', '.pppppppp.', '..plpplp..', '..pppppp..', '...plpp...', '....pp....', '..........'],
  },
  {
    name: 'strawberry',
    bg: '#ffe0ea',
    colours: { r: R, y: '#ffe08a', g: G },
    rows: ['...gggg...', '..gggggg..', '.rrrrrrrr.', '.ryrrryrr.', '.rrryrrrr.', '..ryrrryr.', '..rrryrr..', '...ryrr...', '....rr....', '..........'],
  },
  {
    name: 'banana',
    bg: '#fff6c7',
    colours: { y: '#f7d038', o: '#d9a400', b: B },
    rows: ['..........', '........bb', '.......yy.', '......yyy.', '.....yyyo.', '...yyyyo..', '.yyyyyoo..', 'yyyyyoo...', '.yoooo....', '..........'],
  },
  {
    name: 'watermelon',
    bg: '#dcf5dd',
    colours: { r: '#f25f6a', s: '#2b2b2b', g: '#9be39f', k: '#2f8f3a' },
    rows: ['..........', '..........', 'rrrrrrrrrr', 'grsrrrrsrg', '.grrrsrrg.', '.kgrrrrgk.', '..kggggk..', '...kkkk...', '..........', '..........'],
  },
  {
    name: 'cherry',
    bg: '#fde2e1',
    colours: { r: '#d6334a', w: '#ffb3bd', g: G, b: B },
    rows: ['.....bgg..', '....b.b...', '...b...b..', '..b....b..', '.rr...rrr.', 'rwrr.rwrrr', 'rrrr.rrrrr', 'rrrr.rrrrr', '.rr...rrr.', '..........'],
  },
  {
    name: 'pear',
    bg: '#eef7d4',
    colours: { l: '#b5d334', w: '#e3f29a', g: G, b: B },
    rows: ['.....b....', '.....bgg..', '....lll...', '...lllll..', '...lllll..', '..lwlllll.', '.lwlllllll', '.lllllllll', '..lllllll.', '...lllll..'],
  },
  {
    name: 'lemon',
    bg: '#fff9d6',
    colours: { y: '#f5d90a', w: '#fff3a3' },
    rows: ['..........', '..........', '...yyyy...', '.yyyyyyyy.', 'yywyyyyyyy', 'yyyyyyyyyy', '.yyyyyyyy.', '...yyyy...', '..........', '..........'],
  },
  {
    name: 'avocado',
    bg: '#e3f2d6',
    colours: { k: '#3d6b21', g: '#5a8f2e', y: '#d4e88a', b: '#9a5b2e' },
    rows: ['....kk....', '...kggk...', '...kyyk...', '..kyyyyk..', '..kyyyyk..', '.kyybbyyk.', '.kybbbbyk.', '.kybbbbyk.', '..kyyyyk..', '...kkkk...'],
  },
  {
    name: 'pineapple',
    bg: '#fff1c2',
    colours: { g: G, y: '#f7c531', o: '#d98a1c' },
    rows: ['..g..g..g.', '...g.g.g..', '....ggg...', '...yoyoy..', '..yoyoyoy.', '..oyoyoyo.', '..yoyoyoy.', '..oyoyoyo.', '...yoyoy..', '..........'],
  },
]

/** One fruit per class: classes are ordered by id so a class keeps its fruit as others are added or renamed. */
export function fruitFor(id: string, allIds: string[]): number {
  const i = [...allIds].sort().indexOf(id)
  if (i >= 0) return i % FRUITS.length
  let h = 0
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h % FRUITS.length
}

export function PixelFruit({ index, size = 40 }: { index: number; size?: number }) {
  const f = FRUITS[index % FRUITS.length]
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full"
      style={{ width: size, height: size, background: f.bg, border: 'var(--border-w) solid var(--line)' }}
      role="img"
      aria-label={f.name}
    >
      <svg viewBox="0 0 10 10" width={size * 0.62} height={size * 0.62} shapeRendering="crispEdges" aria-hidden>
        {f.rows.flatMap((row, y) =>
          [...row].map((ch, x) => (f.colours[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={f.colours[ch]} /> : null))
        )}
      </svg>
    </span>
  )
}
