import type { ReactNode } from 'react'

/**
 * A little pixel kitchen for the worksheet generator. While the worksheet is
 * being written the chef stirs a pot over the flames and ingredients (numbers,
 * fractions, a tomato) drop in; when it is done the stove goes off, the chef
 * throws both arms up and the finished worksheet pops out of the pot.
 *
 * Everything is drawn from character maps, one letter per pixel, so it stays
 * crisp at any size; the animations are stepped CSS (see .chef-* in index.css).
 */
export type ChefState = 'cooking' | 'done' | 'error'

export const PAL: Record<string, string> = {
  K: '#1a1714', // outline
  W: '#ffffff', // whites
  w: '#ece6da', // counter
  S: '#f2c39b', // skin
  R: '#e0533d', // tomato, blush
  A: '#e8572a', // apron, soup
  a: '#ffa47a', // soup highlight
  P: '#3d3a5c', // trousers
  G: '#5d6470', // pot
  g: '#9aa3ad', // pot shine
  L: '#d4d9df', // steam
  F: '#ff8a1f', // flame
  Y: '#ffd23f', // flame tip, stars
  B: '#8a5a2b', // spoon
  N: '#4caf50', // leaves
  D: '#4a4440', // smoke, burnt soup
}

/** One sprite: each letter is a pixel of that colour, '.' is clear. Runs merge into one rect. */
export function Px({ map, x = 0, y = 0, pal = PAL }: { map: string[]; x?: number; y?: number; pal?: Record<string, string> }) {
  const out: ReactNode[] = []
  map.forEach((row, j) => {
    let i = 0
    while (i < row.length) {
      const c = row[i]
      let k = i
      while (k < row.length && row[k] === c) k++
      if (c !== '.' && pal[c]) out.push(<rect key={`${j}-${i}`} x={x + i} y={y + j} width={k - i} height={1} style={{ fill: pal[c] }} />)
      i = k
    }
  })
  return <>{out}</>
}

export const HAT = [
  '....KKKKKKK.....',
  '...KWWWWWWWK....',
  '..KWWWWWWWWWK...',
  '..KWWWWWWWWWK...',
  '...KWWWWWWWK....',
  '...KKKKKKKKK....',
]
const FACE_COOK = ['...KSSSSSSSK....', '...KSKSSSKSK....', '...KSSSSSSSK....', '...KSSSKSSSK....', '....KSSSSSK.....']
export const FACE_HAPPY = ['...KSSSSSSSK....', '...KSKSSSKSK....', '...KRKSSSKRK....', '...KSSKKKSSK....', '....KSSSSSK.....']
const FACE_SAD = ['...KSSSSSSSK....', '...KSKSSSKSK....', '...KSSSSSSSK....', '...KSSKKKSSK....', '....KSKSSKSK....']
export const BODY = [
  '...KKWWWWWKK....',
  '..KWWWWKWWWWK...',
  '..KWWWWWWWWWK...',
  '..KWWWWKWWWWK...',
  '..KAAAAAAAAAK...',
  '..KAAAAAAAAAK...',
  '..KAAAAAAAAAK...',
  '...KKKKKKKKK....',
  '...KPPK.KPPK....',
  '...KPPK.KPPK....',
  '..KKKKK.KKKKK...',
]

const POT = [
  'KKKKKKKKKKKKKKKKKKKKKKK',
  'KgggggggggggggggggggggK',
  'KKKKKKKKKKKKKKKKKKKKKKK',
  '.KGGGGGGGGGGGGGGGGGGGK.',
  '.KGgGGGGGGGGGGGGGGGGGK.',
  '.KGgGGGGGGGGGGGGGGGGGK.',
  '.KGGGGGGGGGGGGGGGGGGGK.',
  '.KGGGGGGGGGGGGGGGGGGGK.',
  '..KKKKKKKKKKKKKKKKKKK..',
]
const SOUP = ['...KaAAAAAAAAAAAAAaK...', '..KAAAAAAAAAAAAAAAAAK..']
const FLAMES_A = ['..Y...Y....Y...Y....Y..', '.FYF.FYF..FYF.FYF..FYF.']
const FLAMES_B = ['...Y....Y.....Y...Y....', '..FYF..FYF...FYF.FYF...']
const PAPER = [
  'KKKKKKKKKK',
  'KWWWWWWWWK',
  'KWKKKKWWWK',
  'KWWWWWWWWK',
  'KWKKKKKKWK',
  'KWWWWWWWWK',
  'KWKKKKKWWK',
  'KWWWWWWWWK',
  'KWKKKKWRRK',
  'KWWWWWRWRK',
  'KWWWWWWRWK',
  'KKKKKKKKKK',
]
const TOMATO = ['.N.', 'RRR', 'RRR']
const CARROT = ['N', 'F', 'F', 'F']
export const STAR = ['.Y.', 'YYY', '.Y.']

/** Chef origin and pot position in the 66 × 44 scene. */
const CX = 12
const CY = 18
const POT_X = 30
const POT_Y = 26

/**
 * The stirring arm: a white sleeve comes up out of the shoulder, the forearm
 * reaches level over the pot rim, and the fist grips the ladle. `reach` is how
 * far the forearm extends, so three reaches make the stir.
 */
function armMap(reach: number): string[] {
  const n = reach
  return [
    '...' + 'K'.repeat(n + 1) + 'KKK.',
    '..K' + 'W'.repeat(n) + 'KSSSK',
    '.KW' + 'W'.repeat(n) + 'KSSSK',
    'KWW' + 'K'.repeat(n + 1) + 'KKK.',
    'WWK',
    'WK.',
  ]
}

function StirArm({ reach }: { reach: number }) {
  // The arm starts at the body's right edge, at shoulder height; the fist sits at 3 + reach + 1.
  const x0 = CX + 12
  const y0 = CY + 3
  const handX = x0 + 3 + reach + 2
  return (
    <>
      {/* the ladle: handle through the fist, down into the soup behind the rim */}
      <rect x={handX} y={y0 - 5} width={1} height={11} style={{ fill: PAL.K }} />
      <rect x={handX} y={y0 - 4} width={1} height={9} style={{ fill: PAL.B }} />
      <rect x={handX - 1} y={y0 + 4} width={3} height={2} style={{ fill: PAL.g }} />
      <Px map={armMap(reach)} x={x0} y={y0} />
    </>
  )
}

/** Falling ingredients: a few things to cook with, and the maths that goes in. */
const DROPS: { x: number; node: ReactNode }[] = [
  { x: 35, node: <Px map={TOMATO} /> },
  { x: 44, node: <text className="chef-glyph" x={0} y={5}>½</text> },
  { x: 39, node: <Px map={CARROT} /> },
  { x: 47, node: <text className="chef-glyph" x={0} y={5}>×</text> },
  { x: 36, node: <text className="chef-glyph" x={0} y={5}>7</text> },
  { x: 42, node: <text className="chef-glyph" x={0} y={5}>π</text> },
]

export function ChefScene({ state }: { state: ChefState }) {
  const cooking = state === 'cooking'
  const done = state === 'done'
  return (
    <svg className={`chef-scene chef-${state}`} viewBox="0 0 66 44" shapeRendering="crispEdges" role="img" aria-label={cooking ? 'A pixel chef stirring a pot, cooking the worksheet' : done ? 'The chef cheering, the worksheet is ready' : 'The chef looking sad, something went wrong'}>
      {/* counter */}
      <rect x={0} y={40} width={66} height={4} style={{ fill: PAL.w }} />
      <rect x={0} y={40} width={66} height={1} style={{ fill: PAL.K }} />

      {/* stove and flames */}
      <rect x={27} y={36} width={29} height={2} style={{ fill: PAL.K }} />
      <rect x={28} y={38} width={2} height={2} style={{ fill: PAL.K }} />
      <rect x={53} y={38} width={2} height={2} style={{ fill: PAL.K }} />
      {cooking && (
        <>
          <g className="chef-flame-a">
            <Px map={FLAMES_A} x={POT_X} y={34} />
          </g>
          <g className="chef-flame-b">
            <Px map={FLAMES_B} x={POT_X} y={34} />
          </g>
        </>
      )}

      {/* steam, or smoke when it went wrong */}
      {state !== 'done' &&
        [36, 42, 48].map((x, i) => (
          <rect key={x} className="chef-steam" x={x} y={19} width={2} height={2} style={{ fill: state === 'error' ? PAL.D : PAL.L, animationDelay: `${i * 0.5}s` }} />
        ))}

      {/* ingredients dropping into the pot */}
      {cooking &&
        DROPS.map((d, i) => (
          <g key={i} className="chef-drop" style={{ animationDelay: `${i * 0.6}s` }}>
            <g transform={`translate(${d.x} 0)`}>{d.node}</g>
          </g>
        ))}

      {/* the finished worksheet rising out of the pot */}
      {done && (
        <g className="chef-paper">
          <Px map={PAPER} x={36} y={10} />
        </g>
      )}

      {/* soup, the spoon (while stirring) and the pot in front of them */}
      <Px map={SOUP} x={POT_X} y={24} pal={state === 'error' ? { ...PAL, A: PAL.D, a: PAL.G } : PAL} />
      {cooking && (
        <>
          <g className="chef-stir-0">
            <StirArm reach={3} />
          </g>
          <g className="chef-stir-1">
            <StirArm reach={7} />
          </g>
          <g className="chef-stir-2">
            <StirArm reach={11} />
          </g>
        </>
      )}
      <Px map={POT} x={POT_X} y={POT_Y} />
      <rect x={POT_X - 2} y={POT_Y + 3} width={2} height={2} style={{ fill: PAL.K }} />
      <rect x={POT_X + 23} y={POT_Y + 3} width={2} height={2} style={{ fill: PAL.K }} />
      {cooking && (
        <>
          <rect className="chef-bubble" x={POT_X + 8} y={23} width={1} height={1} style={{ fill: PAL.a }} />
          <rect className="chef-bubble" x={POT_X + 15} y={23} width={1} height={1} style={{ fill: PAL.a, animationDelay: '0.4s' }} />
        </>
      )}

      {/* the chef */}
      <g className={done ? 'chef-hop' : undefined}>
        <Px map={HAT} x={CX} y={CY - 6} />
        <Px map={done ? FACE_HAPPY : state === 'error' ? FACE_SAD : FACE_COOK} x={CX} y={CY} />
        <Px map={BODY} x={CX} y={CY + 5} />
        {done && (
          <>
            {/* both arms up */}
            <rect x={CX} y={CY + 1} width={3} height={7} style={{ fill: PAL.K }} />
            <rect x={CX + 1} y={CY + 2} width={1} height={5} style={{ fill: PAL.W }} />
            <rect x={CX} y={CY - 1} width={3} height={2} style={{ fill: PAL.S }} />
            <rect x={CX + 12} y={CY + 1} width={3} height={7} style={{ fill: PAL.K }} />
            <rect x={CX + 13} y={CY + 2} width={1} height={5} style={{ fill: PAL.W }} />
            <rect x={CX + 12} y={CY - 1} width={3} height={2} style={{ fill: PAL.S }} />
          </>
        )}
      </g>

      {/* sparkles once it's served */}
      {done &&
        [
          [6, 6],
          [30, 4],
          [55, 8],
          [58, 22],
          [4, 26],
        ].map(([x, y], i) => (
          <g key={i} className="chef-star" style={{ animationDelay: `${i * 0.25}s` }}>
            <Px map={STAR} x={x} y={y} />
          </g>
        ))}
    </svg>
  )
}

/**
 * The chef on his own, cheering with a spatula held high: shown when a
 * reference's UID is copied. Same sprites as the kitchen, so he matches.
 */
export function ChefCheer() {
  const x = 8
  const y = 14
  return (
    <svg className="chef-scene" viewBox="0 0 34 31" shapeRendering="crispEdges" role="img" aria-label="The chef, happy, holding up a spatula">
      <g className="chef-hop">
        {/* spatula: blade with slots, then the handle down into his fist */}
        <rect x={x + 11} y={y - 13} width={5} height={7} style={{ fill: PAL.K }} />
        <rect x={x + 12} y={y - 12} width={3} height={5} style={{ fill: PAL.g }} />
        <rect x={x + 13} y={y - 11} width={1} height={3} style={{ fill: PAL.G }} />
        <rect x={x + 12} y={y - 6} width={3} height={6} style={{ fill: PAL.K }} />
        <rect x={x + 13} y={y - 6} width={1} height={5} style={{ fill: PAL.B }} />
        <Px map={HAT} x={x} y={y - 6} />
        <Px map={FACE_HAPPY} x={x} y={y} />
        <Px map={BODY} x={x} y={y + 5} />
        {/* left arm up in a cheer */}
        <rect x={x} y={y + 1} width={3} height={7} style={{ fill: PAL.K }} />
        <rect x={x + 1} y={y + 2} width={1} height={5} style={{ fill: PAL.W }} />
        <rect x={x} y={y - 1} width={3} height={2} style={{ fill: PAL.S }} />
        {/* right arm up, fist round the spatula */}
        <rect x={x + 12} y={y + 1} width={3} height={7} style={{ fill: PAL.K }} />
        <rect x={x + 13} y={y + 2} width={1} height={5} style={{ fill: PAL.W }} />
        <rect x={x + 12} y={y - 1} width={3} height={2} style={{ fill: PAL.S }} />
      </g>
      {[
        [2, 4],
        [27, 2],
        [29, 16],
        [1, 20],
      ].map(([sx, sy], i) => (
        <g key={i} className="chef-star" style={{ animationDelay: `${i * 0.25}s` }}>
          <Px map={STAR} x={sx} y={sy} />
        </g>
      ))}
    </svg>
  )
}
