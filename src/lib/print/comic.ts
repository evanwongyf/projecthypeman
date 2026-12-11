/**
 * Tiny pixel comics for the values posters: two pupils in a scene, a prop
 * from the mission sprites, and a speech bubble.
 */
import { SPRITES } from '../missions/pixel'
import { esc, svgImg } from './a4'

// 12 × 17 pupil: h hair, s skin, k eyes, m mouth, t shirt, p shorts or skirt, e shoes.
const KID = [
  '...hhhhhh...',
  '..hhhhhhhh..',
  '..hssssssh..',
  '..ssksskss..',
  '..ssssssss..',
  '..ssmmmmss..',
  '...ssssss...',
  '....ssss....',
  '..tttttttt..',
  '.tttttttttt.',
  'stttttttttts',
  's.tttttttt.s',
  '..tttttttt..',
  '..pppppppp..',
  '..ppp..ppp..',
  '..ppp..ppp..',
  '..eee..eee..',
]
const WAVE = ['s...ssss....', 's.tttttttt..', 'stttttttttt.', '.ttttttttts.', '..tttttttt.s']

export type Kid = { hair: string; skin: string; shirt: string; pants: string; long?: boolean; wave?: boolean; sad?: boolean }

function kidRects(k: Kid, ox: number, oy: number, flip: boolean): string {
  const rows = KID.slice()
  if (k.wave) rows.splice(7, 5, ...WAVE)
  if (k.sad) rows[5] = '..sssmmsss..'
  const col: Record<string, string> = { h: k.hair, s: k.skin, k: '#1d1d1f', m: k.sad ? '#7a3b2e' : '#c2410c', t: k.shirt, p: k.pants, e: '#2b2b2b' }
  const out: string[] = []
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      let c = col[ch]
      // Long hair falls past the face on both sides.
      if (!c && k.long && y >= 2 && y <= 8 && (x === 1 || x === 10)) c = k.hair
      if (c) out.push(`<rect x="${ox + (flip ? 11 - x : x)}" y="${oy + y}" width="1" height="1" fill="${c}"/>`)
    })
  )
  return out.join('')
}

function propRects(motif: string, ox: number, oy: number, colours: { a: string; b: string; d: string }): string {
  const sprite = SPRITES[motif]
  if (!sprite) return ''
  const c: Record<string, string> = { k: '#1d1d1f', a: colours.a, b: colours.b, d: colours.d, w: '#ffffff' }
  const out: string[] = []
  sprite.forEach((row, y) => [...row].forEach((ch, x) => c[ch] && out.push(`<rect x="${ox + x}" y="${oy + y}" width="1" height="1" fill="${c[ch]}"/>`)))
  return out.join('')
}

export type Panel = {
  /** Who speaks: the left pupil (a) or the right one (b). */
  who: 'a' | 'b'
  say: string
  caption: string
  prop?: string
  a?: Partial<Kid>
  b?: Partial<Kid>
}

/** One comic panel as HTML: pixel scene plus a speech bubble. */
export function panelHtml(p: Panel, a: Kid, b: Kid, theme: { bg: string; floor: string; a: string; b: string; d: string }): string {
  const ka = { ...a, ...p.a }
  const kb = { ...b, ...p.b }
  const W = 52
  const H = 34
  const scene = [
    `<rect x="0" y="0" width="${W}" height="${H}" fill="${theme.bg}"/>`,
    `<rect x="0" y="${H - 3}" width="${W}" height="3" fill="${theme.floor}"/>`,
    // A few background pixels so the scene is not flat.
    ...[3, 12, 38, 47].map((x, i) => `<rect x="${x}" y="${4 + (i % 2) * 3}" width="1" height="1" fill="${theme.floor}" opacity="0.5"/>`),
    kidRects(ka, 7, H - 3 - 17, false),
    kidRects(kb, W - 7 - 12, H - 3 - 17, true),
    p.prop ? `<g transform="translate(20.5 ${H - 3 - 11}) scale(0.92)">${propRects(p.prop, 0, 0, theme)}</g>` : '',
  ].join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges">${scene}</svg>`
  return `<div class="panel"><div class="scene">${svgImg(svg, 'scene-img')}<div class="bubble ${p.who}">${esc(p.say)}</div></div><div class="cap">${esc(p.caption)}</div></div>`
}
