import digitsUrl from '../lessons/lx-digits.woff2?url'
import minusUrl from '../lessons/lx-minus.woff2?url'
import qtypesJson from './worksheet-qtypes.json'

export type QType = 'mcq' | 'short' | 'long'
export type Difficulty = 'easy' | 'medium' | 'hard'

export type SpecRow = { chapter: string; chapterPart: string; concept: string; type: QType; difficulty: Difficulty }
export type SpecPart = { label: string; type: QType | 'mixed'; count: number; rows: SpecRow[] }
export type WorksheetSpec = {
  level: string
  mode: 'topic' | 'mixed' | 'custom'
  topics: string[]
  difficulty: Difficulty | 'mixed'
  parts: SpecPart[]
  notes: string
}

export type Step = { left: string; right: string; why: string }
export type Sub = { label: string; text: string; marks: number; answer: string; steps: Step[] }
export type Question = {
  type: QType
  concept: string
  text: string
  marks: number
  options: string[]
  correctOption: number
  workingLines: number
  subparts: Sub[]
  answer: string
  steps: Step[]
}
export type Worksheet = { parts: { label: string; instructions: string; questions: Question[] }[] }

export type ChatMessage = { role: 'user' | 'assistant'; text: string; at: string }
export type WorksheetJob = {
  id: string
  status: 'pending' | 'running' | 'done' | 'error'
  task?: 'generate' | 'edit'
  projectName?: string
  title?: string
  subtitle?: string
  createdAt?: string
  updatedAt?: string
  spec?: WorksheetSpec
  worksheet?: Worksheet
  chat?: ChatMessage[]
  versions?: { at: string; note: string }[]
  error?: string
}
export type ProjectEntry = { id: string; projectName: string; title: string; status: string; updatedAt: string }

export const LEVELS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'] as const

export const CHAPTERS: Record<(typeof LEVELS)[number], string[]> = {
  P1: ['Numbers up to 20', 'Number Bonds', 'Addition and Subtraction within 20', 'Ordinal Numbers and Position', 'Numbers up to 100', 'Addition and Subtraction within 100', 'Multiplication and Division', 'Money', 'Length', 'Time', '2D Shapes', 'Picture Graphs'],
  P2: ['Numbers up to 1000', 'Addition and Subtraction', 'Multiplication and Division', 'Fractions', 'Money', 'Length', 'Mass', 'Volume of Liquid', 'Time', '2D and 3D Shapes', 'Picture Graphs'],
  P3: ['Numbers to 10 000', 'Addition and Subtraction', 'Multiplication and Division', 'Fractions', 'Money', 'Length, Mass and Volume', 'Time', 'Area and Perimeter', 'Angles', 'Perpendicular and Parallel Lines', 'Bar Graphs'],
  P4: ['Numbers up to 100 000', 'Factors and Multiples', 'Four Operations: Multiplication and Division', 'Mixed Numbers and Improper Fractions', 'Fraction of a Set', 'Decimals up to 3 Decimal Places', 'Four Operations on Decimals', 'Area and Perimeter', 'Angles', 'Rectangle and Square', 'Line Symmetry', 'Nets', 'Tables, Line Graphs and Pie Charts'],
  P5: ['Numbers to 10 Million and Order of Operations', 'Fractions: Four Operations', 'Decimals and Conversion of Units', 'Percentage', 'Rate', 'Area of Triangle', 'Volume of Cube and Cuboid', 'Angles on Lines and at a Point', 'Properties of Triangles', 'Parallelogram, Rhombus and Trapezium'],
  P6: ['Fractions: Division', 'Percentage', 'Ratio', 'Algebra', 'Area and Circumference of Circle', 'Volume of Cube and Cuboid', 'Special Quadrilaterals', 'Average'],
}

/** Question types per chapter, sorted from the assessment books (scripts/av1/categorise.mjs). */
export type QTypeInfo = { name: string; description: string; count: number }
const QTYPES = qtypesJson as Record<string, Record<string, QTypeInfo[]>>
export const qtypes = (level: string, chapter: string): QTypeInfo[] => QTYPES[level]?.[chapter] ?? []

export const TYPE_LABEL:Record<QType | 'mixed', string> = { mcq: 'Multiple choice', short: 'Short answer', long: 'Long answer', mixed: 'Mixed' }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** [a/b] and [w a/b] become stacked fractions; everything else is escaped text. */
function fr(s: string): string {
  return esc(s).replace(/(\d) : (?=\d)/g, '$1\u00a0:\u00a0').replace(/\[(\d+ )?(\d+)\/(\d+)\]/g, (_, w: string | undefined, a: string, b: string) => {
    const f = `<span class="fr"><span>${a}</span><span>${b}</span></span>`
    return w ? `<span class="mx">${w.trim()}${f}</span>` : f
  })
}

/** Consecutive "=" steps share one table so every "=" lines up; sentences break the run. */
function stepsHtml(steps: Step[]): string {
  const out: string[] = []
  let rows: string[] = []
  const flush = () => {
    if (rows.length) out.push(`<table class="eq">${rows.join('')}</table>`)
    rows = []
  }
  for (const s of steps) {
    const why = s.why.trim() ? `<td class="w">${fr(s.why)}</td>` : '<td class="w"></td>'
    if (s.right.trim()) {
      // One "=" per line: a chained right side ("5 × 8 = 40") carries on below.
      const chain = s.right.split(/\s=\s/).map((x) => x.trim()).filter(Boolean)
      chain.forEach((r, i) =>
        rows.push(`<tr><td class="l">${i ? '' : fr(s.left)}</td><td class="e">=</td><td class="r">${fr(r)}</td>${i ? '<td class="w"></td>' : why}</tr>`)
      )
    } else {
      flush()
      out.push(`<div class="kt"><span>${fr(s.left)}</span>${s.why.trim() ? `<span class="why">${fr(s.why)}</span>` : ''}</div>`)
    }
  }
  flush()
  return out.join('')
}


function questionHtml(q: Question, n: number): string {
  const opts =
    q.type === 'mcq' && q.options.length
      ? `<div class="opts">${q.options.map((o, i) => `<span><b>(${i + 1})</b> ${fr(o)}</span>`).join('')}</div>`
      : ''
  const subs = q.subparts.map((s) => `<div class="part"><b>(${esc(s.label)})</b> ${fr(s.text)} <span class="pm">[${s.marks}]</span></div>`).join('')
  const lines = Math.min(16, Math.max(q.type === 'mcq' ? 2 : 3, q.workingLines || 0, q.subparts.length * 4 + 2 * (q.subparts.length ? 1 : 0), q.type === 'long' ? 7 : 0))
  const ans =
    q.type === 'mcq'
      ? '<span class="ansline">ANS: ( &nbsp;&nbsp;&nbsp; )</span>'
      : q.subparts.length
        ? q.subparts.map((s) => `<span class="ansline"><b>(${esc(s.label)})</b> ANS: __________</span>`).join('')
        : '<span class="ansline">ANS: ______________</span>'
  return `<div class="q">
  <div class="qhead"><span class="qn">${String(n).padStart(2, '0')}</span><span class="marks">[${q.marks}]</span></div>
  <div class="qtext">${fr(q.text)}${opts}${subs}</div>
  <div class="work" style="height:${(lines * 1.65).toFixed(2)}em"></div>
  <div class="ansrow">${ans}</div>
</div>`
}

function keyHtml(q: Question, n: number): string {
  const body = q.subparts.length
    ? q.subparts.map((s) => `<div class="kh">(${esc(s.label)})</div>${stepsHtml(s.steps)}<div class="kans"><b>ANS</b> (${esc(s.label)}) ${fr(s.answer)}</div>`).join('')
    : `${stepsHtml(q.steps)}<div class="kans"><b>ANS</b> ${q.type === 'mcq' && q.correctOption >= 0 ? `(${q.correctOption + 1}) ` : ''}${fr(q.answer)}</div>`
  return `<div class="k"><div class="khead"><span class="qn">${String(n).padStart(2, '0')}</span><span class="kq">${fr(q.text)}</span><span class="kc">${esc(q.concept)}</span></div>${body}</div>`
}

/** The whole printable document: worksheet pages, then the answer key from a new page. */
export function worksheetHtml(ws: Worksheet, title: string, subtitle: string, tag: string): string {
  const total = ws.parts.reduce((n, p) => n + p.questions.reduce((m, q) => m + q.marks, 0), 0)
  let n = 0
  const parts = ws.parts
    .map((p) => {
      const qs = p.questions.map((q) => questionHtml(q, ++n)).join('')
      const marks = p.questions.reduce((m, q) => m + q.marks, 0)
      return `<h2 class="sec"><span>${esc(p.label.toUpperCase())}</span> ${fr(p.instructions)} <em>${marks} mark${marks === 1 ? '' : 's'}</em></h2>${qs}`
    })
    .join('')
  n = 0
  const keys = ws.parts.map((p) => `<h2 class="sec"><span>${esc(p.label.toUpperCase())}</span></h2>${p.questions.map((q) => keyHtml(q, ++n)).join('')}`).join('')
  const head = (sub: string) =>
    `<header class="top"><div class="title"><span class="px">${esc(tag)}</span><span class="tt">${esc(title || 'WORKSHEET')}</span></div><div class="sub">${esc(sub)}</div></header>`
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title || 'Worksheet')}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&display=swap">
<style>${CSS.replace('DIGITS_URL', new URL(digitsUrl, location.href).href).replace('MINUS_URL', new URL(minusUrl, location.href).href)}</style></head><body>
<div class="flow" data-label="${esc((title || 'Worksheet').toUpperCase())}">
${head(subtitle || 'WORKSHEET')}
<div class="who"><span class="name">NAME <i></i></span><span>CLASS <i class="s"></i></span><span>DATE <i class="s"></i></span><span class="score">SCORE <i class="s"></i>/ ${total}</span></div>
<div class="tip">▶ Show your working clearly, one step per line. Give fractions in their simplest form.</div>
${parts}
<div class="end">★ GAME OVER · CHECK YOUR ANSWERS ★</div>
</div>
<div class="flow key" data-label="${esc((title || 'Worksheet').toUpperCase())}">
${head('ANSWER KEY · STEP BY STEP')}
<div class="tip">One step per line. Each "=" sits under the one above it. Notes on the right say why.</div>
${keys}
</div>
<div id="pages"></div>
<script>${PAGINATE}</script>
</body></html>`
}

/**
 * Flows each part (worksheet, then answer key) onto fixed A4 pages, so the
 * preview shows exactly what prints, and numbers the pages of each part from 1.
 * A section heading never sits alone at the foot of a page.
 */
const PAGINATE = `(function () {
  function paginate() {
    var out = document.getElementById('pages');
    [].slice.call(document.querySelectorAll('.flow')).forEach(function (flow) {
      var key = flow.classList.contains('key');
      var pages = [];
      function newPage() {
        var p = document.createElement('section');
        p.className = 'page' + (key ? ' key' : '');
        var b = document.createElement('div');
        b.className = 'body';
        var f = document.createElement('div');
        f.className = 'foot';
        p.appendChild(b);
        p.appendChild(f);
        out.appendChild(p);
        pages.push(p);
        return b;
      }
      var body = newPage();
      [].slice.call(flow.children).forEach(function (el) {
        body.appendChild(el);
        if (body.scrollHeight <= body.clientHeight + 1 || body.children.length === 1) return;
        body.removeChild(el);
        var carry = [el];
        var last = body.lastElementChild;
        if (last && last.classList.contains('sec') && body.children.length > 1) {
          body.removeChild(last);
          carry.unshift(last);
        }
        body = newPage();
        carry.forEach(function (c) { body.appendChild(c); });
      });
      pages.forEach(function (p, i) {
        var foot = p.querySelector('.foot');
        var a = document.createElement('span');
        a.textContent = flow.getAttribute('data-label');
        var b = document.createElement('span');
        b.textContent = (key ? 'ANSWER KEY · ' : '') + 'PAGE ' + (i + 1) + ' OF ' + pages.length;
        foot.appendChild(a);
        foot.appendChild(b);
      });
      flow.parentNode.removeChild(flow);
    });
    document.documentElement.setAttribute('data-paged', '1');
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(paginate, paginate);
})();`

const CSS = `
@font-face { font-family: 'Lx Digits'; src: url('DIGITS_URL') format('woff2'); font-weight: 400 700; }
@font-face { font-family: 'Lx Minus'; src: url('MINUS_URL') format('woff2'); font-weight: 400 700; }
@page { size: A4 portrait; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; background: #fff; color: #000; }
body { font-family: 'Lx Digits', 'Pixelify Sans', monospace; font-size: 12pt; font-weight: 500; line-height: 1.38; text-rendering: geometricPrecision; -webkit-font-smoothing: antialiased; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.flow { width: 184mm; margin: 0 auto; display: flex; flex-direction: column; gap: 3.4mm; }
.page { width: 210mm; height: 297mm; padding: 12mm 13mm 0; position: relative; background: #fff; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }
.page .body { height: 268mm; display: flex; flex-direction: column; gap: 3.4mm; }
.page .body > * { flex-shrink: 0; }
.foot { position: absolute; left: 13mm; right: 13mm; bottom: 8mm; display: flex; justify-content: space-between; gap: 6mm; border-top: 2px solid #000; padding-top: 1.4mm; font-size: 9pt; font-weight: 700; letter-spacing: 0.08em; }
.foot span:first-child { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.foot span:last-child { white-space: nowrap; }
@media screen { body { background: #e9e9e9; padding: 8mm 0; } .page { margin: 0 auto 8mm; box-shadow: 0 2px 10px rgba(0,0,0,.15); } }
@media print { body { background: #fff; padding: 0; } }
.px, .qn, .sec span, .end, .kh { font-family: 'Lx Minus', 'Press Start 2P', monospace; }
.top { border: 3px solid #000; box-shadow: 4px 4px 0 #000; break-inside: avoid; }
.title { display: flex; align-items: stretch; }
.title .px { background: #000; color: #fff; font-size: 16px; padding: 3.2mm 3.5mm; display: flex; align-items: center; white-space: nowrap; }
.title .tt { font-family: 'Press Start 2P', monospace; font-size: 16px; padding: 3mm 4mm; display: flex; align-items: center; line-height: 1.5; text-transform: uppercase; }
.sub { border-top: 3px solid #000; padding: 1.4mm 3.5mm; font-size: 10.5pt; letter-spacing: 0.1em; font-weight: 700; text-transform: uppercase; }
.who { display: flex; gap: 5mm; font-weight: 700; font-size: 10.5pt; letter-spacing: 0.08em; align-items: flex-end; margin-top: 1mm; }
.who span { display: flex; align-items: flex-end; gap: 2mm; flex: none; }
.who span.name { flex: 1; }
.who i { flex: 1; border-bottom: 1.5px solid #000; height: 1.1em; }
.who i.s { flex: 0 0 22mm; }
.who .score { flex: 0 0 auto; border: 2px solid #000; padding: 1.2mm 2mm; }
.tip { border: 2px dashed #000; padding: 1.6mm 3mm; font-size: 10.5pt; }
.sec { margin: 2mm 0 0; font-size: 11pt; font-weight: 600; display: flex; align-items: center; gap: 3mm; break-after: avoid; }
.sec span { background: #000; color: #fff; font-size: 8px; padding: 1.6mm 2.5mm; font-weight: 400; white-space: nowrap; }
.sec em { margin-left: auto; font-style: normal; font-size: 10pt; white-space: nowrap; }
.q { border: 2.5px solid #000; padding: 2.4mm 3mm 2.6mm; display: flex; flex-direction: column; box-shadow: 3px 3px 0 #000; break-inside: avoid; }
.qhead { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.3mm; }
.qn { background: #000; color: #fff; font-size: 8px; padding: 1.2mm 1.8mm; }
.marks, .pm { font-size: 10pt; font-weight: 700; }
.opts { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2mm 6mm; margin-top: 1.6mm; padding-left: 2mm; }
.part { margin-top: 1.2mm; padding-left: 2mm; }
.work { min-height: 8mm; margin-top: 1.6mm; }
.ansrow { display: flex; justify-content: flex-end; gap: 6mm; font-weight: 700; font-size: 11pt; margin-top: 1.6mm; }
.fr { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; font-size: 0.86em; line-height: 1.05; margin: 0 0.12em; }
.fr > span:first-child { border-bottom: 1.6px solid currentColor; padding: 0 0.15em; }
.fr > span:last-child { padding: 0 0.15em; }
.mx { white-space: nowrap; }
.end { text-align: center; font-size: 8px; border: 3px solid #000; padding: 3mm; letter-spacing: 0.1em; margin-top: 2mm; break-inside: avoid; }
.k { border: 2px solid #000; padding: 1.6mm 3mm 1.8mm; break-inside: avoid; }
.khead { display: flex; gap: 2.5mm; align-items: flex-start; margin-bottom: 0.8mm; }
.khead .qn { flex: none; margin-top: 0.4mm; }
.kq { font-size: 9.5pt; color: #000; flex: 1; }
.kc { font-size: 9pt; border: 1.5px solid #000; padding: 0.3mm 1.5mm; white-space: nowrap; }
.kh { font-size: 8px; margin: 1.6mm 0 0.6mm; }
.kt { display: flex; justify-content: space-between; gap: 4mm; padding-left: 4mm; font-size: 10.5pt; margin: 0.6mm 0; }
table.eq { border-collapse: collapse; margin: 0.4mm 0 0.4mm 4mm; font-size: 10.5pt; width: calc(100% - 4mm); }
table.eq td { padding: 0.2mm 0; vertical-align: middle; }
table.eq td.l { white-space: nowrap; padding-right: 2mm; width: 1%; }
table.eq td.e { width: 1%; padding-right: 2mm; }
table.eq td.r { white-space: nowrap; width: 1%; }
.why, table.eq td.w { font-size: 9.5pt; text-align: right; color: #000; padding-left: 4mm; }
.why::before, table.eq td.w:not(:empty)::before { content: '← '; }
.key .fr { font-size: 0.8em; line-height: 0.98; }
.kans { display: inline-block; margin: 1mm 0 0 4mm; border: 2px solid #000; padding: 0.6mm 2.5mm; font-weight: 700; font-size: 11pt; }
.kans b { font-family: 'Press Start 2P', monospace; font-size: 8px; font-weight: 400; background: #000; color: #fff; padding: 0.8mm 1.4mm; margin-right: 1.5mm; vertical-align: middle; }
`

