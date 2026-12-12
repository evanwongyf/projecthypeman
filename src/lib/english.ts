/**
 * English layout: passages, word boxes, notices and tables, cloze blanks,
 * editing marks, MCQ brackets and answer lines. Used by the TSS references
 * and by English worksheets, so a generated worksheet looks like the book.
 *
 * Text conventions (the generator writes them, the TSS books are stored in them):
 * - "(7) ________" in a passage is numbered blank 7.
 * - "[[word]](7)" is an underlined word with its number (editing, words in context).
 * - "______" on its own is a write-in line; "**bold**" is bold.
 */

/** A block of shared material printed before a section's questions. */
export type EBlock =
  | { t: 'p'; text: string; title?: string }
  | { t: 'box'; items: string[]; title?: string }
  | { t: 'img'; src: string; w: number; h: number; alt?: string }
  | { t: 'table'; rows: string[][]; title?: string }
  | { t: 'notice'; text: string; title?: string }
  /** A worked example shown once above the questions, in a dashed box. */
  | { t: 'example'; text: string; title?: string }
  /** A graphic organiser drawn in code (Venn, cline, mind map, flow chart, cycle). */
  | ({ t: 'diagram' } & Diagram)
  /** A line drawing written as SVG; shown only if it passes safeSvg. */
  | { t: 'svg'; svg: string; title?: string; alt?: string }
  /** Pictures in a row (from the picture library), each with an optional label such as "1". */
  | { t: 'gallery'; pictures: { src: string; w: number; h: number; alt?: string; label?: string }[]; title?: string }

import { diagramSvg, safeSvg, type Diagram } from './english-figures.js'

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Inline marks; `num` renumbers blanks (a worksheet numbers questions across sections). */
export function inline(text: string, num: (n: string) => string = (n) => n): string {
  let s = esc(text)
  s = s.replace(/\[\[?([^[\]\n]+?)\]\]?\s*\((\d{1,3})\)/g, (_, w, n) => `<span class="e-ul" data-n="${num(n)}"><u>${w}</u><sup>(${num(n)})</sup></span>`)
  s = s.replace(/\((\d{1,3})\)\s*_{3,}/g, (_, n) => `<span class="e-blank"><b>(${num(n)})</b><i></i></span>`)
  s = s.replace(/_{4,}/g, '<span class="e-line"></span>')
  s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  return s
}

/** A block as plain text, for a model section shown to the writer. */
export function blockText(b: EBlock): string {
  switch (b.t) {
    case 'p':
    case 'notice':
      return b.text
    case 'example':
      return `[EXAMPLE] ${b.text}`
    case 'box':
      return `[WORD BOX] ${b.items.join('  ')}`
    case 'table':
      return b.rows.map((r) => r.join(' | ')).join('\n')
    case 'img':
      return `[PICTURE${b.alt ? `, its text: ${b.alt.replace(/\n/g, ' / ')}` : ''}]`
    case 'diagram':
      return `[DIAGRAM ${b.kind}${b.title ? ` "${b.title}"` : ''}] labels: ${b.labels.join(' | ')}; ${b.groups.map((g) => `(${g.join(' | ')})`).join(' ')}`
    case 'svg':
      return `[DRAWING${b.alt ? `: ${b.alt}` : ''}]`
    case 'gallery':
      return `[PICTURES: ${b.pictures.map((i, k) => `${i.label || k + 1}. ${i.alt ?? ''}`).join('; ')}]`
  }
}

/** One piece of shared material. Paragraphs of a passage come out as separate rows, so a long passage can break across pages. */
export function blockHtml(b: EBlock, num?: (n: string) => string, figBase = ''): string[] {
  switch (b.t) {
    case 'p': {
      const paras = b.text.split(/\n+/).filter((x) => x.trim())
      const out = paras.map((p, i) => `<div class="e-psg${i === 0 ? ' first' : ''}${i === paras.length - 1 ? ' last' : ''}">${i === 0 && b.title ? `<div class="e-ttl">${esc(b.title)}</div>` : ''}<p>${inline(p, num)}</p></div>`)
      return out
    }
    case 'box': {
      // As many columns as the longest entry allows, so long expressions never spill out of the box.
      const longest = Math.max(0, ...b.items.map((w) => w.replace(/\*\*/g, '').length))
      const cols = Math.min(b.items.length || 1, longest <= 14 ? 4 : longest <= 22 ? 3 : longest <= 34 ? 2 : 1)
      return [`<div class="e-box c${cols}">${b.title ? `<div class="e-ttl">${esc(b.title)}</div>` : ''}<div class="e-words">${b.items.map((w) => `<span>${inline(w, num)}</span>`).join('')}</div></div>`]
    }
    case 'example': {
      // Question line(s) then its answer, labelled; a one-line example prints as it is.
      const ls = b.text.split(/\n+/).map((l) => l.trim()).filter(Boolean)
      const body =
        ls.length >= 2
          ? `<div class="e-qa"><b>Question:</b><div>${ls.slice(0, -1).map((l) => `<p>${inline(l, num)}</p>`).join('')}</div><b>Answer:</b><div><p>${inline(ls[ls.length - 1], num)}</p></div></div>`
          : ls.map((l) => `<p>${inline(l, num)}</p>`).join('')
      return [`<div class="e-example"><div class="e-ex-t">${esc(b.title || 'Example')}</div>${body}</div>`]
    }
    case 'notice':
      return [`<div class="e-notice">${b.title ? `<div class="e-nt">${esc(b.title)}</div>` : ''}${b.text.split(/\n+/).filter((x) => x.trim()).map((l) => `<p>${inline(l, num)}</p>`).join('')}</div>`]
    case 'table': {
      const [head, ...rest] = b.rows
      return [
        `<div class="e-tablewrap">${b.title ? `<div class="e-ttl">${esc(b.title)}</div>` : ''}<table class="e-table"><thead><tr>${(head ?? []).map((c) => `<th>${inline(c, num)}</th>`).join('')}</tr></thead><tbody>${rest.map((r) => `<tr>${r.map((c) => `<td>${inline(c, num)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
      ]
    }
    case 'diagram':
      return [`<div class="e-fig">${b.title ? `<div class="e-ttl">${esc(b.title)}</div>` : ''}${diagramSvg(b)}</div>`]
    case 'svg': {
      const svg = safeSvg(b.svg)
      return svg ? [`<div class="e-fig" role="img" aria-label="${esc(b.alt ?? b.title ?? 'Picture')}">${b.title ? `<div class="e-ttl">${esc(b.title)}</div>` : ''}${svg}</div>`] : []
    }
    case 'gallery': {
      const n = b.pictures.length
      const cap = n >= 4 ? 38 : n === 3 ? 52 : n === 2 ? 78 : 150
      const items = b.pictures.map((it) => `<figure><img src="${esc(figBase + it.src)}" alt="${esc(it.alt ?? '')}" style="width:${Math.min(it.w, cap)}mm;max-width:100%">${it.label ? `<figcaption>${inline(it.label, num)}</figcaption>` : ''}</figure>`)
      return [`<div class="e-fig">${b.title ? `<div class="e-ttl">${esc(b.title)}</div>` : ''}<div class="e-gallery">${items.join('')}</div></div>`]
    }
    case 'img':
      return [`<div class="e-img"><img src="${esc(figBase + b.src)}" alt="${esc(b.alt ?? '')}" style="width:${Math.min(b.w, 180)}mm;max-width:100%"></div>`]
  }
}

/** Options laid out the way the books do: four across when short, two across, or one per line when long. */
export function optionsHtml(options: string[], num?: (n: string) => string): string {
  if (!options.length) return ''
  const longest = Math.max(...options.map((o) => o.length))
  const cols = longest <= 14 ? 4 : longest <= 34 ? 2 : 1
  return `<div class="e-opts c${cols}">${options.map((o, i) => `<span><b>(${i + 1})</b> ${inline(o, num)}</span>`).join('')}</div>`
}

/** A question's text with its parts "(a) …" on their own lines. */
export function questionTextHtml(text: string, num?: (n: string) => string): string {
  return text
    .split(/\n+/)
    .filter((l) => l.trim())
    .map((l) => {
      const part = /^\(([a-z]|i{1,3}|iv|v)\)\s*/.exec(l)
      return part ? `<div class="e-part"><b>(${esc(part[1])})</b><span>${inline(l.slice(part[0].length), num)}</span></div>` : `<div class="e-line-p${/_{4,}\s*$/.test(l) ? ' e-fill' : ''}">${inline(l, num)}</div>`
    })
    .join('')
}

/** Shared styles; `scope` limits them to a container in the app (the worksheet page needs none). */
export function englishCss(scope = ''): string {
  const s = (sel: string) =>
    sel
      .split(',')
      .map((x) => `${scope} ${x.trim()}`.trim())
      .join(', ')
  return `
${s('.e-psg')} { border-left: 1.5px solid #000; border-right: 1.5px solid #000; padding: 0 4mm; margin: 0 !important; }
${s('.e-psg.first')} { border-top: 1.5px solid #000; padding-top: 3mm; }
${s('.e-psg.last')} { border-bottom: 1.5px solid #000; padding-bottom: 3mm; }
${s('.e-psg p')} { margin: 0 0 2.4mm; line-height: 1.75; text-align: left; }
${s('.e-psg.last p')} { margin-bottom: 0; }
${s('.e-psg:not(.first)')} { margin-top: -2.6mm !important; padding-top: 2.6mm; }
${s('.e-psg:not(.last) p')} { margin-bottom: 0; }
${s('.e-ttl')} { font-weight: 700; text-align: center; margin-bottom: 2mm; }
${s('.e-blank')} { white-space: nowrap; }
${s('.e-blank b')} { font-weight: 700; margin-right: 0.6mm; }
${s('.e-blank i')} { display: inline-block; width: 30mm; border-bottom: 1.3px solid #000; vertical-align: baseline; height: 1em; }
${s('.e-line')} { display: inline-block; min-width: 30mm; border-bottom: 1.3px solid #000; height: 1em; vertical-align: baseline; }
${s('.e-ul u')} { text-decoration-thickness: 1.5px; text-underline-offset: 2px; }
${s('.e-ul sup')} { font-size: 0.68em; font-weight: 700; margin-left: 0.3mm; }
${s('.e-box')} { border: 1.5px solid #000; padding: 2.6mm 5mm; width: 82%; margin-left: auto !important; margin-right: auto !important; }
${s('.e-words')} { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.6mm 4mm; justify-items: center; }
${s('.e-box.c3 .e-words')} { grid-template-columns: repeat(3, 1fr); }
${s('.e-box.c2 .e-words')} { grid-template-columns: repeat(2, 1fr); justify-items: start; }
${s('.e-box.c1 .e-words')} { grid-template-columns: 1fr; justify-items: start; }
${s('.e-box:not(.c4)')} { width: 92%; }
${s('.e-words span')} { white-space: nowrap; }
${s('.e-box.c1 .e-words span')} { white-space: normal; }
${s('.e-example')} { border: 1.5px solid #000; padding: 2mm 4mm 2.4mm; break-inside: avoid; }
${s('.e-example .e-ex-t')} { font-weight: 700; margin-bottom: 1mm; }
${s('.e-example .e-qa')} { display: grid; grid-template-columns: auto 1fr; gap: 0.6mm 3mm; }
${s('.e-example .e-qa b')} { font-weight: 700; }
${s('.e-example p')} { margin: 0.6mm 0; line-height: 1.5; }
${s('.e-sub')} { font-weight: 700; margin: 0 0 1.2mm; }
${s('.e-notice')} { border: 2px solid #000; padding: 3mm 4mm; text-align: center; }
${s('.e-notice .e-nt')} { font-weight: 700; margin-bottom: 1.6mm; text-transform: uppercase; letter-spacing: 0.04em; }
${s('.e-notice p')} { margin: 0.8mm 0; }
${s('.e-table')} { width: 100%; border-collapse: collapse; }
${s('.e-table th, .e-table td')} { border: 1.2px solid #000; padding: 1.2mm 2mm; text-align: left; vertical-align: top; }
${s('.e-table th')} { background: #eee; font-weight: 700; }
${s('.e-table td:empty')} { height: 11mm; }
${s('.e-table')} { break-inside: avoid; }
${s('.e-fig')} { display: flex; flex-direction: column; align-items: center; break-inside: avoid; }
${s('.e-fig svg')} { display: block; }
${s('.e-gallery')} { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-end; gap: 3mm 5mm; }
${s('.e-gallery figure')} { margin: 0; display: flex; flex-direction: column; align-items: center; }
${s('.e-gallery img')} { display: block; height: auto; max-height: 75mm; object-fit: contain; }
${s('.e-gallery figcaption')} { font-weight: 700; margin-top: 1mm; }
${s('.e-img')} { display: flex; justify-content: center; }
${s('.e-img img')} { display: block; height: auto; }
${s('.e-opts')} { display: grid; gap: 1.2mm 5mm; margin-top: 1.4mm; padding-left: 1mm; }
${s('.e-opts.c4')} { grid-template-columns: repeat(4, 1fr); }
${s('.e-opts.c2')} { grid-template-columns: 1fr 1fr; }
${s('.e-opts.c1')} { grid-template-columns: 1fr; }
${s('.e-opts b')} { font-weight: 700; margin-right: 0.8mm; }
${s('.e-part')} { display: flex; gap: 2mm; margin-top: 1.2mm; }
${s('.e-line-p')} { margin: 0 0 0.8mm; }
${s('.e-q')} { display: grid; grid-template-columns: 7mm 1fr auto; gap: 0 2mm; align-items: start; break-inside: avoid; }
${s('.e-q .n')} { font-weight: 700; }
${s('.e-q .m')} { font-weight: 700; white-space: nowrap; }
${s('.e-q .br')} { white-space: nowrap; font-weight: 700; }
${s('.e-rule')} { border-bottom: 1.2px solid #000; height: 8.5mm; }
${s('.e-grid')} { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.6mm 6mm; }
${s('.e-grid > span')} { display: flex; align-items: flex-end; gap: 2mm; }
${s('.e-grid > span b')} { font-weight: 700; }
${s('.e-grid > span i')} { flex: 1; border-bottom: 1.3px solid #000; height: 7mm; }
${s('.e-edit')} { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2.4mm 3mm; }
${s('.e-edit > span')} { display: flex; align-items: center; gap: 1.6mm; }
${s('.e-edit > span i')} { flex: 1; border: 1.3px solid #000; height: 8mm; }
`
}
