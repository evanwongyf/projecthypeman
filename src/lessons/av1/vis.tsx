import type { ReactNode } from 'react'
import { MODEL_TONES, ModelSvg, type MBrace, type MPart, type MSpec } from '../bar-model'
import { EqLine, eqPads, md } from '../teach'

/**
 * Small pictures for the Additional V1 teaching slides, so a slide can say
 * "3 units = 480" and show it. Kept to plain shapes and text that read from
 * the back of a classroom.
 */

/** A bar model in one line: rows of [name, parts], parts as [width, text?, colour index?, dashed?]. */
export function bar(rows: [string, (number | [number, string?, number?, boolean?])[]][], braces: MBrace[] = [], right?: MSpec['right']) {
  const spec: MSpec = {
    rows: rows.map(([name, parts]) => ({
      name,
      parts: parts.map((p): MPart => {
        const [w, text, tone, dashed] = Array.isArray(p) ? p : [p]
        return { w, text, fill: dashed ? null : MODEL_TONES[tone ?? 0], dashed }
      }),
    })),
    braces,
    right,
  }
  return <ModelSvg spec={spec} />
}

/** Equal units in one bar: n units of the same colour. */
export const units = (n: number, text = '', tone = 0): [number, string?, number?][] => Array.from({ length: n }, (_, i) => [1, i === Math.floor((n - 1) / 2) ? text : '', tone])

/** Lines of maths stacked like an exercise book, the newest highlighted. */
export function Lines({ lines, hi }: { lines: string[]; hi?: number }) {
  return (
    <div className="avv-lines">
      {lines.map((l, i) => (
        <div key={i} className={i === hi ? 'is-hi' : ''}>
          <EqLine pad={eqPads(lines)[i]}>{md(l)}</EqLine>
        </div>
      ))}
    </div>
  )
}

/** A big word or number with a small caption under it. */
export const Tag = ({ big, small, tone = '#ffd23f' }: { big: ReactNode; small?: ReactNode; tone?: string }) => (
  <div className="avv-tag" style={{ ['--tone' as string]: tone }}>
    <b>{typeof big === 'string' ? md(big) : big}</b>
    {small && <span>{typeof small === 'string' ? md(small) : small}</span>}
  </div>
)

/** Pictures or tags side by side. */
export const Side = ({ children, gap = 1.2 }: { children: ReactNode; gap?: number }) => <div className="avv-side" style={{ gap: `${gap}em` }}>{children}</div>

/** Pictures stacked in a column. */
export const Col = ({ children, gap = 0.8 }: { children: ReactNode; gap?: number }) => <div className="avv-col" style={{ gap: `${gap}em` }}>{children}</div>

/** A table of rows, the first row as the head. */
export function Table({ rows, hi }: { rows: ReactNode[][]; hi?: number[] }) {
  return (
    <table className="avv-table">
      <thead>
        <tr>
          {rows[0].map((c, i) => (
            <th key={i}>{typeof c === 'string' ? md(c) : c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.slice(1).map((r, i) => (
          <tr key={i} className={hi?.includes(i) ? 'is-hi' : ''}>
            {r.map((c, j) => (
              <td key={j}>{typeof c === 'string' ? md(c) : c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Digits grouped in threes, each group with its name under it. */
export function Groups({ n, names = ['million', 'thousand', ''], hi }: { n: string; names?: string[]; hi?: number }) {
  const gs = n.split(' ')
  const nm = names.slice(names.length - gs.length)
  return (
    <div className="avv-groups">
      {gs.map((g, i) => (
        <div key={i} className={i === hi ? 'is-hi' : ''}>
          <b>{g}</b>
          <span>{nm[i] || 'ones'}</span>
        </div>
      ))}
    </div>
  )
}
