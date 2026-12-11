/**
 * Figures for English worksheets, drawn in code so a generated section can have
 * a new diagram every time: Venn diagrams, word clines, mind maps, flow charts
 * and cycles (the graphic organisers of the STELLAR sheets), plus line drawings
 * the generator writes as SVG, kept only when they use plain shapes.
 */

export type DiagramKind = 'venn' | 'cline' | 'web' | 'flow' | 'cycle'
export const DIAGRAM_KINDS: DiagramKind[] = ['venn', 'cline', 'web', 'flow', 'cycle']

/**
 * venn:  labels [left circle, right circle], groups [left only, both, right only]
 * cline: labels [weakest end, strongest end], groups [[words from weakest to strongest]]
 * web:   labels [centre], groups [[branch heading, item, item], ...]
 * flow:  labels [], groups [[step, step, ...]] in order
 * cycle: labels [], groups [[stage, stage, ...]] that loop back to the first
 * A blank for the pupil is "____".
 */
export type Diagram = { kind: DiagramKind; title?: string; labels: string[]; groups: string[][] }

const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** Plain text of a worksheet string: marks dropped, a blank as a line. */
const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[\[([^\]]*)\]\](\(\d+\))?/g, '$1').replace(/_{3,}/g, '________').trim()

/** Words broken into lines of at most `max` characters. */
function wrap(text: string, max: number): string[] {
  const out: string[] = []
  let line = ''
  for (const w of plain(text).split(/\s+/).filter(Boolean)) {
    if (line && (line + ' ' + w).length > max) {
      out.push(line)
      line = w
    } else line = line ? `${line} ${w}` : w
  }
  if (line) out.push(line)
  return out.length ? out : ['']
}

const LH = 17 // line height, in viewBox units (600 wide ≈ 160 mm)

function textLines(lines: string[], cx: number, top: number, opts: { bold?: boolean; size?: number } = {}): string {
  const size = opts.size ?? 13
  return lines
    .map((l, i) => `<text x="${cx}" y="${top + i * LH + size}" text-anchor="middle" font-size="${size}"${opts.bold ? ' font-weight="700"' : ''}>${x(l)}</text>`)
    .join('')
}

const ARROW = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#000"/></marker></defs>'

function svg(w: number, h: number, body: string, mm = 165): string {
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="none" style="width:${mm}mm;max-width:100%;height:auto;font-family:inherit">${body}</svg>`
}

function venn(d: Diagram): string {
  const [a = '', b = ''] = d.labels
  const [left = [], both = [], right = []] = d.groups
  const col = (items: string[], max: number) => items.flatMap((t) => [...wrap(t, max), ''])
  const L = col(left, 15), M = col(both, 11), R = col(right, 15)
  const tallest = Math.max(L.length, M.length, R.length) * LH
  const r = Math.max(130, tallest / 2 + 50)
  const cy = 40 + r, h = cy + r + 14
  const c1 = 300 - r * 0.62, c2 = 300 + r * 0.62
  const top = (n: number) => cy - (n * LH) / 2
  return svg(
    600,
    h,
    `<circle cx="${c1}" cy="${cy}" r="${r}" stroke="#000" stroke-width="2"/><circle cx="${c2}" cy="${cy}" r="${r}" stroke="#000" stroke-width="2"/>` +
      `<g fill="#000">${textLines([plain(a)], c1 - r * 0.35, 6, { bold: true, size: 16 })}${textLines([plain(b)], c2 + r * 0.35, 6, { bold: true, size: 16 })}` +
      `${textLines(L, c1 - r * 0.5, top(L.length))}${textLines(M, 300, top(M.length))}${textLines(R, c2 + r * 0.5, top(R.length))}</g>`,
  )
}

function cline(d: Diagram): string {
  // A staircase of word boxes, one column each, rising from weakest to strongest above a sloping line.
  const words = d.groups[0] ?? []
  const n = Math.max(words.length, 1)
  const col = 560 / n, bw = col - 10
  const wrapped = words.map((w) => wrap(w, Math.max(6, Math.floor(bw / 7.5))))
  const bh = Math.max(...wrapped.map((l) => l.length), 1) * LH + 12
  const rise = Math.min(bh + 8, 260 / n + 10)
  const H = 40 + bh + rise * (n - 1) + 40
  const base = (i: number) => H - 40 - i * rise // bottom of box i
  let body = `<line x1="14" y1="${H - 22}" x2="588" y2="${base(n - 1) - bh - 6 + rise * 0.2}" stroke="#000" stroke-width="2.5" marker-end="url(#ah)"/>`
  wrapped.forEach((lines, i) => {
    const cx = 20 + col * i + col / 2, y = base(i) - bh - 14
    body += `<rect x="${cx - bw / 2}" y="${y}" width="${bw}" height="${bh}" rx="4" fill="#fff" stroke="#000" stroke-width="1.5"/><g fill="#000">${textLines(lines, cx, y + 5)}</g>`
  })
  const [lo = '', hi = ''] = d.labels
  body += `<g fill="#000" font-style="italic">${lo ? `<text x="12" y="${H - 4}" font-size="12">${x(plain(lo))}</text>` : ''}${hi ? `<text x="588" y="${base(n - 1) - bh - 22}" font-size="12" text-anchor="end">${x(plain(hi))}</text>` : ''}</g>`
  return svg(600, H, ARROW + body)
}

/** Boxes of wrapped text, sized to their lines. */
function box(lines: string[], heading: string | null, cx: number, cy: number, w: number) {
  const head = heading ? wrap(heading, Math.floor(w / 8)) : []
  const hgt = (head.length + lines.length) * LH + 14 + (head.length && lines.length ? 4 : 0)
  const y = cy - hgt / 2
  const svg = `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${hgt}" rx="6" fill="#fff" stroke="#000" stroke-width="1.5"/><g fill="#000">${textLines(head, cx, y + 6, { bold: true })}${textLines(lines, cx, y + 6 + head.length * LH + (head.length ? 4 : 0))}</g>`
  return { svg, h: hgt, y }
}

function web(d: Diagram): string {
  const branches = d.groups.filter((g) => g.length)
  const k = Math.max(branches.length, 1)
  const W = 640, bw = k > 4 ? 150 : 175
  const sized = branches.map(([head, ...items]) => box(items.flatMap((t) => wrap(t, Math.floor(bw / 8))), head ?? '', 0, 0, bw).h)
  const tall = Math.max(60, ...sized)
  const rx = 225, ry = Math.max(140, tall / 2 + 95)
  const H = ry * 2 + tall + 20, cx = W / 2, cy = H / 2
  let lines = '', boxes = ''
  branches.forEach(([head, ...items], i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / k
    const bx = cx + rx * Math.cos(a), by = cy + ry * Math.sin(a)
    lines += `<line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" stroke="#000" stroke-width="1.5"/>`
    boxes += box(items.flatMap((t) => wrap(t, Math.floor(bw / 8))), head ?? '', bx, by, bw).svg
  })
  const centre = wrap(d.labels[0] ?? '', 16)
  const eh = centre.length * LH + 30
  boxes += `<ellipse cx="${cx}" cy="${cy}" rx="95" ry="${eh / 2 + 6}" fill="#fff" stroke="#000" stroke-width="2"/><g fill="#000">${textLines(centre, cx, cy - (centre.length * LH) / 2 - 2, { bold: true, size: 14 })}</g>`
  return svg(W, H, lines + boxes)
}

function flow(d: Diagram): string {
  const steps = d.groups[0] ?? []
  const per = steps.length <= 4 ? steps.length : steps.length <= 6 ? 3 : 4
  const bw = per >= 4 ? 120 : 150, gap = (600 - per * bw) / Math.max(per, 1)
  const rows = Math.ceil(steps.length / Math.max(per, 1))
  const tall = Math.max(50, ...steps.map((s) => wrap(s, Math.floor(bw / 8)).length * LH + 14))
  const rowH = tall + 46, H = rows * rowH + 10
  let body = ''
  steps.forEach((s, i) => {
    const r = Math.floor(i / per), c = i % per
    const cx = gap / 2 + bw / 2 + c * (bw + gap), cy = 10 + r * rowH + tall / 2
    body += box(wrap(s, Math.floor(bw / 8)), null, cx, cy, bw).svg
    if (i < steps.length - 1) {
      if (c < per - 1) body += `<line x1="${cx + bw / 2 + 4}" y1="${cy}" x2="${cx + bw / 2 + gap - 6}" y2="${cy}" stroke="#000" stroke-width="1.8" marker-end="url(#ah)"/>`
      else {
        const nx = gap / 2 + bw / 2
        body += `<path d="M${cx} ${cy + tall / 2 + 4} V${cy + tall / 2 + 22} H${nx} V${cy + rowH - tall / 2 - 6}" stroke="#000" stroke-width="1.8" marker-end="url(#ah)"/>`
      }
    }
  })
  return svg(600, H, ARROW + body)
}

function cycle(d: Diagram): string {
  const stages = d.groups[0] ?? []
  const k = Math.max(stages.length, 1)
  const bw = k > 5 ? 130 : 150
  const tall = Math.max(46, ...stages.map((s) => wrap(s, Math.floor(bw / 8)).length * LH + 14))
  const rx = 200, ry = Math.max(120, tall + 60)
  const W = 600, H = ry * 2 + tall + 20, cx = W / 2, cy = H / 2
  const pos = stages.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / k
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as const
  })
  let arrows = ''
  pos.forEach(([ax, ay], i) => {
    const [bx, by] = pos[(i + 1) % k]
    if (k < 2) return
    // From the edge of one box towards the next, along the ellipse's outside.
    const t0 = 0.3, t1 = 0.7
    const mx = (ax + bx) / 2, my = (ay + by) / 2
    const ox = (mx - cx) * 0.25, oy = (my - cy) * 0.25
    const p = (t: number) => [ax + (bx - ax) * t + ox * 4 * t * (1 - t), ay + (by - ay) * t + oy * 4 * t * (1 - t)]
    const [sx, sy] = p(t0), [qx, qy] = [mx + ox, my + oy], [ex, ey] = p(t1)
    arrows += `<path d="M${sx} ${sy} Q${qx} ${qy} ${ex} ${ey}" stroke="#000" stroke-width="1.8" marker-end="url(#ah)"/>`
  })
  const boxes = stages.map((s, i) => box(wrap(s, Math.floor(bw / 8)), null, pos[i][0], pos[i][1], bw).svg).join('')
  return svg(W, H, ARROW + arrows + boxes)
}

/** The diagram as SVG markup. */
export function diagramSvg(d: Diagram): string {
  switch (d.kind) {
    case 'venn': return venn(d)
    case 'cline': return cline(d)
    case 'web': return web(d)
    case 'flow': return flow(d)
    case 'cycle': return cycle(d)
  }
}

const TAGS = new Set(['svg', 'g', 'defs', 'marker', 'title', 'line', 'polyline', 'polygon', 'rect', 'circle', 'ellipse', 'path', 'text', 'tspan'])
const ATTRS = new Set([
  'xmlns', 'viewbox', 'width', 'height', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'points', 'd', 'dx', 'dy',
  'fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity', 'stroke-opacity',
  'font-size', 'font-weight', 'font-style', 'font-family', 'text-anchor', 'dominant-baseline', 'transform', 'id',
  'marker-end', 'marker-start', 'markerwidth', 'markerheight', 'refx', 'refy', 'orient', 'preserveaspectratio',
])

/**
 * A line drawing the generator wrote, if it is only plain shapes and text: no
 * scripts, links, styles, embedded images or outside references. The root's size
 * is replaced so it fits the page. Empty string when it is not safe to show.
 */
export function safeSvg(raw: string, mm = 120): string {
  const s = (raw ?? '').trim()
  if (!/^<svg[\s>]/i.test(s) || !/<\/svg>$/i.test(s) || s.length > 60000) return ''
  if (/<!|<\?|javascript:|data:|&#|\\u|url\((?!#[\w-]+\))|expression\(/i.test(s)) return ''
  for (const m of s.matchAll(/<\/?\s*([a-zA-Z][\w:-]*)/g)) if (!TAGS.has(m[1].toLowerCase())) return ''
  for (const tag of s.matchAll(/<\s*[a-zA-Z][\w:-]*((?:\s+[^\s=>/]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*\/?\s*>/g)) {
    for (const a of tag[1].matchAll(/([^\s=]+)\s*=/g)) if (!ATTRS.has(a[1].toLowerCase())) return ''
  }
  // Every tag must have been one of the well-formed ones checked above.
  const all = s.match(/<[^>]*>/g) ?? []
  const ok = all.every((t) => /^<\/\s*[a-zA-Z][\w:-]*\s*>$/.test(t) || /^<\s*[a-zA-Z][\w:-]*(?:\s+[^\s=>/]+\s*=\s*(?:"[^"]*"|'[^']*'))*\s*\/?\s*>$/.test(t))
  if (!ok || !/viewBox\s*=/i.test(s)) return ''
  return s.replace(/^<svg\b([^>]*)>/i, (_, attrs: string) => `<svg${attrs.replace(/\s(width|height|style)\s*=\s*("[^"]*"|'[^']*')/gi, '')} style="width:${mm}mm;max-width:100%;height:auto">`)
}
