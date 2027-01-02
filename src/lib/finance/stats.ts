import { addDays, addMonthsTo, categoryLabel, chargeDays, cycleOf, daysBetween, nextCharge, priceOn, type CategoryId, type Company, type Expense, type FinanceBook, type Income, type SourceId, type Subscription } from './model'

/** One amount on one day: an expense, one charge of a subscription, or money coming in. */
export type Charge = {
  key: string
  date: string
  amount: number
  companyId: string | null
  category: CategoryId | SourceId
  text: string
  expense?: Expense
  subscription?: Subscription
  income?: Income
}

// ---- words and figures ----

const full = new Intl.NumberFormat('en-SG', { style: 'currency', currency: 'SGD' })
const whole = new Intl.NumberFormat('en-SG', { style: 'currency', currency: 'SGD', maximumFractionDigits: 0 })
const short = new Intl.NumberFormat('en-SG', { style: 'currency', currency: 'SGD', notation: 'compact', maximumFractionDigits: 1 })
export const money = (cents: number) => full.format(cents / 100)
/** Without the cents, for totals where they are noise. */
export const roughly = (cents: number) => (Math.abs(cents) < 10_000 ? full : whole).format(cents / 100)
export const axisMoney = (cents: number) => (Math.abs(cents) >= 1_000_000 ? short : whole).format(cents / 100)

/** "12.5", "1,200" or "$8" as cents; null if it is not an amount. */
export function parseMoney(text: string): number | null {
  const t = text.replace(/[$,\s]/g, '')
  if (!/^(\d+\.?\d{0,2}|\.\d{1,2})$/.test(t)) return null
  const cents = Math.round(Number(t) * 100)
  return cents > 0 ? cents : null
}
export const moneyInput = (cents: number) => (cents / 100).toFixed(2)

const at = (day: string) => new Date(`${day}T00:00:00Z`)
const words = (o: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat('en-SG', { ...o, timeZone: 'UTC' })
  return (day: string) => f.format(at(day))
}
export const shortDay = words({ day: 'numeric', month: 'short' })
export const longDay = words({ weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
const monthYear = words({ month: 'long', year: 'numeric' })
const monthOnly = words({ month: 'short' })
export const monthName = (month: string) => monthYear(`${month}-01`)
export const monthShort = (month: string) => monthOnly(`${month}-01`)

export function dayFrom(ms: number): string {
  const d = new Date(ms)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export const monthOf = (day: string) => day.slice(0, 7)
export const addMonths = (month: string, n: number) => monthOf(addMonthsTo(`${month}-01`, n))
export const lastDay = (month: string) => addDays(`${addMonths(month, 1)}-01`, -1)
export const daysIn = (month: string) => Number(lastDay(month).slice(8))

/** "today", "tomorrow", "in 5 days", or the date once it is further off. */
export function soon(day: string, today: string): string {
  const n = daysBetween(today, day)
  return n === 0 ? 'today' : n === 1 ? 'tomorrow' : n > 0 && n <= 14 ? `in ${n} days` : `on ${shortDay(day)}`
}

// ---- the ledger ----

export const companyMap = (book: FinanceBook) => new Map<string, Company>(book.companies.map((c) => [c.id, c]))

const addedAt = (c: Charge) => c.expense?.createdAt ?? c.income?.createdAt ?? ''
const newestFirst = (a: Charge, b: Charge) => b.date.localeCompare(a.date) || addedAt(b).localeCompare(addedAt(a))

/** Everything spent up to and including `until`, newest first, with each subscription written out charge by charge. */
export function ledger(book: FinanceBook, until: string): Charge[] {
  const names = companyMap(book)
  const nameOf = (id: string | null) => (id ? names.get(id)?.name : undefined)
  const out: Charge[] = book.expenses
    .filter((e) => e.date <= until)
    .map((e) => ({ key: e.id, date: e.date, amount: e.amount, companyId: e.companyId, category: e.category, text: nameOf(e.companyId) ?? e.note, expense: e }))
  for (const s of book.subscriptions)
    for (const date of chargeDays(s, until))
      out.push({ key: `${s.id}:${date}`, date, amount: priceOn(s, date), companyId: s.companyId, category: s.category, text: nameOf(s.companyId) ?? s.name, subscription: s })
  return out.sort(newestFirst)
}

/** Everything that came in up to and including `until`, newest first. */
export function incomeLedger(book: FinanceBook, until: string): Charge[] {
  const names = companyMap(book)
  return book.income
    .flatMap((i) =>
      chargeDays(i, until).map((date) => ({ key: `${i.id}:${date}`, date, amount: priceOn(i, date), companyId: i.companyId, category: i.source, text: (i.companyId && names.get(i.companyId)?.name) || i.note || categoryLabel(i.source), income: i }))
    )
    .sort(newestFirst)
}

/** Income still to come after `today` and up to `until`, soonest first. */
export const incomeAhead = (book: FinanceBook, today: string, until: string) =>
  incomeLedger(book, until)
    .filter((c) => c.date > today)
    .reverse()

export const sum = (list: Charge[]) => list.reduce((n, c) => n + c.amount, 0)

export type MonthTotal = { month: string; subs: number; other: number; total: number }

/** Twelve months ending with `end`. */
export function monthTotals(all: Charge[], end: string, n = 12): MonthTotal[] {
  const rows = Array.from({ length: n }, (_, i) => ({ month: addMonths(end, i - n + 1), subs: 0, other: 0, total: 0 }))
  const by = new Map(rows.map((r) => [r.month, r]))
  for (const c of all) {
    const r = by.get(monthOf(c.date))
    if (!r) continue
    r[c.subscription ? 'subs' : 'other'] += c.amount
    r.total += c.amount
  }
  return rows
}

/** `profit` is null before any income was recorded: spending alone is not a loss. */
export type ProfitMonth = { month: string; in: number; out: number; profit: number | null }

export function profitMonths(spent: MonthTotal[], income: Charge[], since: string | null): ProfitMonth[] {
  const came = new Map(rank(income, (c) => monthOf(c.date)).map((s) => [s.id, s.total]))
  return spent.map(({ month, total }) => {
    const got = came.get(month) ?? 0
    return { month, in: got, out: total, profit: since && month >= since ? got - total : null }
  })
}

/** The month income was first recorded for, even if it is yet to arrive. */
export const incomeSince = (book: FinanceBook): string | null => book.income.map((i) => monthOf(i.startsOn)).sort()[0] ?? null

/** What each day of a month came to; index 0 is the 1st. */
export function dayTotals(all: Charge[], month: string): number[] {
  const out = Array<number>(daysIn(month)).fill(0)
  for (const c of all) if (monthOf(c.date) === month) out[Number(c.date.slice(8)) - 1] += c.amount
  return out
}

export const running = (days: number[]) => {
  let n = 0
  return days.map((d) => (n += d))
}

export type Slice = { id: string; total: number; count: number }
/** Totals grouped by any key, largest first. */
export function rank(list: Charge[], by: (c: Charge) => string): Slice[] {
  const m = new Map<string, Slice>()
  for (const c of list) {
    const id = by(c)
    const s = m.get(id) ?? { id, total: 0, count: 0 }
    s.total += c.amount
    s.count++
    m.set(id, s)
  }
  return [...m.values()].sort((a, b) => b.total - a.total)
}

// ---- subscriptions ----

export type SubscriptionView = { sub: Subscription; next: string | null; price: number; perYear: number; spent: number }

/** A subscription as it stands today; `price` is what the next charge will be. */
export function viewSubscription(s: Subscription, today: string): SubscriptionView {
  const next = nextCharge(s, today)
  const price = priceOn(s, next ?? s.endsOn ?? today)
  return { sub: s, next, price, perYear: next ? price * cycleOf(s.cycle).perYear : 0, spent: chargeDays(s, today).reduce((n, d) => n + priceOn(s, d), 0) }
}

/** Charges still to come, soonest first, after `today` and up to `until`. */
export function upcoming(book: FinanceBook, today: string, until: string): Charge[] {
  return ledger({ ...book, expenses: [] }, until)
    .filter((c) => c.date > today)
    .reverse()
}
