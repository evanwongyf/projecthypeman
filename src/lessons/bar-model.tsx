/**
 * Bar models drawn the way the Primary Mathematics books draw them:
 * names to the left, part names inside the bars, values on curly braces
 * (parts above, the whole below), a dashed line where one bar is longer
 * than another, a dashed empty box where one is shorter, and a vertical
 * brace on the right for a total across rows.
 */
import type { ReactNode } from 'react'
import './bar-model.css'

const INK = '#22263a'
export const MODEL_TONES = ['#9fc5ec', '#f5aba5', '#b6d97c', '#f7c35f', '#c9b6ff']
const FONT = "'Segoe UI Variable Display', 'Segoe UI', ui-rounded, 'SF Pro Rounded', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"

export type MPart = { w: number; fill?: string | null; text?: string; dashed?: boolean; units?: number }
export type MRow = { name?: string; parts: MPart[] }
export type MBrace = { row: number; from: number; to: number; text: string; side?: 'above' | 'below' }
export type MSpec = { rows: MRow[]; braces?: MBrace[]; right?: { from?: number; to?: number; text: string } }

// ---------------------------------------------------------------------------
// Text with stacked fractions
// ---------------------------------------------------------------------------

type Tok = { t: string } | { n: string; d: string }
const FR = /(\d+)\/(\d+)/g
function toks(s: string): Tok[] {
  const out: Tok[] = []
  let at = 0
  for (const m of s.matchAll(FR)) {
    if (m.index! > at) out.push({ t: s.slice(at, m.index) })
    out.push({ n: m[1], d: m[2] })
    at = m.index! + m[0].length
  }
  if (at < s.length) out.push({ t: s.slice(at) })
  return out
}
const charW = (c: string) => (/[0-9$?]/.test(c) ? 0.6 : /[ .,:;'’!|il]/.test(c) ? 0.3 : /[mwMW%]/.test(c) ? 0.9 : /[A-Z]/.test(c) ? 0.68 : 0.56)
let ctx: CanvasRenderingContext2D | null | undefined
const cache = new Map<string, number>()
/** The width of plain text at 100px, measured in the model's font (or guessed when there is no canvas). */
function w100(s: string) {
  let v = cache.get(s)
  if (v !== undefined) return v
  if (ctx === undefined) ctx = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null
  if (ctx) {
    ctx.font = `800 100px ${FONT}`
    v = ctx.measureText(s).width / 100
  } else v = [...s].reduce((a, c) => a + charW(c), 0)
  cache.set(s, v)
  return v
}
const plainW = (s: string, size: number) => w100(s) * size * 1.04
const FS = 0.72
export function textW(s: string, size: number) {
  return toks(s).reduce((a, k) => a + ('t' in k ? plainW(k.t, size) : Math.max(plainW(k.n, size * FS), plainW(k.d, size * FS)) + size * 0.24), 0)
}
export const hasFrac = (s: string) => /\d\/\d/.test(s)

/** One line of text, centred on (x, y), with fractions stacked. */
export function MText({ x, y, s, size, weight = 800, anchor = 'middle', colour = INK }: { x: number; y: number; s: string; size: number; weight?: number; anchor?: 'start' | 'middle' | 'end'; colour?: string }) {
  const parts = toks(s)
  const total = textW(s, size)
  let at = anchor === 'middle' ? x - total / 2 : anchor === 'end' ? x - total : x
  const out: ReactNode[] = []
  parts.forEach((k, i) => {
    if ('t' in k) {
      out.push(
        <text key={i} x={at} y={y} fontSize={size} fontWeight={weight} fill={colour} dominantBaseline="central" fontFamily={FONT} style={{ whiteSpace: 'pre' }}>
          {k.t}
        </text>,
      )
      at += plainW(k.t, size)
    } else {
      const fs = size * FS
      const w = Math.max(plainW(k.n, fs), plainW(k.d, fs)) + size * 0.24
      const cx = at + w / 2
      out.push(
        <g key={i}>
          <text x={cx} y={y - fs * 0.62} fontSize={fs} fontWeight={weight} fill={colour} textAnchor="middle" dominantBaseline="central" fontFamily={FONT}>
            {k.n}
          </text>
          <line x1={at + size * 0.08} x2={at + w - size * 0.08} y1={y} y2={y} stroke={colour} strokeWidth={Math.max(2, size / 12)} />
          <text x={cx} y={y + fs * 0.66} fontSize={fs} fontWeight={weight} fill={colour} textAnchor="middle" dominantBaseline="central" fontFamily={FONT}>
            {k.d}
          </text>
        </g>,
      )
      at += w
    }
  })
  return <g>{out}</g>
}

// ---------------------------------------------------------------------------
// Curly braces
// ---------------------------------------------------------------------------

/** A horizontal curly brace from x1 to x2; its ends touch y and its point faces away by dir (−1 up, 1 down). */
export function hBrace(x1: number, x2: number, y: number, dir: 1 | -1) {
  const h = Math.max(2, Math.min(7, (x2 - x1) / 4))
  const m = (x1 + x2) / 2
  return `M${x1} ${y} q 0 ${dir * h} ${h} ${dir * h} H ${m - h} q ${h} 0 ${h} ${dir * h} q 0 ${-dir * h} ${h} ${-dir * h} H ${x2 - h} q ${h} 0 ${h} ${-dir * h}`
}
/** A vertical curly brace from y1 to y2 at x, pointing right. */
export function vBrace(x: number, y1: number, y2: number) {
  const h = Math.max(2, Math.min(8, (y2 - y1) / 4))
  const m = (y1 + y2) / 2
  return `M${x} ${y1} q ${h} 0 ${h} ${h} V ${m - h} q 0 ${h} ${h} ${h} q ${-h} 0 ${-h} ${h} V ${y2 - h} q 0 ${h} ${-h} ${h}`
}

// ---------------------------------------------------------------------------
// The drawing
// ---------------------------------------------------------------------------

const BW = 540 // bar width for the longest row before stretching
const BH = 54
const VAL = 27 // value text size
const LAB = 22 // label text size inside bars
const NAME = 24
const BRACE = 16 // brace depth plus gaps

const braceSpace = (bs: MBrace[]) => (bs.length ? BRACE + 6 + Math.max(...bs.map((b) => (hasFrac(b.text) ? VAL * 1.9 : VAL * 1.15))) : 0)

export function ModelSvg({ spec, width }: { spec: MSpec; width?: string }) {
  const { rows } = spec
  const braces = spec.braces ?? []
  // Where each part starts and ends, in model units.
  const ends = rows.map((r) => {
    let at = 0
    return r.parts.map((p) => {
      const a = at
      at += p.w
      return [a, at] as const
    })
  })
  const max = Math.max(...ends.map((e) => (e.length ? e[e.length - 1][1] : 0)), 1e-9)
  const cuts = [...new Set(ends.flat().flat().map((v) => +v.toFixed(6)))].sort((a, b) => a - b)
  const idx = (v: number) => cuts.findIndex((c) => Math.abs(c - v) < 1e-6)
  const widths = cuts.slice(1).map((c, i) => ((c - cuts[i]) / max) * BW)
  // Make room: a part must fit its label, and a brace must fit its value.
  const need: { a: number; b: number; w: number }[] = []
  rows.forEach((r, ri) =>
    r.parts.forEach((p, pi) => {
      if (p.text) need.push({ a: idx(ends[ri][pi][0]), b: idx(ends[ri][pi][1]), w: textW(p.text, 18) + 12 })
      need.push({ a: idx(ends[ri][pi][0]), b: idx(ends[ri][pi][1]), w: 14 })
    }),
  )
  braces.forEach((b) => need.push({ a: idx(ends[b.row][b.from][0]), b: idx(ends[b.row][b.to][1]), w: textW(b.text, VAL) + 14 }))
  for (let pass = 0; pass < 4; pass++)
    for (const n of need.sort((x, y) => x.b - x.a - (y.b - y.a))) {
      const have = widths.slice(n.a, n.b).reduce((s, v) => s + v, 0)
      if (have < n.w) for (let k = n.a; k < n.b; k++) widths[k] += ((n.w - have) * (widths[k] || 1)) / (have || n.b - n.a)
    }
  const nameW = rows.some((r) => r.name) ? Math.max(...rows.map((r) => textW(r.name ?? '', NAME))) + 22 : 4
  const xs = cuts.map((_, i) => nameW + widths.slice(0, i).reduce((s, v) => s + v, 0))
  const X = (v: number) => xs[idx(v)]
  // Rows, top to bottom, with room for the braces above and below each.
  const above = rows.map((_, i) => braceSpace(braces.filter((b) => b.row === i && (b.side ?? 'above') === 'above')))
  const below = rows.map((_, i) => braceSpace(braces.filter((b) => b.row === i && b.side === 'below')))
  const ys: number[] = []
  let y = 6
  rows.forEach((_, i) => {
    y += above[i]
    ys.push(y)
    y += BH + below[i] + (i < rows.length - 1 ? 18 : 6)
  })
  const barsEnd = Math.max(...rows.map((_, i) => (ends[i].length ? X(ends[i][ends[i].length - 1][1]) : nameW)))
  let W = barsEnd + 8
  const right = spec.right
  if (right) W = barsEnd + 40 + textW(right.text, VAL) + 8
  braces.forEach((b) => (W = Math.max(W, (X(ends[b.row][b.from][0]) + X(ends[b.row][b.to][1])) / 2 + textW(b.text, VAL) / 2 + 6)))
  const H = y
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="bm-svg" style={{ width: width ?? `${(W / 17).toFixed(1)}em`, maxWidth: "100%" }} role="img">
      {rows.map((r, ri) => (
        <g key={ri}>
          {r.name && <MText x={nameW - 14} y={ys[ri] + BH / 2} s={r.name} size={NAME} anchor="end" weight={800} />}
          {r.parts.map((p, pi) => {
            const x1 = X(ends[ri][pi][0])
            const x2 = X(ends[ri][pi][1])
            const top = ys[ri]
            const bot = top + BH
            const gap = p.fill === null
            const next = r.parts[pi + 1]
            const dash = '7 5'
            return (
              <g key={pi}>
                <rect x={x1} y={top} width={x2 - x1} height={BH} fill={gap ? '#fff' : p.fill ?? MODEL_TONES[0]} />
                {p.units && p.units > 1 &&
                  [...Array(p.units - 1)].map((_, k) => {
                    const ux = x1 + ((k + 1) * (x2 - x1)) / p.units!
                    return <line key={k} x1={ux} x2={ux} y1={top} y2={bot} stroke={INK} strokeWidth={2.5} />
                  })}
                <line x1={x1} x2={x2} y1={top} y2={top} stroke={INK} strokeWidth={3} strokeDasharray={gap ? dash : undefined} />
                <line x1={x1} x2={x2} y1={bot} y2={bot} stroke={INK} strokeWidth={3} strokeDasharray={gap ? dash : undefined} />
                <line x1={x1} x2={x1} y1={top} y2={bot} stroke={INK} strokeWidth={3} strokeDasharray={p.dashed || gap ? dash : undefined} />
                {(!next || next.fill === null) && !(gap && !next) && <line x1={x2} x2={x2} y1={top} y2={bot} stroke={INK} strokeWidth={3} />}
                {gap && !next && <line x1={x2} x2={x2} y1={top} y2={bot} stroke={INK} strokeWidth={3} strokeDasharray={dash} />}
                {p.text && <MText x={(x1 + x2) / 2} y={top + BH / 2 + 1} s={p.text} size={Math.max(16, Math.min(LAB, ((x2 - x1 - 10) / textW(p.text, LAB)) * LAB))} weight={700} />}
              </g>
            )
          })}
        </g>
      ))}
      {braces.map((b, i) => {
        const x1 = X(ends[b.row][b.from][0])
        const x2 = X(ends[b.row][b.to][1])
        const up = (b.side ?? 'above') === 'above'
        const edge = up ? ys[b.row] - 5 : ys[b.row] + BH + 5
        const dir = up ? -1 : 1
        const tall = hasFrac(b.text) ? VAL * 1.9 : VAL * 1.15
        return (
          <g key={i}>
            <path d={hBrace(x1 + 2, x2 - 2, edge, dir)} fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
            <MText x={(x1 + x2) / 2} y={edge + dir * (BRACE + tall / 2)} s={b.text} size={VAL} />
          </g>
        )
      })}
      {right &&
        (() => {
          const a = ys[right.from ?? 0]
          const b = ys[right.to ?? rows.length - 1] + BH
          return (
            <g>
              <path d={vBrace(barsEnd + 10, a, b)} fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
              <MText x={barsEnd + 34} y={(a + b) / 2} s={right.text} size={VAL} anchor="start" />
            </g>
          )
        })()}
    </svg>
  )
}

// ---------------------------------------------------------------------------
// From the lesson data: { rows: [{ name, parts: [{ v, label, w, tone }] }], total }
// ---------------------------------------------------------------------------

export type LegacyPart = { v: number | string; label?: string; inside?: string; w?: number; tone?: number; gap?: boolean; nobrace?: boolean }
export type LegacyRow = { name?: string; parts: LegacyPart[] }
export type ExtraBrace = { row?: number; from: number; to: number; v: string; side?: 'above' | 'below' }
export type LegacyTotal = { v: number | string; of?: number; row?: number; side?: 'above' | 'below' | 'right' }

const UNIT_WORDS = /\b(kg|g|km|cm|mm|m|ml|ℓ|h|min|s|cans|°)\b|m²|cm²|cm³|%/g
/** A value goes on a brace; a word goes inside the bar. */
export const isValue = (s: string) => s === '?' || (/\d|\?/.test(s) && !/[A-Za-z]/.test(s.replace(UNIT_WORDS, '')))

/** "sold 600" → ["sold", "600"]; "35 left" → ["left", "35"]. */
function split(s: string): [string, string] | null {
  let m = s.match(/^([A-Za-z]+)\s+([−+]?\$?\d[\d .,/]*(?:\s*(?:kg|g|km|cm|m|ml|ℓ|h))?)$/)
  if (m) return [m[1], m[2].trim()]
  m = s.match(/^([−+]?\$?\d[\d .,/]*(?:\s*(?:kg|g|km|cm|m|ml|ℓ|h))?)\s+(left|shoes|change)$/)
  if (m) return [m[2], m[1].trim()]
  return null
}

export function fromLegacy(rows: LegacyRow[], total?: LegacyTotal, unit = '', extra: ExtraBrace[] = []): MSpec {
  const fmt = (v: number | string) => (typeof v !== 'number' ? v : unit === '$' ? `$${v}` : unit ? `${v} ${unit}` : `${v}`)
  const size = (p: LegacyPart) => p.w ?? (typeof p.v === 'number' ? p.v : 1)
  const lens = rows.map((r) => r.parts.reduce((s, p) => s + size(p), 0))
  const near = (a: number, b: number) => Math.abs(a - b) <= Math.max(a, b) * 0.012
  const braces: MBrace[] = []
  const many = rows.length > 1
  const out: MRow[] = rows.map((r, ri) => {
    const side: 'above' | 'below' = !many || ri === 0 ? 'above' : 'below'
    // What each part shows: a word inside, a value on a brace.
    const shown = r.parts.map((p) => {
      const v = fmt(p.v).trim()
      if (p.label) return { inside: p.label, val: v && isValue(v) ? v : '' }
      if (!v) return { inside: '', val: '' }
      if (v === '…') return { inside: '…', val: '' }
      if (isValue(v)) return { inside: '', val: v }
      const sp = split(v)
      return sp ? { inside: sp[0], val: sp[1] } : { inside: v, val: '' }
    })
    const hasBlank = shown.some((s) => !s.inside && !s.val)
    // A "more than" or "less than" piece (tone 3) at the end of a row in a comparison.
    // Colours: each row its own in a comparison; in one bar, a new colour only where the part changes (equal units stay one colour).
    let shade = 0
    const tones = r.parts.map((p, pi) => {
      if (pi > 0) {
        const a = r.parts[pi - 1]
        if (size(a) !== size(p) || shown[pi - 1].val !== shown[pi].val || shown[pi - 1].inside !== shown[pi].inside) shade++
      }
      return p.tone ?? (many ? ri % 2 : shade % 2)
    })
    const parts: MPart[] = r.parts.map((p, pi) => ({ w: size(p), fill: MODEL_TONES[tones[pi] % MODEL_TONES.length], text: shown[pi].inside || undefined }))
    let extOwned = false
    r.parts.forEach((p, pi) => {
      if (!many || pi === 0 || !(p.tone === 3 || p.gap)) return
      const others = lens.filter((_, k) => k !== ri)
      const before = r.parts.slice(0, pi).reduce((s, q) => s + size(q), 0)
      const isGap = p.gap || (!others.some((o) => near(o, before)) && others.some((o) => near(o, lens[ri])))
      if (isGap) parts[pi].fill = null
      else {
        extOwned = true
        parts[pi].fill = parts[pi - 1].fill
        parts[pi].dashed = true
      }
    })
    // The base of a "more than" row repeats the other row's value: no brace there.
    const otherVals = new Set(rows.flatMap((q, k) => (k === ri ? [] : q.parts.map((p) => fmt(p.v)))))
    // Equal units: one brace over the first unit, or over a run of '?' units before blank ones.
    for (let pi = 0; pi < shown.length; pi++) {
      const s = shown[pi]
      if (!s.val || r.parts[pi].nobrace) continue
      let end = pi
      while (end + 1 < shown.length && shown[end + 1].val === s.val && shown[end + 1].inside === s.inside && size(r.parts[end + 1]) === size(r.parts[pi])) end++
      if (end > pi) {
        if (s.val === '?' && hasBlank) braces.push({ row: ri, from: pi, to: end, text: s.val, side })
        else braces.push({ row: ri, from: pi, to: pi, text: s.val, side })
        pi = end
        continue
      }
      if (extOwned && parts[pi].fill !== null && !parts[pi].dashed && otherVals.has(s.val)) continue
      braces.push({ row: ri, from: pi, to: pi, text: s.val, side })
    }
    return { name: r.name, parts }
  })
  for (const e of extra) {
    const row = e.row ?? 0
    braces.push({ row, from: e.from, to: e.to, text: e.v, side: e.side ?? (!many || row === 0 ? 'above' : 'below') })
  }
  let right: MSpec['right']
  if (total) {
    const text = fmt(total.v)
    const ofRow = total.row ?? (total.of !== undefined ? lens.findIndex((l) => near(l, total.of!)) : -1)
    if (!many || total.side === 'below' || total.side === 'above' || ofRow >= 0) {
      const row = ofRow >= 0 ? ofRow : many ? rows.length - 1 : 0
      const side = total.side === 'above' || total.side === 'below' ? total.side : !many ? 'below' : row === 0 ? 'above' : 'below'
      // Clear the braces already on that side of that row (a whole beats its parts there).
      braces.push({ row, from: 0, to: rows[row].parts.length - 1, text, side })
    } else right = { text }
  }
  // Two braces on the same side of a row that overlap: move the parts' braces to the other side.
  const sides = new Map<string, MBrace[]>()
  braces.forEach((b) => {
    const k = `${b.row}${b.side ?? 'above'}`
    sides.set(k, [...(sides.get(k) ?? []), b])
  })
  for (const list of sides.values()) {
    const whole = list.find((b) => b.from === 0 && b.to === out[b.row].parts.length - 1 && list.length > 1)
    if (whole) for (const b of list) if (b !== whole) b.side = (b.side ?? 'above') === 'above' ? 'below' : 'above'
  }
  return { rows: out, braces, right }
}
