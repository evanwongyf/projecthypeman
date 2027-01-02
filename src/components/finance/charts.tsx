import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { axisMoney, money, monthName, monthShort, running, shortDay, type MonthTotal, type ProfitMonth } from '../../lib/finance/stats'

/** A chart in its panel, with its figures as a table for anyone who would rather read them. */
export function ChartCard({ title, note, legend, table, children }: { title: string; note?: ReactNode; legend?: { label: string; mark: 'subs' | 'other' | 'before' | 'budget' | 'in' | 'loss' }[]; table?: { head: string[]; rows: string[][] }; children: ReactNode }) {
  const [asTable, setAsTable] = useState(false)
  return (
    <section className="panel fin-card">
      <header className="fin-card-head">
        <div className="min-w-0">
          <h2>{title}</h2>
          {note && <p>{note}</p>}
        </div>
        {table && (
          <button type="button" className="fin-link" aria-pressed={asTable} onClick={() => setAsTable((v) => !v)}>
            {asTable ? 'Show chart' : 'Show table'}
          </button>
        )}
      </header>
      {asTable && table ? (
        <div className="fin-table">
          <table>
            <thead>
              <tr>
                {table.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          {legend && (
            <ul className="fin-legend">
              {legend.map((l) => (
                <li key={l.label} data-mark={l.mark}>
                  {l.label}
                </li>
              ))}
            </ul>
          )}
          {children}
        </>
      )}
    </section>
  )
}

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current!
    const ro = new ResizeObserver(() => setWidth(el.clientWidth))
    ro.observe(el)
    setWidth(el.clientWidth)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/** Clean steps from zero to just past the largest value, and below zero as far as `min`. */
function scale(max: number, min = 0): { top: number; foot: number; ticks: number[] } {
  const raw = Math.max(max - min, 1000) / 4
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw)!
  const under = Math.ceil(-min / step)
  const n = Math.max(under ? 0 : 1, Math.ceil(max / step))
  return { top: n * step, foot: under ? -under * step : 0, ticks: Array.from({ length: n + under + 1 }, (_, i) => (i - under) * step) }
}

const H = 232
const PAD = { top: 20, bottom: 26, left: 52, right: 8 }
const plotH = H - PAD.top - PAD.bottom

/** A reading beside the pointer. It keeps to whichever side has room. */
function Tip({ x, width, title, rows }: { x: number; width: number; title: string; rows: { label: string; value: string; mark?: string }[] }) {
  const left = x > width / 2
  return (
    <div className="fin-tip" style={left ? { right: width - x + 12 } : { left: x + 12 }}>
      <p>{title}</p>
      {rows.map((r) => (
        <p key={r.label} className="fin-tip-row" data-mark={r.mark}>
          <b>{r.value}</b>
          <span>{r.label}</span>
        </p>
      ))}
    </div>
  )
}

function Grid({ ticks, y, width }: { ticks: number[]; y: (v: number) => number; width: number }) {
  return (
    <g aria-hidden="true">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} className={t ? 'fin-grid' : 'fin-base'} />
          <text x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end">
            {axisMoney(t)}
          </text>
        </g>
      ))}
    </g>
  )
}

/** Named in the legend, so its label never lands on a column or a line. */
function BudgetLine({ y, width }: { y: number; width: number }) {
  return (
    <line x1={PAD.left} x2={width - PAD.right} y1={y} y2={y} className="fin-budget" aria-hidden="true" />
  )
}

const column = (x: number, y: number, w: number, h: number, round: boolean) => {
  const r = round ? Math.min(4, h, w / 2) : 0
  return `M${x} ${y + h}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}Z`
}

/** Twelve months, subscriptions at the foot of each column. Picking one shows that month on the page. */
export function MonthsChart({ data, month, budget, onPick }: { data: MonthTotal[]; month: string; budget: number | null; onPick: (month: string) => void }) {
  const [ref, width] = useWidth()
  const [hover, setHover] = useState<number | null>(null)
  const { top, ticks } = scale(Math.max(...data.map((d) => d.total), budget ?? 0))
  const y = (v: number) => PAD.top + plotH * (1 - v / top)
  const band = (width - PAD.left - PAD.right) / data.length
  const w = Math.min(24, band * 0.62)
  const cx = (i: number) => PAD.left + band * (i + 0.5)
  const h = hover === null ? null : data[hover]
  return (
    <div ref={ref} className="fin-plot" style={{ height: H }} onPointerLeave={() => setHover(null)}>
      {width > 0 && (
        <svg width={width} height={H} role="group" aria-label="Spending in each of twelve months">
          <Grid ticks={ticks} y={y} width={width} />
          {data.map((d, i) => {
            const subsH = (d.subs / top) * plotH
            const gap = d.subs && d.other ? 2 : 0
            const otherH = Math.max(0, (d.other / top) * plotH - gap)
            const base = PAD.top + plotH
            return (
              <g
                key={d.month}
                role="button"
                tabIndex={0}
                aria-pressed={d.month === month}
                aria-label={`${monthName(d.month)}: ${money(d.total)}, of which ${money(d.subs)} subscriptions`}
                className="fin-col"
                data-on={d.month === month}
                data-hover={hover === i}
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={() => onPick(d.month)}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter' && e.key !== ' ') return
                  e.preventDefault()
                  onPick(d.month)
                }}
              >
                <rect x={PAD.left + band * i} y={PAD.top - 8} width={band} height={H - PAD.top + 8} className="fin-hit" />
                {d.subs > 0 && <path d={column(cx(i) - w / 2, base - subsH, w, subsH, !d.other)} className="fin-subs" />}
                {otherH > 0 && <path d={column(cx(i) - w / 2, base - subsH - gap - otherH, w, otherH, true)} className="fin-other" />}
                <text x={cx(i)} y={H - 8} textAnchor="middle">
                  {band < 30 ? monthShort(d.month)[0] : monthShort(d.month)}
                </text>
              </g>
            )
          })}
          {budget && <BudgetLine y={y(budget)} width={width} />}
        </svg>
      )}
      {h && (
        <Tip
          x={cx(hover!)}
          width={width}
          title={monthName(h.month)}
          rows={[
            { label: 'in total', value: money(h.total) },
            { label: 'one-off spending', value: money(h.other), mark: 'other' },
            { label: 'subscriptions', value: money(h.subs), mark: 'subs' },
          ]}
        />
      )}
    </div>
  )
}

/** Profit in each of twelve months: above the line when more came in than went out, below it when less did. */
export function ProfitChart({ data, month, onPick }: { data: ProfitMonth[]; month: string; onPick: (month: string) => void }) {
  const [ref, width] = useWidth()
  const [hover, setHover] = useState<number | null>(null)
  const values = data.map((d) => d.profit ?? 0)
  const { top, foot, ticks } = scale(Math.max(...values, 0), Math.min(...values, 0))
  const y = (v: number) => PAD.top + (plotH * (top - v)) / (top - foot)
  const zero = y(0)
  const band = (width - PAD.left - PAD.right) / data.length
  const w = Math.min(24, band * 0.62)
  const cx = (i: number) => PAD.left + band * (i + 0.5)
  const h = hover === null ? null : data[hover]
  const said = (d: ProfitMonth) => (d.profit === null ? 'no income recorded' : `${d.profit < 0 ? 'loss' : 'profit'} ${money(Math.abs(d.profit))}`)
  return (
    <div ref={ref} className="fin-plot" style={{ height: H }} onPointerLeave={() => setHover(null)}>
      {width > 0 && (
        <svg width={width} height={H} role="group" aria-label="Profit in each of twelve months">
          <Grid ticks={ticks} y={y} width={width} />
          {data.map((d, i) => (
            <g
              key={d.month}
              role="button"
              tabIndex={0}
              aria-pressed={d.month === month}
              aria-label={`${monthName(d.month)}: ${said(d)}`}
              className="fin-col"
              data-on={d.month === month}
              data-hover={hover === i}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onClick={() => onPick(d.month)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return
                e.preventDefault()
                onPick(d.month)
              }}
            >
              <rect x={PAD.left + band * i} y={PAD.top - 8} width={band} height={H - PAD.top + 8} className="fin-hit" />
              {!!d.profit && (
                // A loss is the same column turned over at the zero line.
                <path d={column(cx(i) - w / 2, zero - Math.abs(y(d.profit) - zero), w, Math.abs(y(d.profit) - zero), true)} transform={d.profit < 0 ? `matrix(1 0 0 -1 0 ${zero * 2})` : undefined} className={d.profit < 0 ? 'fin-loss' : 'fin-in'} />
              )}
              <text x={cx(i)} y={H - 8} textAnchor="middle">
                {band < 30 ? monthShort(d.month)[0] : monthShort(d.month)}
              </text>
            </g>
          ))}
        </svg>
      )}
      {h && (
        <Tip
          x={cx(hover!)}
          width={width}
          title={monthName(h.month)}
          rows={[
            ...(h.profit === null ? [{ label: 'no income recorded', value: '–' }] : [{ label: h.profit < 0 ? 'loss' : 'profit', value: money(Math.abs(h.profit)), mark: h.profit < 0 ? 'loss' : 'in' }, { label: 'came in', value: money(h.in) }]),
            { label: 'went out', value: money(h.out) },
          ]}
        />
      )}
    </div>
  )
}

/** How a month's spending built up day by day, against the month before. `upTo` is the last day that has happened. */
export function PaceChart({ days, upTo, before, month, beforeMonth, budget }: { days: number[]; upTo: number; before: number[]; month: string; beforeMonth: string; budget: number | null }) {
  const [ref, width] = useWidth()
  const [at, setAt] = useState<number | null>(null)
  const clip = useId()
  const now = running(days).slice(0, upTo)
  const then = running(before)
  const n = Math.max(days.length, before.length)
  const { top, ticks } = scale(Math.max(now[now.length - 1] ?? 0, then[then.length - 1] ?? 0, budget ?? 0))
  const x = (i: number) => PAD.left + 6 + ((width - PAD.left - PAD.right - 12) * i) / (n - 1)
  const y = (v: number) => PAD.top + plotH * (1 - v / top)
  const line = (v: number[]) => v.map((d, i) => `${i ? 'L' : 'M'}${x(i)} ${y(d)}`).join('')
  const end = now.length - 1
  const hasBefore = then[then.length - 1] > 0
  const rows = (i: number) => [
    ...(i < now.length ? [{ label: monthName(month), value: money(now[i]), mark: 'other' }] : []),
    ...(hasBefore ? [{ label: monthName(beforeMonth), value: money(then[Math.min(i, then.length - 1)]), mark: 'before' }] : []),
    ...(budget ? [{ label: 'budget', value: money(budget) }] : []),
  ]
  return (
    <div
      ref={ref}
      className="fin-plot"
      style={{ height: H }}
      tabIndex={0}
      role="group"
      aria-label={`${monthName(month)} reached ${money(now[end] ?? 0)} by day ${upTo}. Use the arrow keys to read each day.`}
      onPointerMove={(e) => {
        const px = e.clientX - e.currentTarget.getBoundingClientRect().left
        setAt(Math.min(n - 1, Math.max(0, Math.round(((px - x(0)) / (x(n - 1) - x(0))) * (n - 1)))))
      }}
      onPointerLeave={() => setAt(null)}
      onFocus={(e) => e.target.matches(':focus-visible') && setAt(Math.max(0, end))}
      onBlur={() => setAt(null)}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
        e.preventDefault()
        setAt((v) => Math.min(n - 1, Math.max(0, (v ?? end) + (e.key === 'ArrowRight' ? 1 : -1))))
      }}
    >
      {width > 0 && (
        <svg width={width} height={H} aria-hidden="true">
          <clipPath id={clip}>
            <rect x={0} y={0} width={width} height={PAD.top + plotH} />
          </clipPath>
          <Grid ticks={ticks} y={y} width={width} />
          {[0, 9, 19, n - 1].map((i) => (
            <text key={i} x={x(i)} y={H - 8} textAnchor="middle">
              {i + 1}
            </text>
          ))}
          {budget && <BudgetLine y={y(budget)} width={width} />}
          {at !== null && <line x1={x(at)} x2={x(at)} y1={PAD.top} y2={PAD.top + plotH} className="fin-cross" />}
          {hasBefore && <path d={line(then)} className="fin-line" data-mark="before" />}
          {now.length > 1 && <path d={`${line(now)}L${x(end)} ${y(0)}L${x(0)} ${y(0)}Z`} className="fin-area" clipPath={`url(#${clip})`} />}
          {now.length > 1 && <path d={line(now)} className="fin-line" data-mark="other" />}
          {hasBefore && at !== null && <circle cx={x(at)} cy={y(then[Math.min(at, then.length - 1)])} r={4} className="fin-dot" data-mark="before" />}
          {now.length > 0 && (at === null || at < now.length) && <circle cx={x(at ?? end)} cy={y(now[at ?? end])} r={4.5} className="fin-dot" data-mark="other" />}
        </svg>
      )}
      {at !== null && rows(at).length > 0 && <Tip x={x(at)} width={width} title={`By day ${at + 1}`} rows={rows(at)} />}
    </div>
  )
}

/** Amounts in order, all in one colour: the length says how much, the name says what. */
export function RankedBars({ rows, empty }: { rows: { id: string; label: string; total: number; detail: string; media?: ReactNode; onPick?: () => void }[]; empty: string }) {
  const max = Math.max(...rows.map((r) => r.total), 1)
  if (!rows.length) return <p className="fin-none">{empty}</p>
  return (
    <ul className="fin-ranked">
      {rows.map((r) => {
        const body = (
          <>
            {r.media}
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-3">
                <span className="truncate">{r.label}</span>
                <b>{money(r.total)}</b>
              </span>
              <span className="fin-bar">
                <i style={{ width: `${(r.total / max) * 100}%` }} />
              </span>
            </span>
          </>
        )
        return (
          <li key={r.id}>
            {r.onPick ? (
              <button type="button" onClick={r.onPick} title={r.detail}>
                {body}
              </button>
            ) : (
              <div title={r.detail}>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/** The month as a calendar, deeper where more was spent. Days to come are left open. */
export function MonthCalendar({ month, days, today, onPick }: { month: string; days: number[]; today: string; onPick: (day: string) => void }) {
  const max = Math.max(...days, 1)
  const lead = (new Date(`${month}-01T00:00:00Z`).getUTCDay() + 6) % 7
  return (
    <div className="fin-cal">
      {WEEK.map((d) => (
        <span key={d} className="fin-cal-head" aria-hidden="true">
          {d}
        </span>
      ))}
      {days.map((v, i) => {
        const day = `${month}-${String(i + 1).padStart(2, '0')}`
        return (
          <button
            key={day}
            type="button"
            style={i ? undefined : { gridColumnStart: lead + 1 }}
            // Square root, so one large bill does not wash out every ordinary day.
            data-level={v ? Math.max(1, Math.ceil(Math.sqrt(v / max) * 5)) : 0}
            data-today={day === today}
            disabled={!v}
            aria-label={`${shortDay(day)}: ${money(v)}`}
            title={v ? money(v) : undefined}
            onClick={() => onPick(day)}
          >
            <span>{i + 1}</span>
            {v > 0 && <b>{axisMoney(v)}</b>}
          </button>
        )
      })}
    </div>
  )
}
