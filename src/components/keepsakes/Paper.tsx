import { Fragment, memo, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { Para, Sheet } from '../../lib/keepsakes/model'
import { FONTS, LINEN_WEFT, PAGE_H, PAGE_W, TEXTURE_CSS, isDark, loadFonts, metrics } from '../../lib/keepsakes/stationery'
import '../../keepsakes.css'

/** A steady pseudo-random 0 to 1, so the same letter in the same place always looks the same. */
function rand(a: number, b: number) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return s - Math.floor(s)
}

/**
 * One struck letter. Two things move it: its key, which is always out by the
 * same amount (every "e" sits a little low), and how hard it was hit this time.
 */
function strike(ch: string, i: number, sheet: Sheet): CSSProperties {
  const code = ch.charCodeAt(0)
  const drift = sheet.drift / 100
  const wear = sheet.wear / 100
  const hit = rand(code, i)
  const y = ((rand(code, 1) - 0.5) * 1.5 + (hit - 0.5) * 0.7) * drift * (sheet.size / 14)
  const x = (rand(code, 2) - 0.5) * 0.7 * drift
  return {
    top: `${y.toFixed(2)}px`,
    left: `${x.toFixed(2)}px`,
    opacity: Number((1 - wear * (0.12 + 0.5 * rand(i, code + 7))).toFixed(2)),
  }
}

const InkPara = memo(function InkPara({ para, sheet, filter, struck, breaks }: { para: Para; sheet: Sheet; filter?: string; struck: number; breaks?: number[] }) {
  let i = 0
  let line = 0
  const text = breaks?.length ? para.runs.map((r) => r.t).join('') : ''
  return (
    <p data-in={para.in} data-fl={para.fl} data-al={para.al} data-set={breaks ? '' : undefined} style={{ filter: filter && para.runs.length ? `url(#${filter})` : undefined }}>
      {para.runs.length === 0 && '\u200b'}
      {para.runs.map((r, k) => (
        <span key={k} data-b={r.b} data-u={r.u} data-x={r.x} style={r.c ? { color: isDark(sheet.paper) ? `color-mix(in srgb, ${r.c} 62%, white)` : r.c } : undefined}>
          {[...r.t].map((ch) => {
            const at = i
            i += ch.length
            const turn = breaks && breaks[line] === at
            if (turn) line++
            let out: ReactNode = ch
            if (/\s/.test(ch)) {
              // Spaces at the end of a line hang in the margin, so they don't push centred text aside.
              if (breaks && line < breaks.length && !text.slice(at, breaks[line]).trim()) out = null
            } else
              out = (
                <span key={at} className={at === struck ? 'tw-ch tw-strike' : 'tw-ch'} style={strike(ch, at, sheet)}>
                  {ch}
                </span>
              )
            return turn ? (
              <Fragment key={`l${at}`}>
                <br />
                {out}
              </Fragment>
            ) : (
              out
            )
          })}
        </span>
      ))}
    </p>
  )
})

/** Where the lines turn, paragraph by paragraph. */
export type Breaks = number[][]

/**
 * The typed words, letter by letter in ink. Given `breaks`, lines turn exactly
 * there; letters set one at a time round to slightly different widths from the
 * editor's, so left to wrap by itself the ink would now and then disagree.
 */
export function InkText({ paras, sheet, filter, struck, breaks }: { paras: Para[]; sheet: Sheet; filter?: string; struck?: { p: number; o: number } | null; breaks?: Breaks }) {
  return (
    <>
      {paras.map((p, i) => (
        <InkPara key={i} para={p} sheet={sheet} filter={filter} struck={struck?.p === i ? struck.o : -1} breaks={breaks?.[i]} />
      ))}
    </>
  )
}

/** Ink meeting paper: edges feather into the fibres, and a dry ribbon leaves gaps. */
function InkFilter({ id, sheet }: { id: string; sheet: Sheet }) {
  const wear = sheet.wear / 100
  const bleed = sheet.bleed / 100
  return (
    <svg width="0" height="0" className="tw-defs" aria-hidden>
      <filter id={id} x="-2%" y="-10%" width="104%" height="120%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="3" result="fibre" />
        <feDisplacementMap in="SourceGraphic" in2="fibre" scale={0.6 + bleed * 2.6} xChannelSelector="R" yChannelSelector="G" result="rough" />
        <feGaussianBlur in="rough" stdDeviation={0.05 + bleed * 0.55} result="soft" />
        <feMerge result="ink">
          <feMergeNode in="soft" />
          <feMergeNode in="rough" />
        </feMerge>
        <feTurbulence type="fractalNoise" baseFrequency="0.32 0.42" numOctaves="3" seed="11" result="patch" />
        <feColorMatrix in="patch" type="matrix" values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${-5 * wear} 0 0 0 ${1 + 2.1 * wear}`} result="gaps" />
        <feComposite in="ink" in2="gaps" operator="in" />
      </filter>
      <filter id={`${id}-edge`} x="-2%" y="-1%" width="104%" height="102%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="5" />
        <feDisplacementMap in="SourceGraphic" scale="13" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  )
}

function Rules({ sheet }: { sheet: Sheet }) {
  const { line, top, side } = metrics(sheet)
  if (sheet.rule === 'none') return null
  const ink = isDark(sheet.paper) ? 'rgba(255,255,255,.16)' : 'rgba(50,90,140,.26)'
  // Rules sit just under the baseline of each typed line.
  const rows = `repeating-linear-gradient(transparent 0 ${line - 1}px, ${ink} ${line - 1}px ${line}px)`
  const shift = Math.round(line / 2 - sheet.size * 0.3 - 3)
  const style: CSSProperties =
    sheet.rule === 'grid'
      ? { inset: 0, backgroundImage: `${rows}, repeating-linear-gradient(90deg, transparent 0 ${line - 1}px, ${ink} ${line - 1}px ${line}px)`, backgroundPosition: `0 ${(top - shift) % line}px`, opacity: 0.75 }
      : { inset: `${top - shift}px 0 ${top - line}px`, backgroundImage: rows }
  return (
    <>
      <div className="tw-layer" style={style} />
      {sheet.rule === 'margin' && <div className="tw-layer" style={{ inset: `0 auto 0 ${side - 18}px`, width: 1.5, background: 'rgba(190,50,60,.5)' }} />}
    </>
  )
}

/** The sheet itself: colour, texture, ruling, edges and stains. */
export function PaperSurface({ sheet, edge }: { sheet: Sheet; edge?: string }) {
  const grain = sheet.grain / 100
  const deckled = sheet.deckle && edge
  return (
    <div className="tw-paper" data-deckle={!!deckled} style={{ backgroundColor: sheet.paper, filter: deckled ? `url(#${edge}) drop-shadow(0 10px 16px rgb(0 0 0 / .28))` : undefined }}>
      <Rules sheet={sheet} />
      <div className="tw-layer tw-tex" style={{ backgroundImage: TEXTURE_CSS[sheet.texture], opacity: grain }} />
      {sheet.texture === 'linen' && <div className="tw-layer tw-tex" style={{ backgroundImage: LINEN_WEFT, opacity: grain }} />}
      {sheet.texture === 'aged' && <div className="tw-layer tw-aged" style={{ opacity: 0.35 + grain * 0.65 }} />}
      {sheet.ring && <div className="tw-ring" />}
    </div>
  )
}

export function sheetVars(sheet: Sheet): CSSProperties {
  const { line, top, side } = metrics(sheet)
  return {
    '--tw-line': `${line}px`,
    '--tw-tab': `${sheet.tab}ch`,
    '--tw-auto': sheet.autoIndent ? `${sheet.tab}ch` : '0px',
    fontFamily: FONTS[sheet.font].family,
    fontSize: sheet.size,
    lineHeight: `${line}px`,
    tabSize: 'var(--tw-tab)',
    color: sheet.ink,
    padding: `${top}px ${side}px`,
  } as CSSProperties
}

/** Shrinks a full-size sheet to the room it has. */
export function Fit({ children, max = 1 }: { children: ReactNode; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(max)
  useLayoutEffect(() => {
    const el = ref.current!
    const measure = () => el.clientWidth && setZoom(Math.min(max, el.clientWidth / PAGE_W))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [max])
  return (
    <div ref={ref} className="w-full">
      <div className="mx-auto" style={{ width: PAGE_W, zoom }}>
        {children}
      </div>
    </div>
  )
}

/**
 * One long sheet that grows a page at a time. `children` is the layer typed
 * into, which lies exactly over the ink.
 */
export function PaperRoll({ paras, sheet, struck, children, plain, breaks }: { paras: Para[]; sheet: Sheet; breaks?: Breaks; struck?: { p: number; o: number } | null; children?: ReactNode; plain?: boolean }) {
  const id = useId().replace(/[^a-z0-9]/gi, '')
  const inkRef = useRef<HTMLDivElement>(null)
  const [pages, setPages] = useState(1)
  const { pageText, top } = metrics(sheet)
  loadFonts()

  useLayoutEffect(() => {
    const el = inkRef.current!
    const measure = () => el.clientHeight && setPages(Math.max(1, Math.ceil((el.clientHeight - top * 2 - 1) / pageText)))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [pageText, top])

  return (
    <div className="tw-sheet" style={{ width: PAGE_W, height: top * 2 + pages * pageText }}>
      {!plain && <InkFilter id={id} sheet={sheet} />}
      <PaperSurface sheet={sheet} edge={plain ? undefined : `${id}-edge`} />
      {Array.from({ length: pages - 1 }, (_, i) => (
        <div key={i} className="tw-break" data-dark={isDark(sheet.paper)} style={{ top: top + (i + 1) * pageText }}>
          <span>{i + 2}</span>
        </div>
      ))}
      <div ref={inkRef} className="tw-text tw-ink" data-multiply={!isDark(sheet.paper)} aria-hidden={children ? true : undefined} style={sheetVars(sheet)}>
        <InkText paras={paras} sheet={sheet} filter={plain ? undefined : id} struck={struck} breaks={breaks} />
      </div>
      {children}
    </div>
  )
}

/** The same sheet as separate A4 pages, for the printer. Each is a window onto whole lines, so none is cut in half. */
export function PrintPages({ paras, sheet, paper, breaks }: { paras: Para[]; sheet: Sheet; paper: boolean; breaks: Breaks }) {
  const id = `${useId().replace(/[^a-z0-9]/gi, '')}p`
  const { pageText, top, rows } = metrics(sheet)
  const pages = Math.max(1, Math.ceil(paras.reduce((n, _, i) => n + 1 + (breaks[i]?.length ?? 0), 0) / rows))
  return (
    <div className="tw-print">
      <InkFilter id={id} sheet={sheet} />
      {Array.from({ length: pages }, (_, i) => (
        <div key={i} className="tw-print-page" style={{ width: PAGE_W, height: PAGE_H - 1 }}>
          {paper && <PaperSurface sheet={{ ...sheet, deckle: false }} />}
          <div style={{ position: 'absolute', top, left: 0, right: 0, height: pageText, overflow: 'hidden' }}>
            <div className="tw-text tw-ink" data-multiply={paper && !isDark(sheet.paper)} style={{ ...sheetVars(sheet), width: PAGE_W, top: -top - i * pageText }}>
              <InkText paras={paras} sheet={sheet} filter={id} breaks={breaks} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
