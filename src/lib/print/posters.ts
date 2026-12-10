/**
 * Class values posters: one A4 poster per value, in pixel type, with a
 * four-panel pixel comic, what the value looks like and sounds like, and a
 * class promise.
 */
import { SPRITES } from '../missions/pixel'
import { a4Doc, esc, svgImg } from './a4'
import { panelHtml, type Kid, type Panel } from './comic'

export type ValuePoster = {
  key: string
  title: string
  tagline: string
  motif: string
  theme: { main: string; dark: string; light: string; bg: string; floor: string; a: string; b: string; d: string }
  kids: [Kid, Kid]
  comic: Panel[]
  looks: string[]
  sounds: string[]
  promise: string
}

const KIDS = {
  ali: { hair: '#2b1d14', skin: '#c68642', shirt: '#2563eb', pants: '#1e3a5f' },
  mei: { hair: '#1b1b1b', skin: '#f1c27d', shirt: '#e11d48', pants: '#4b5563', long: true },
  priya: { hair: '#3b2414', skin: '#8d5524', shirt: '#16a34a', pants: '#374151', long: true },
  ben: { hair: '#6b3e1e', skin: '#ffdbac', shirt: '#f59e0b', pants: '#1f2937' },
  siti: { hair: '#2a1a10', skin: '#d4a373', shirt: '#7c3aed', pants: '#334155', long: true },
  jun: { hair: '#111111', skin: '#f3d1a6', shirt: '#0891b2', pants: '#1e293b' },
} satisfies Record<string, Kid>

export const POSTERS: ValuePoster[] = [
  {
    key: 'respect',
    title: 'RESPECT',
    tagline: 'I treat people, their things and their beliefs with care.',
    motif: 'hand',
    theme: { main: '#7c3aed', dark: '#3b1a78', light: '#efe7ff', bg: '#f5f0ff', floor: '#c4b0f5', a: '#a78bfa', b: '#fde68a', d: '#34d399' },
    kids: [KIDS.ali, KIDS.mei],
    comic: [
      { who: 'a', say: 'Can I borrow your eraser?', caption: 'Ask first.', prop: 'pencil' },
      { who: 'b', say: 'Sure! Here you go.', caption: 'Share kindly.' },
      { who: 'a', say: 'Thank you, Mei!', caption: 'Say thanks.', a: { wave: true } },
      { who: 'b', say: 'You returned it. Thanks!', caption: 'Give it back.', prop: 'star' },
    ],
    looks: ['Waiting for my turn to speak', 'Asking before I touch', 'Listening with my eyes', 'Keeping shared things neat'],
    sounds: ['"Please" and "thank you"', '"Excuse me"', '"What do you think?"', '"Can I borrow this?"'],
    promise: 'In our class, everyone is treated with respect.',
  },
  {
    key: 'responsibility',
    title: 'RESPONSIBILITY',
    tagline: 'I do my part, keep my promises and own my mistakes.',
    motif: 'broom',
    theme: { main: '#2563eb', dark: '#13306e', light: '#e3edff', bg: '#eef4ff', floor: '#a9c4f5', a: '#60a5fa', b: '#fbbf24', d: '#f472b6' },
    kids: [KIDS.jun, KIDS.priya],
    comic: [
      { who: 'b', say: 'Oops, I spilled my water!', caption: 'Mistakes happen.', b: { sad: true }, prop: 'drop' },
      { who: 'a', say: 'Let me get a cloth.', caption: 'Help out.' },
      { who: 'b', say: 'I will wipe it up myself.', caption: 'Own it.', prop: 'broom' },
      { who: 'a', say: 'All clean. Well done!', caption: 'Finish the job.', a: { wave: true }, prop: 'star' },
    ],
    looks: ['Doing my class duty on time', 'Handing in my homework', 'Cleaning up my own mess', 'Keeping my promises'],
    sounds: ['"I will do it."', '"That was my mistake."', '"How can I help?"', '"I am done. What next?"'],
    promise: 'In our class, we each do our part.',
  },
  {
    key: 'resilience',
    title: 'RESILIENCE',
    tagline: 'When things are hard, I keep trying and ask for help.',
    motif: 'trophy',
    theme: { main: '#ea580c', dark: '#7a2e06', light: '#ffedd5', bg: '#fff5eb', floor: '#f8c08f', a: '#fb923c', b: '#fde047', d: '#38bdf8' },
    kids: [KIDS.ben, KIDS.siti],
    comic: [
      { who: 'a', say: 'I got it wrong again...', caption: 'Hard moments come.', a: { sad: true }, prop: 'puzzle' },
      { who: 'b', say: 'Try a different way!', caption: 'Encourage.' },
      { who: 'a', say: 'Let me draw a model.', caption: 'Change the plan.', prop: 'pencil' },
      { who: 'a', say: 'I did it! I can do it now!', caption: 'Keep going.', a: { wave: true }, prop: 'trophy' },
    ],
    looks: ['Trying again after a mistake', 'Asking for help when stuck', 'Cheering for others when I lose', 'Breaking big tasks into steps'],
    sounds: ['"I can\'t do it YET."', '"Let me try another way."', '"Can you show me?"', '"Mistakes help me learn."'],
    promise: 'In our class, we never give up on each other.',
  },
  {
    key: 'integrity',
    title: 'INTEGRITY',
    tagline: 'I do the right thing, even when no one is watching.',
    motif: 'key',
    theme: { main: '#16a34a', dark: '#0b4d23', light: '#dcfce7', bg: '#effcf3', floor: '#a3e2b8', a: '#4ade80', b: '#facc15', d: '#f87171' },
    kids: [KIDS.priya, KIDS.ali],
    comic: [
      { who: 'a', say: 'Someone dropped $2!', caption: 'A choice.', prop: 'key' },
      { who: 'b', say: 'No one saw. Keep it?', caption: 'A test.' },
      { who: 'a', say: 'No. It is not mine.', caption: 'Choose right.' },
      { who: 'b', say: 'Let\'s give it to the teacher!', caption: 'Do right together.', b: { wave: true }, prop: 'heart' },
    ],
    looks: ['Doing my own work', 'Returning what is not mine', 'Owning up to mistakes', 'Playing fair in games'],
    sounds: ['"That is not mine."', '"I did it. I\'m sorry."', '"Let\'s play fair."', '"I will tell the truth."'],
    promise: 'In our class, we are honest and fair.',
  },
  {
    key: 'care',
    title: 'CARE',
    tagline: 'I notice when others need help and I act with kindness.',
    motif: 'heart',
    theme: { main: '#db2777', dark: '#6e0f3a', light: '#fce7f3', bg: '#fff0f7', floor: '#f5b3d2', a: '#f472b6', b: '#fde68a', d: '#22d3ee' },
    kids: [KIDS.siti, KIDS.jun],
    comic: [
      { who: 'b', say: 'I fell down...', caption: 'Someone is hurt.', b: { sad: true }, prop: 'plus' },
      { who: 'a', say: 'Are you okay?', caption: 'Notice.' },
      { who: 'a', say: 'I will get the teacher.', caption: 'Get help.', prop: 'plus' },
      { who: 'b', say: 'Thank you for caring!', caption: 'Kindness helps.', b: { wave: true }, prop: 'heart' },
    ],
    looks: ['Inviting someone to join', 'Helping a friend who is hurt', 'Sharing what I have', 'Checking on someone who is sad'],
    sounds: ['"Are you okay?"', '"Come and join us!"', '"Do you need help?"', '"You can do it!"'],
    promise: 'In our class, no one is left alone.',
  },
  {
    key: 'harmony',
    title: 'HARMONY',
    tagline: 'I get along with everyone and celebrate our differences.',
    motif: 'globe',
    theme: { main: '#0d9488', dark: '#064a44', light: '#ccfbf1', bg: '#ecfdf9', floor: '#9fe3d8', a: '#2dd4bf', b: '#fcd34d', d: '#fb7185' },
    kids: [KIDS.mei, KIDS.priya],
    comic: [
      { who: 'a', say: 'We both want the ball!', caption: 'A problem.', prop: 'ball' },
      { who: 'b', say: 'Let\'s take turns.', caption: 'Find a fair way.' },
      { who: 'a', say: 'Or play together?', caption: 'Better together.', prop: 'ball' },
      { who: 'b', say: 'Yay! Teamwork!', caption: 'Everyone wins.', a: { wave: true }, b: { wave: true }, prop: 'star' },
    ],
    looks: ['Taking turns and sharing', 'Working with anyone in a group', 'Learning about other festivals', 'Solving problems calmly'],
    sounds: ['"Let\'s take turns."', '"What do you think?"', '"Tell me about your festival!"', '"Let\'s find a way together."'],
    promise: 'In our class, we are one team.',
  },
]

function bigArt(motif: string, t: ValuePoster['theme']): string {
  const sprite = SPRITES[motif] ?? SPRITES.star
  const c: Record<string, string> = { k: '#1d1d1f', a: t.a, b: t.b, d: t.d, w: '#ffffff' }
  const r: string[] = []
  sprite.forEach((row, y) => [...row].forEach((ch, x) => c[ch] && r.push(`<rect x="${x + 1}" y="${y + 1}" width="1" height="1" fill="${c[ch]}"/>`)))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" shape-rendering="crispEdges">${r.join('')}</svg>`
}

/** Pixel stars scattered on the header band. */
const sparkle = (c: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 20" preserveAspectRatio="none" shape-rendering="crispEdges">${[
    [3, 3],
    [14, 12],
    [27, 5],
    [40, 15],
    [52, 4],
    [63, 13],
    [8, 16],
    [33, 11],
  ]
    .map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/><rect x="${x - 1}" y="${y}" width="3" height="1" fill="${c}" opacity="0.45"/><rect x="${x}" y="${y - 1}" width="1" height="3" fill="${c}" opacity="0.45"/>`)
    .join('')}</svg>`

export function posterPage(p: ValuePoster, className = ''): string {
  const t = p.theme
  const panels = p.comic.map((x) => panelHtml(x, p.kids[0], p.kids[1], { bg: t.bg, floor: t.floor, a: t.a, b: t.b, d: t.d })).join('')
  const size = p.title.length > 10 ? 25 : p.title.length > 8 ? 30 : 36
  return `<div class="poster" style="--m:${t.main};--dk:${t.dark};--lt:${t.light};--bg:${t.bg}">
  <header class="ph">
    <div class="sp">${svgImg(sparkle('#ffffff'))}</div>
    <div class="ph-text">
      <div class="px ph-kicker">${className ? `${esc(className.toUpperCase())} · ` : ''}OUR CLASS VALUE</div>
      <h1 class="px" style="font-size:${size}pt">${esc(p.title)}</h1>
      <p class="ph-tag">${esc(p.tagline)}</p>
    </div>
    <div class="ph-art">${svgImg(bigArt(p.motif, t))}</div>
  </header>
  <div class="comic">${panels}</div>
  <div class="ls">
    <div class="box"><div class="px bh">LOOKS LIKE</div><ul>${p.looks.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="box"><div class="px bh">SOUNDS LIKE</div><ul>${p.sounds.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  </div>
  <footer class="pf"><span class="px">★</span> ${esc(p.promise)} <span class="px">★</span></footer>
</div>`
}

const POSTER_CSS = `
.poster { position: absolute; inset: 0; padding: 9mm 10mm 8mm; display: flex; flex-direction: column; gap: 5mm; background: var(--bg); border: 3mm solid var(--dk); }
.ph { position: relative; background: var(--m); color: #fff; border: 1.2mm solid var(--dk); box-shadow: 1.6mm 1.6mm 0 var(--dk); padding: 6mm 7mm; display: flex; align-items: center; gap: 5mm; min-height: 50mm; }
.ph .sp { position: absolute; inset: 0; opacity: 0.55; pointer-events: none; }
.ph .sp img { width: 100%; height: 100%; display: block; }
.ph-text { position: relative; flex: 1; min-width: 0; }
.ph-kicker { font-size: 7pt; letter-spacing: 0.1em; opacity: 0.9; }
.ph h1 { margin: 3mm 0 3mm; line-height: 1.15; letter-spacing: 0.02em; text-shadow: 0.8mm 0.8mm 0 var(--dk); }
.ph-tag { margin: 0; font-size: 14pt; font-weight: 600; line-height: 1.3; }
.ph-art { position: relative; width: 40mm; height: 40mm; flex-shrink: 0; background: #fff; border: 1.2mm solid var(--dk); image-rendering: pixelated; }
.ph-art img { width: 100%; height: 100%; display: block; image-rendering: pixelated; }
.comic { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
.panel { background: #fff; border: 1mm solid var(--dk); box-shadow: 1.2mm 1.2mm 0 var(--dk); }
.scene { position: relative; }
.scene-img { display: block; width: 100%; height: auto; image-rendering: pixelated; }
.bubble { position: absolute; top: 2.5mm; max-width: 62%; background: #fff; border: 0.8mm solid #1d1d1f; padding: 1.4mm 2.4mm; font-size: 11pt; font-weight: 600; line-height: 1.2; }
.bubble.a { left: 3mm; }
.bubble.b { right: 3mm; text-align: right; }
.bubble::after { content: ''; position: absolute; bottom: -2.6mm; width: 2.2mm; height: 2.2mm; background: #fff; border: 0.8mm solid #1d1d1f; border-top: 0; border-left: 0; transform: rotate(45deg); }
.bubble.a::after { left: 5mm; }
.bubble.b::after { right: 5mm; }
.cap { border-top: 1mm solid var(--dk); background: var(--lt); padding: 1.4mm 2.5mm; font-size: 11pt; font-weight: 700; color: var(--dk); }
.ls { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; flex: 1; }
.box { background: #fff; border: 1mm solid var(--dk); box-shadow: 1.2mm 1.2mm 0 var(--dk); padding: 3.5mm 4mm; }
.bh { font-size: 10pt; color: var(--m); margin-bottom: 2.5mm; }
.box ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 3.4mm; }
.box li { font-size: 14.5pt; line-height: 1.25; padding-left: 5mm; position: relative; }
.box li::before { content: ''; position: absolute; left: 0; top: 0.42em; width: 2.2mm; height: 2.2mm; background: var(--m); }
.pf { text-align: center; background: var(--dk); color: #fff; padding: 3mm; font-size: 14pt; font-weight: 700; }
.pf .px { font-size: 10pt; }
`

export function postersDoc(keys: string[], className = ''): string {
  const list = POSTERS.filter((p) => keys.includes(p.key))
  return a4Doc('Class values posters', list.map((p) => posterPage(p, className)), POSTER_CSS)
}

/** One poster on its own, for the on-screen preview. */
export const posterDoc = (key: string, className = '') => postersDoc([key], className)
