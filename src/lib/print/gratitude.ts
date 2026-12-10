/**
 * Gratitude Jar kit, all A4: jar labels and how it works, cut-out slips
 * (drawing slips for lower primary, writing slips for upper), 20 weekly
 * prompts with a Jar Friday routine, and a jar tracker to colour in.
 */
import { pixelArt } from '../missions/pixel'
import { a4Doc, esc, svgImg } from './a4'

export type GratitudeBand = 'lower' | 'upper'

export const PROMPTS: Record<GratitudeBand, string[]> = {
  lower: [
    'Someone who helped me this week',
    'A friend who made me smile',
    'Something yummy I ate',
    'A person at school who keeps us safe',
    'A toy or game I love',
    'Someone in my family',
    'Something fun we did in class',
    'A teacher who helped me learn',
    'A place I like to go',
    'Something in nature I saw',
    'A kind thing someone said to me',
    'Something I can do now that I could not before',
    'Someone who shared with me',
    'The canteen auntie or uncle',
    'A book or story I enjoyed',
    'Our cleaners who keep school clean',
    'A happy moment at recess',
    'Something about my home',
    'A classmate who is good at something',
    'Anything that made today great',
  ],
  upper: [
    'Someone who helped me without being asked',
    'A mistake that taught me something',
    'A person at school we rarely thank',
    'A friend who stood up for me or others',
    'Something my family does that I take for granted',
    'A challenge I am glad I faced',
    'A teacher who believed in me',
    'Something in Singapore I am thankful for',
    'A skill I have improved this term',
    'Someone who listened to me',
    'A small thing that made a big difference',
    'A classmate whose kindness I noticed',
    'Something about my health or body',
    'A memory that makes me smile',
    'A community worker who keeps us going',
    'An opportunity I have that others may not',
    'Someone I can learn from',
    'A moment I felt I belonged',
    'Something I learnt about another culture',
    'Something I am looking forward to',
  ],
}

const art = (motif: string, i: number) => svgImg(pixelArt(motif, i), 'ga')

function labelsPage(cls: string): string {
  const label = (i: number) => `<div class="label cut">
    <div class="lb-art">${art('heart', 7 + i)}</div>
    <div class="lb-text">
      <div class="px lb-kick">${cls ? esc(cls.toUpperCase()) : 'OUR CLASS'}</div>
      <div class="px lb-title">GRATITUDE<br>JAR</div>
      <div class="lb-sub">Fill it with thank-yous!</div>
    </div>
    <div class="lb-art">${art('star', 21 + i)}</div>
  </div>`
  return `<div class="pg">
    <div class="px pg-h">GRATITUDE JAR KIT · LABELS</div>
    <p class="pg-note">Cut out a label and stick it on a clear jar or box. The spare label is for the class door.</p>
    ${label(0)}${label(1)}
    <div class="how">
      <div class="px how-h">HOW IT WORKS</div>
      <ol>
        <li><b>Write or draw</b> a thank-you on a slip whenever someone does something kind.</li>
        <li><b>Fold it</b> and drop it in the jar. Add your name, or leave it secret.</li>
        <li><b>Colour a dot</b> on the jar tracker for every slip.</li>
        <li><b>Jar Friday:</b> read three slips aloud and thank the people in them.</li>
      </ol>
    </div>
    <div class="sotw cut"><div class="px sotw-h">★ SLIP OF THE WEEK ★</div><div class="sotw-pin">pin this week's slip here</div><div class="ln">Week <i></i> Chosen by <i></i></div></div>
  </div>`
}

function slipsPage(band: GratitudeBand): string {
  const n = 8
  const slip = (i: number) =>
    band === 'lower'
      ? `<div class="slip cut"><div class="sl-top">${art(['heart', 'smile', 'star', 'flower'][i % 4], 40 + i)}<span class="px">THANK YOU!</span></div><div class="draw">draw it here</div><div class="ln">Thank you, <i></i></div><div class="ln">for <i></i></div></div>`
      : `<div class="slip cut"><div class="sl-top">${art(['heart', 'smile', 'star', 'flower', 'sun'][i % 5], 60 + i)}<span class="px">I AM GRATEFUL</span></div><div class="ln">for <i></i></div><div class="ln"><i></i></div><div class="ln">because <i></i></div><div class="ln"><i></i></div><div class="ln sm">from <i></i> date <i></i></div></div>`
  return `<div class="pg">
    <div class="px pg-h">GRATITUDE SLIPS · CUT ALONG THE DASHES</div>
    <div class="slips ${band}">${Array.from({ length: n }, (_, i) => slip(i)).join('')}</div>
  </div>`
}

function promptsPage(band: GratitudeBand): string {
  const icons = ['heart', 'smile', 'cake', 'umbrella', 'ball', 'house', 'star', 'book', 'tree', 'flower', 'chat', 'trophy', 'gift', 'bowl', 'note', 'broom', 'sun', 'key', 'globe', 'letter']
  return `<div class="pg">
    <div class="px pg-h">20 WEEKS OF GRATITUDE PROMPTS</div>
    <p class="pg-note">One prompt a week. Read it out on Monday; pupils add slips about it all week.</p>
    <div class="prompts">${PROMPTS[band].map((p, i) => `<div class="pr"><span class="px pn">W${i + 1}</span>${art(icons[i], 120 + i)}<span>${esc(p)}</span></div>`).join('')}</div>
    <div class="how">
      <div class="px how-h">JAR FRIDAY · 10 MINUTES</div>
      <ol>
        <li>Shake the jar and pick three slips.</li>
        <li>Read each one aloud (skip names if the writer wants).</li>
        <li>The class says <b>"Thank you!"</b> to the person thanked.</li>
        <li>Pin one slip on the board as the <b>Slip of the Week</b>.</li>
      </ol>
    </div>
  </div>`
}

function trackerPage(cls: string): string {
  const goals: [number, string][] = [
    [10, 'Class cheer + gold star on the door'],
    [25, 'Extra 10 minutes of games'],
    [50, 'Class celebration of your choice'],
  ]
  return `<div class="pg tracker">
    <div class="px pg-h">${cls ? esc(cls.toUpperCase()) + ' · ' : ''}JAR TRACKER</div>
    <p class="pg-note">Colour one dot for every slip in the jar. Reach a star to unlock a reward!</p>
    <div class="jar">
      <div class="lid"></div><div class="neck"></div>
      <div class="body">${Array.from({ length: 50 }, (_, i) => {
        const n = i + 1
        const goal = goals.find(([g]) => g === n)
        return `<span class="dot${goal ? ' goal' : ''}">${goal ? '★' : n}</span>`
      }).join('')}</div>
    </div>
    <div class="goals">${goals.map(([g, r]) => `<div class="goal-row"><span class="px">★ ${g}</span><span>${esc(r)}</span></div>`).join('')}</div>
  </div>`
}

const CSS = `
.pg { position: absolute; inset: 0; padding: 12mm 12mm 10mm; display: flex; flex-direction: column; gap: 5mm; font-family: 'Trebuchet MS', Arial, sans-serif; }
.lb-sub, .sotw-pin { font-family: 'Pixelify Sans', sans-serif; }
.pg-h { font-size: 11pt; color: #b4235a; }
.pg-note { margin: -2mm 0 0; font-size: 12pt; color: #444; }
.ga { image-rendering: pixelated; display: block; }
.label { display: flex; align-items: center; gap: 6mm; padding: 6mm 8mm; height: 62mm; border-radius: 4mm; background: #fff5f8; }
.lb-art { width: 34mm; height: 34mm; flex-shrink: 0; border: 1mm solid #1d1d1f; background: #fff; }
.lb-art .ga { width: 100%; height: 100%; }
.lb-text { flex: 1; text-align: center; }
.lb-kick { font-size: 8pt; color: #b4235a; letter-spacing: 0.08em; }
.lb-title { font-size: 22pt; line-height: 1.35; margin: 3mm 0; color: #1d1d1f; }
.lb-sub { font-size: 14pt; font-weight: 600; }
.sotw { flex: 1; border-radius: 4mm; padding: 5mm 7mm; display: flex; flex-direction: column; gap: 3mm; background: #fffbea; }
.sotw-h { font-size: 12pt; text-align: center; color: #b4235a; }
.sotw-pin { flex: 1; border: 0.8mm dashed #d9b84a; border-radius: 3mm; display: grid; place-items: center; color: #b49a3c; font-size: 12pt; }
.how { border: 1mm solid #1d1d1f; box-shadow: 1.4mm 1.4mm 0 #1d1d1f; background: #fff; padding: 5mm 6mm; }
.how-h { font-size: 9pt; color: #b4235a; margin-bottom: 3mm; }
.how ol { margin: 0; padding-left: 6mm; display: grid; gap: 2mm; font-size: 13pt; line-height: 1.35; }
.slips { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; flex: 1; }
.slips.lower { grid-template-rows: repeat(4, 1fr); }
.slips.upper { grid-template-rows: repeat(4, 1fr); }
.slip { padding: 3.5mm 4mm; display: flex; flex-direction: column; gap: 2mm; border-radius: 2mm; }
.sl-top { display: flex; align-items: center; gap: 2.5mm; }
.sl-top .ga { width: 9mm; height: 9mm; border: 0.6mm solid #1d1d1f; }
.sl-top .px { font-size: 8pt; color: #b4235a; }
.draw { flex: 1; border: 0.6mm dashed #c9c9c9; border-radius: 2mm; display: grid; place-items: center; color: #bbb; font-size: 10pt; }
.ln { display: flex; align-items: flex-end; gap: 1.5mm; font-size: 12pt; min-height: 7mm; }
.ln i { flex: 1; border-bottom: 0.4mm solid #555; height: 1px; }
.ln.sm { font-size: 10pt; }
.prompts { display: grid; grid-template-columns: 1fr 1fr; gap: 2.4mm 5mm; }
.pr { display: flex; align-items: center; gap: 2.5mm; border-bottom: 0.4mm dashed #ccc; padding-bottom: 2.2mm; font-size: 12pt; line-height: 1.25; }
.pr .ga { width: 9mm; height: 9mm; flex-shrink: 0; border: 0.5mm solid #1d1d1f; }
.pn { font-size: 7pt; width: 9mm; flex-shrink: 0; color: #b4235a; }
.tracker { align-items: center; gap: 4mm; }
.jar { display: flex; flex-direction: column; align-items: center; margin-top: 2mm; }
.lid { width: 92mm; height: 12mm; background: #b4235a; border: 1.2mm solid #1d1d1f; }
.neck { width: 80mm; height: 6mm; border-left: 1.2mm solid #1d1d1f; border-right: 1.2mm solid #1d1d1f; background: #fdf2f7; }
.body { width: 140mm; padding: 6mm 8mm; display: grid; grid-template-columns: repeat(5, 1fr); gap: 3.2mm; border: 1.2mm solid #1d1d1f; border-radius: 0 0 10mm 10mm; background: #fdf2f7; box-shadow: 1.6mm 1.6mm 0 #1d1d1f; }
.dot { width: 14mm; height: 14mm; justify-self: center; border: 0.8mm solid #1d1d1f; border-radius: 50%; display: grid; place-items: center; font-size: 11pt; color: #999; background: #fff; font-family: Arial, sans-serif; font-weight: 700; }
.dot.goal { border-color: #b4235a; color: #b4235a; font-size: 15pt; border-width: 1.2mm; }
.goals { width: 140mm; display: grid; gap: 2mm; }
.goal-row { display: flex; gap: 4mm; align-items: center; font-size: 13pt; border: 0.8mm solid #1d1d1f; padding: 2.4mm 4mm; background: #fff; }
.goal-row .px { font-size: 9pt; color: #b4235a; width: 22mm; }
`

export function gratitudeDoc(band: GratitudeBand, cls = '', pages: ('labels' | 'slips' | 'prompts' | 'tracker')[] = ['labels', 'slips', 'prompts', 'tracker']): string {
  const make = { labels: () => labelsPage(cls), slips: () => slipsPage(band), prompts: () => promptsPage(band), tracker: () => trackerPage(cls) }
  return a4Doc('Gratitude Jar kit', pages.map((p) => make[p]()), CSS)
}
