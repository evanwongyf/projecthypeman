/**
 * Printable A4 sheets for Additionals: posters, kits and project packs.
 * Every page is exactly 210 × 297 mm; the print window waits for the pixel
 * fonts before it prints.
 */

export const PIXEL_FONTS =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&display=swap">'

const BASE_CSS = `
@page { size: A4 portrait; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #e9e6df; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: 'Pixelify Sans', 'Trebuchet MS', sans-serif; color: #1d1d1f; font-variant-ligatures: none; font-feature-settings: 'liga' 0, 'clig' 0; }
.a4 { width: 210mm; height: 297mm; margin: 8mm auto; background: #fff; position: relative; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,.15); }
.px { font-family: 'Press Start 2P', monospace; }
.cut { border: 1.2px dashed #9a9a9a; }
@media print { html, body { background: #fff; } .a4 { margin: 0; box-shadow: none; break-after: page; } .a4:last-child { break-after: auto; } }
@media screen and (max-width: 220mm) { .a4 { margin: 0 auto 6mm; } }
`

/** A whole printable document: one `.a4` div per page. */
export function a4Doc(title: string, pages: string[], css: string): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title>${PIXEL_FONTS}<style>${BASE_CSS}${css}</style></head><body>${pages.map((p) => `<section class="a4">${p}</section>`).join('')}</body></html>`
}

/** Opens the document in a new tab; with `print`, prints once the fonts are in. */
export function openA4(html: string, print: boolean): string | null {
  const w = window.open('', '_blank')
  if (!w) return 'Allow pop-ups for this site to open the printable.'
  w.document.write(html)
  w.document.close()
  if (print) {
    const go = () => setTimeout(() => w.print(), 250)
    const fonts = w.document.fonts
    if (fonts) fonts.ready.then(go, go)
    else go()
  }
  return null
}

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** An SVG as an <img> data URL, for embedding pixel art in printables. */
export const svgImg = (svg: string, cls = '', style = '') => `<img class="${cls}" style="${style}" src="data:image/svg+xml;utf8,${encodeURIComponent(svg)}" alt="">`
