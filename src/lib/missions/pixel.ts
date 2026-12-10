/**
 * Pixel art for mission cards. Every card gets its own picture: a motif that
 * fits the mission, drawn in one of 12 palettes, on one of 5 backgrounds, with
 * one of 5 corner badges. The palette, background and badge come from the
 * card's place in the whole set (12 × 5 × 5 = 300), so no two cards repeat.
 *
 * Sprites are 12 × 12: '.' empty, 'k' outline, 'a' main, 'b' second,
 * 'w' highlight, 'd' accent.
 */

const S = (rows: string) =>
  rows
    .trim()
    .split('\n')
    .map((r) => r.trim().padEnd(12, '.').slice(0, 12))
    .concat(Array(12).fill('............'))
    .slice(0, 12)

export const SPRITES: Record<string, string[]> = {
  heart: S(`
............
.kkk....kkk.
kaaak..kaaak
kawaakkaaaak
kawaaaaaaaak
kaaaaaaaaaak
.kaaaaaaaak.
..kaaaaaak..
...kaaaak...
....kaak....
.....kk.....
`),
  star: S(`
.....kk.....
....kaak....
....kaak....
kkkkkaakkkkk
kaaaaaaaaaak
.kaawaaaaak.
..kaaaaaak..
..kaaaaaak..
.kaaakkaaak.
.kaak..kaak.
.kkk....kkk.
`),
  book: S(`
..kkkkkkkkk.
..kaaaaaaaak
..kawwwwwaak
..kaaaaaaaak
..kawwwwaaak
..kaaaaaaaak
..kaaaaaaaak
..kaaaaaaaak
..kkkkkkkkak
..kwwwwwwwkk
..kkkkkkkkk.
`),
  broom: S(`
.........kk.
........kbk.
.......kbk..
......kbk...
.....kbk....
....kbk.....
...kkkkk....
..kdddddk...
.kaaaaaaak..
.kaaaaaaaak.
kaakaakaaak.
kkkkkkkkkkk.
`),
  plant: S(`
.....kk.....
....kddk....
..kk.kk.kk..
.kddk..kddk.
..kkddddkk..
.....dd.....
..kkkkkkkk..
..kaaaaaak..
...kawaak...
...kaaaak...
...kaaaak...
....kkkk....
`),
  sun: S(`
.....dd.....
.d...dd...d.
..d.kkkk.d..
...kaaaak...
..kaawaaak..
ddkaaaaaakdd
ddkaaaaaakdd
..kaaaaaak..
...kaaaak...
..d.kkkk.d..
.d...dd...d.
.....dd.....
`),
  bin: S(`
....kkkk....
..kkkkkkkk..
.kbbbbbbbbk.
..kkkkkkkk..
..kaaaaaak..
..kakaakak..
..kakaakak..
..kakaakak..
..kakaakak..
..kaaaaaak..
...kkkkkk...
`),
  apple: S(`
......kk....
.....kdk....
.....kk.....
..kkk..kkk..
.kaaakkaaak.
kawwaaaaaaak
kawaaaaaaaak
kaaaaaaaaaak
kaaaaaaaaaak
.kaaaaaaaak.
..kaaakaak..
...kkk.kk...
`),
  pencil: S(`
.........kk.
........kddk
.......kbkdk
......kaabk.
.....kaabk..
....kaabk...
...kaabk....
..kaabk.....
.kwwbk......
.kwkk.......
kkk.........
`),
  letter: S(`
............
kkkkkkkkkkkk
kbkwwwwwwkbk
kwbkwwwwkbwk
kwwbkwwkbwwk
kwwwbkkbwwwk
kwwwwbbwwwwk
kwwwwwwwwwwk
kwwwwwwwwddk
kwwwwwwwwddk
kkkkkkkkkkkk
`),
  smile: S(`
...kkkkkk...
..kaaaaaak..
.kaaaaaaaak.
kaaakaakaaak
kaaakaakaaak
kaaaaaaaaaak
kadaaaaaadak
kaakaaaakaak
.kaakkkkaak.
..kaaaaaak..
...kkkkkk...
`),
  hand: S(`
....k.k.....
...kakak.k..
...kakakkak.
.k.kakakakak
kakkakakakak
kaakaaaaaaak
.kaaaaaaaaak
..kaaaaaaaak
..kaaaaaaak.
...kaaaaak..
....kkkkk...
`),
  gift: S(`
...kk..kk...
..kdkkkkdk..
...kkddkk...
.kkkkddkkkk.
.kaaaddaaak.
.kkkkddkkkk.
..kaaddaak..
..kaaddaak..
..kaaddaak..
..kaaddaak..
..kkkkkkkk..
`),
  bottle: S(`
.....kk.....
....kddk....
....kkkk....
....kwak....
...kaaaak...
..kaaaaaak..
..kwbbbbak..
..kwbbbbak..
..kwaaaaak..
..kaaaaaak..
..kaaaaaak..
...kkkkkk...
`),
  leaf: S(`
........kkk.
......kkaak.
....kkaaaak.
...kaaawaak.
..kaaawaaak.
..kaawaaak..
.kaawaaak...
.kawaakk....
.kwakk......
.kwk........
kk..........
`),
  cat: S(`
.k......k...
kak....kak..
kaakkkkaak..
kaaaaaaaak..
kakaaaakak..
kaaaddaaak..
.kaaaaaak...
..kaaaaak.k.
..kaaaaaakak
..kaaaaaaak.
..kkkkkkkk..
`),
  bus: S(`
............
.kkkkkkkkkk.
.kaaaaaaaak.
.kwwkwwkwwk.
.kwwkwwkwwk.
.kaaaaaaaak.
.kaaaaaaaak.
.kddaaaaddk.
.kkkkkkkkkk.
..kbk..kbk..
...k....k...
`),
  door: S(`
...kkkkkk...
...kaaaak...
...kakkak...
...kakkak...
...kaaaak...
...kaaadk...
...kaaadk...
...kakkak...
...kakkak...
...kaaaak...
..kkkkkkkk..
`),
  chair: S(`
..kkkkkkk...
..kaaaaak...
..kakkkak...
..kaaaaak...
..kakkkak...
..kaaaaak...
..kkkkkkkk..
..kbbbbbbk..
..kkkkkkkk..
..kak..kak..
..kak..kak..
..kkk..kkk..
`),
  cup: S(`
...d.d.d....
....d.d.....
...d.d.d....
.kkkkkkkk...
.kwaaaaakkk.
.kwaaaaakak.
.kaaaaaakak.
.kaaaaaakkk.
..kaaaaak...
...kkkkk....
kkkkkkkkkkk.
`),
  shoe: S(`
............
....kkkk....
....kaak....
....kakk....
....kaak....
...kakkak...
..kaaaaaakk.
.kaawaaaaaak
kaaaaaaaaaak
kbbbbbbbbbbk
kkkkkkkkkkk.
`),
  tree: S(`
....kkkk....
..kkaaaakk..
.kaaawaaaak.
kaawaaaaaaak
kaaaaaaawaak
kaaaaaaaaaak
.kaaaaaaaak.
..kkkbbkkk..
....kbbk....
....kbbk....
...kkbbkk...
..kkkkkkkk..
`),
  flower: S(`
....kkkk....
...kaaaak...
.kkkawwakkk.
kaaakddkaaak
kaaakddkaaak
.kkkaaaakkk.
...kaaaak...
....kddk....
..k..kk..k..
..kdk.kk.dk.
...kdkkkdk..
.....kk.....
`),
  plus: S(`
....kkkk....
....kaak....
....kwak....
.kkkkaakkkk.
.kawwaaaaak.
.kaaaaaaaak.
.kkkkaakkkk.
....kaak....
....kaak....
....kkkk....
`),
  ball: S(`
...kkkkkk...
..kaawaaak..
.kakkaaaaak.
kaaakaaakaak
kaaaakkkaaak
kaaakaaakaak
kaakaaaaakak
kakaaaaaaakk
.kaaaaaaaak.
..kaaaaaak..
...kkkkkk...
`),
  note: S(`
......kkkkkk
......kaaaak
......kakkak
......kk..kk
......k....k
......k....k
...kkkk.kkkk
..kaaaakaaak
..kaaaakaaak
...kkkk.kkk.
`),
  clock: S(`
...kkkkkk...
..kwwwwwwk..
.kwwwkwwwwk.
kwwwwkwwwwwk
kwwwwkwwwwwk
kwwwwkkkkwwk
kwwwwwwwwwwk
kwwwwwwwwwwk
.kwwwwwwwwk.
..kwwwwwwk..
...kkkkkk...
`),
  umbrella: S(`
.....kk.....
...kkaakk...
..kaawaaak..
.kaawaaaaak.
kaaaaaaaaaak
kkkkkkkkkkkk
.....kk.....
.....kk.....
.....kk.....
.....kk.k...
......kk....
`),
  bag: S(`
....kkkk....
...k....k...
...k....k...
.kkkkkkkkkk.
.kaaaaaaaak.
.kaaakkaaak.
.kaaakdaaak.
.kaaaaaaaak.
.kbbbbbbbbk.
.kaaaaaaaak.
.kkkkkkkkkk.
`),
  globe: S(`
...kkkkkk...
..kaaddaak..
.kaddddaaak.
kaaddddaaaak
kaaaddaaddak
kaaaaaaddddk
kaaddaaaddak
kadddaaaaaak
.kaddaaaaak.
..kaaaaaak..
...kkkkkk...
`),
  drop: S(`
.....kk.....
.....kk.....
....kaak....
....kaak....
...kaaaak...
..kawaaaak..
..kawaaaak..
.kawaaaaaak.
.kaaaaaaaak.
..kaaaaaak..
...kkkkkk...
`),
  bird: S(`
............
...kkk......
..kaaak.....
.kakaaak....
dkaaaaak....
.kkaaaaakkkk
..kaaaaaaaak
..kaawwwaak.
...kaaaaak..
....kkkkk...
.....k.k....
....kk.kk...
`),
  brush: S(`
..........kk
.........kbk
........kbk.
.......kbk..
......kbk...
.....kkk....
....kddk....
...kaadk....
..kaaak.....
.kaaak......
.kaak.......
.kkk........
`),
  puzzle: S(`
....kk......
...kaak.....
.kkkaakkkk..
.kaaaaaaak..
.kaaaaaaakk.
.kaawaaaaak.
.kaaaaaaakk.
.kaaaaaaak..
.kkkkaakkk..
....kaak....
.....kk.....
`),
  trophy: S(`
.kkkkkkkkkk.
kkaaaaaaaakk
kkawaaaaaakk
.kawaaaaaak.
..kaaaaaak..
...kaaaak...
....kaak....
.....kk.....
....kaak....
...kkkkkk...
..kbbbbbbk..
..kkkkkkkk..
`),
  bulb: S(`
...kkkkk....
..kaaaaak...
.kawwaaaak..
.kawaaaaak..
.kaaaaaaak..
..kaaaaak...
...kaaak....
...kkkkk....
...kbbbk....
...kkkkk....
....kbk.....
....kkk.....
`),
  chat: S(`
.kkkkkkkkkk.
kwwwwwwwwwwk
kwkkkkkkkwwk
kwwwwwwwwwwk
kwkkkkkwwwwk
kwwwwwwwwwwk
.kkkkwwkkkk.
....kwk.....
....kk......
...dd.dd.dd.
`),
  house: S(`
.....kk.....
....kddk....
...kddddk...
..kddddddk..
.kddddddddk.
kkkkkkkkkkkk
.kaaaaaaaak.
.kawkaaaaak.
.kakkakkkak.
.kaaakbbkak.
.kaaakbbkak.
.kkkkkkkkkk.
`),
  dog: S(`
.kk.....kk..
kaak...kaak.
kaakkkkkaak.
.kaaaaaaak..
.kakaaakak..
.kaaakaaak..
..kaddaak...
..kaaaaak...
.kaaaaaaak..
.kaaaaaaakk.
.kakkkkkak..
.kk.....kk..
`),
  fish: S(`
............
....kkkkk...
...kaaaaak.k
..kawaaaaakk
.kakaaaaaaak
.kaaaaaaaaak
..kaadaaaakk
...kaaaaak.k
....kkkkk...
`),
  cake: S(`
.....d......
.....k......
....kak.....
..kkkkkkkk..
.kwwwwwwwwk.
.kawawawaak.
.kaaaaaaaak.
.kbbbbbbbbk.
.kaaaaaaaak.
.kaaaaaaaak.
kkkkkkkkkkkk
`),
  shirt: S(`
..kkk..kkk..
.kaaakkaaak.
kaaaaaaaaaak
kakaaaaaakak
kkkaaddaakkk
..kaaddaak..
..kaaaaaak..
..kaaaaaak..
..kaaaaaak..
..kkkkkkkk..
`),
  bowl: S(`
.....d..d...
......d..d..
.....d..d...
............
kkkkkkkkkkkk
kwwwwwwwwwwk
kaaaaaaaaaak
.kaaaaaaaak.
..kaaaaaak..
...kkkkkk...
...kkkkkk...
`),
  key: S(`
..kkkk......
.kaaaak.....
kaakkaak....
kaak.kak....
kaakkaak....
.kaaaaakkkkk
..kkkkaaaaak
......kkakak
........k.k.
`),
  ribbon: S(`
...kkkkkk...
..kaaaaaak..
.kaawaaaaak.
.kaaaaaaaak.
.kaaaaaaaak.
..kaaaaaak..
...kkkkkk...
...kbk.kbk..
..kbbk.kbbk.
..kbk...kbk.
..kk.....kk.
`),
}

/** Small corner badges, 5 × 5. */
const BADGES: string[][] = [
  ['..k..', '.kwk.', 'kwwwk', '.kwk.', '..k..'],
  ['.kkk.', 'kkwkk', 'kwwwk', 'kkwkk', '.kkk.'],
  ['kk.kk', 'kwkwk', 'kwwwk', '.kwk.', '..k..'],
  ['..kkk', '..kwk', '..k..', 'kkk..', 'kkk..'],
  ['....k', '...kk', 'k.kk.', 'kkk..', '.k...'],
]

/** Question-mark badges, for dilemma cards: never used on a mission, so the two sets never share a picture. */
const QBADGES: string[][] = [
  ['.kkk.', 'k..wk', '..wk.', '.....', '..k..'],
  ['kkkk.', '...wk', '.kwk.', '.....', '.k...'],
  ['.kkk.', 'kw.wk', '..kw.', '..k..', '..w..'],
  ['.kkkk', 'k...w', '..kw.', '.....', '..k..'],
  ['kkk..', '..wk.', '.kk..', '.....', '.k...'],
]

/** a: main, b: second, d: accent, k: outline, bg/bg2: background pair. */
const PALETTES = [
  { a: '#ff6b6b', b: '#ffd166', d: '#06d6a0', k: '#2b2d42', bg: '#fff1e6', bg2: '#ffe0cc' },
  { a: '#4cc9f0', b: '#f72585', d: '#ffd60a', k: '#1d3557', bg: '#e8f7fd', bg2: '#d0eefa' },
  { a: '#80ed99', b: '#38a3a5', d: '#ff9f1c', k: '#22333b', bg: '#effbf1', bg2: '#d9f5de' },
  { a: '#ffb703', b: '#fb8500', d: '#219ebc', k: '#3d2c1e', bg: '#fff8e1', bg2: '#ffefc0' },
  { a: '#b388eb', b: '#ffc8dd', d: '#72efdd', k: '#2d1e4a', bg: '#f4eefe', bg2: '#e7dcfc' },
  { a: '#f4845f', b: '#7bdff2', d: '#f9dc5c', k: '#3a2618', bg: '#fdf0ea', bg2: '#fbdccd' },
  { a: '#56cfe1', b: '#80ffdb', d: '#ff70a6', k: '#0b3954', bg: '#e9fafd', bg2: '#ccf3f9' },
  { a: '#ef476f', b: '#ffd6e0', d: '#118ab2', k: '#3b1f2b', bg: '#fdeef2', bg2: '#fbd8e2' },
  { a: '#a7c957', b: '#6a994e', d: '#f2e8cf', k: '#283618', bg: '#f4f9e9', bg2: '#e5f0cc' },
  { a: '#ff9f68', b: '#ffe66d', d: '#4ecdc4', k: '#3c2a21', bg: '#fff3ea', bg2: '#ffe2cc' },
  { a: '#7678ed', b: '#f7b801', d: '#f35b04', k: '#1b1b3a', bg: '#eeeefd', bg2: '#dcdcfb' },
  { a: '#2ec4b6', b: '#cbf3f0', d: '#ff9f1c', k: '#123c38', bg: '#e8f9f7', bg2: '#cdf2ee' },
]

const PATTERNS = ['plain', 'dots', 'stripes', 'checks', 'sparkle'] as const

export const ART_COMBOS = PALETTES.length * PATTERNS.length * BADGES.length

/** The SVG for card `i` (0-based across all cards) showing `motif`. */
export function pixelArt(motif: string, i: number, set: 'mission' | 'dilemma' = 'mission'): string {
  const sprite = SPRITES[motif] ?? SPRITES.star
  const pal = PALETTES[i % PALETTES.length]
  const pattern = PATTERNS[Math.floor(i / PALETTES.length) % PATTERNS.length]
  const badge = (set === 'dilemma' ? QBADGES : BADGES)[Math.floor(i / (PALETTES.length * PATTERNS.length)) % BADGES.length]
  const flip = Math.floor(i / ART_COMBOS) % 2 === 1
  const px: string[] = []
  const rect = (x: number, y: number, c: string) => px.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/>`)
  // Background, 16 × 16.
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) {
      const alt =
        pattern === 'dots' ? x % 4 === 1 && y % 4 === 1 : pattern === 'stripes' ? (x + y) % 6 < 2 : pattern === 'checks' ? (Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0 : pattern === 'sparkle' ? (x * 7 + y * 13) % 17 === 0 : false
      rect(x, y, alt ? pal.bg2 : pal.bg)
    }
  const colour: Record<string, string> = { k: pal.k, a: pal.a, b: pal.b, d: pal.d, w: '#ffffff' }
  sprite.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (colour[ch]) rect(2 + (flip ? 11 - x : x), 2 + y, colour[ch])
    })
  )
  badge.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === 'k') rect(11 + x, y, pal.k)
      else if (ch === 'w') rect(11 + x, y, pal.d)
    })
  )
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">${px.join('')}</svg>`
}
