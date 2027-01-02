/**
 * The finance book: companies, one-off expenses, subscriptions and income. Shared by
 * the app and the server, so what is checked on the way in is what is drawn.
 *
 * Money is kept in whole cents and days as YYYY-MM-DD, so no rounding and no
 * time zone can ever move a charge or change a total.
 */

export const CATEGORIES = [
  { id: 'food', label: 'Eating out' },
  { id: 'groceries', label: 'Groceries' },
  { id: 'transport', label: 'Transport' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'bills', label: 'Bills & utilities' },
  { id: 'home', label: 'Home' },
  { id: 'health', label: 'Health & fitness' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'software', label: 'Software & apps' },
  { id: 'travel', label: 'Travel' },
  { id: 'education', label: 'Learning' },
  { id: 'family', label: 'Family & gifts' },
  { id: 'other', label: 'Other' },
] as const
export type CategoryId = (typeof CATEGORIES)[number]['id']

/** Where income comes from. No id is shared with a category, so one lookup names both. */
export const SOURCES = [
  { id: 'salary', label: 'Salary' },
  { id: 'business', label: 'Business & sales' },
  { id: 'freelance', label: 'Freelance & tuition' },
  { id: 'interest', label: 'Interest & dividends' },
  { id: 'sold', label: 'Things sold' },
  { id: 'refund', label: 'Refunds & cashback' },
  { id: 'received', label: 'Gifts received' },
  { id: 'income', label: 'Other income' },
] as const
export type SourceId = (typeof SOURCES)[number]['id']
export const categoryLabel = (id: CategoryId | SourceId): string => [...CATEGORIES, ...SOURCES].find((c) => c.id === id)?.label ?? 'Other'
export const isCategoryId = (v: unknown): v is CategoryId => CATEGORIES.some((c) => c.id === v)
export const isSourceId = (v: unknown): v is SourceId => SOURCES.some((s) => s.id === v)

/**
 * What a company is in the archive for. The archive is kept in these three
 * parts, so a shop's logo never sits among the places money comes from.
 */
export const COMPANY_KINDS = [
  { id: 'expense', label: 'Expense', plural: 'Expenses', blurb: 'Somewhere money is spent' },
  { id: 'subscription', label: 'Subscription', plural: 'Subscriptions', blurb: 'Something that charges again and again' },
  { id: 'income', label: 'Income', plural: 'Income', blurb: 'Somewhere money comes from' },
] as const
export type CompanyKind = (typeof COMPANY_KINDS)[number]['id']
export const isCompanyKind = (v: unknown): v is CompanyKind => COMPANY_KINDS.some((k) => k.id === v)
export const companyKindOf = (c: Pick<Company, 'kind'>): CompanyKind => (isCompanyKind(c.kind) ? c.kind : 'expense')

/** What money going to or coming from a company of this kind can be called. */
export const categoriesFor = (kind: CompanyKind) => (kind === 'income' ? SOURCES : CATEGORIES)
/** The category a company of this kind starts with. */
export const DEFAULT_CATEGORY: Record<CompanyKind, CategoryId | SourceId> = { expense: 'food', subscription: 'entertainment', income: 'salary' }
/** The one it falls back to when the kind changes and the chosen one no longer fits. */
const SPARE_CATEGORY: Record<CompanyKind, CategoryId | SourceId> = { expense: 'other', subscription: 'other', income: 'income' }
export const categoryFor = (kind: CompanyKind, category: unknown): CategoryId | SourceId =>
  categoriesFor(kind).some((c) => c.id === category) ? (category as CategoryId | SourceId) : SPARE_CATEGORY[kind]

/** `months` or `days` between charges, and how many fall in an average year. */
export const CYCLES = [
  { id: 'weekly', label: 'Every week', short: 'week', days: 7, months: 0, perYear: 365.25 / 7 },
  { id: 'fortnightly', label: 'Every 2 weeks', short: '2 weeks', days: 14, months: 0, perYear: 365.25 / 14 },
  { id: 'monthly', label: 'Every month', short: 'month', days: 0, months: 1, perYear: 12 },
  { id: 'quarterly', label: 'Every 3 months', short: '3 months', days: 0, months: 3, perYear: 4 },
  { id: 'halfyearly', label: 'Every 6 months', short: '6 months', days: 0, months: 6, perYear: 2 },
  { id: 'yearly', label: 'Every year', short: 'year', days: 0, months: 12, perYear: 1 },
] as const
export type CycleId = (typeof CYCLES)[number]['id']
export const cycleOf = (id: CycleId) => CYCLES.find((c) => c.id === id) ?? CYCLES[2]

export type Company = {
  id: string
  name: string
  /** Which part of the archive it belongs to. Books saved before this read as an expense. */
  kind: CompanyKind
  /** Its usual category, or — for an income company — where the money comes from. */
  category: CategoryId | SourceId
  /** When the logo was uploaded; versions its URL. Absent when there is none. */
  logoAt?: string
  createdAt: string
}

export type Expense = {
  id: string
  date: string
  amount: number
  companyId: string | null
  category: CategoryId
  note: string
  createdAt: string
}

export type Subscription = {
  id: string
  /** The plan, e.g. "Family plan". The company's name is used when empty. */
  name: string
  companyId: string | null
  category: CategoryId
  cycle: CycleId
  startsOn: string
  /** The last day it can charge; null while it is running. */
  endsOn: string | null
  /** Oldest first. A price rise adds an entry, so past charges keep what they really cost. */
  prices: { from: string; amount: number }[]
  createdAt: string
}

/** Money coming in: once when `cycle` is null, otherwise again and again like a subscription. */
export type Income = {
  id: string
  source: SourceId
  companyId: string | null
  note: string
  cycle: CycleId | null
  /** The day it arrived, or the first of many. */
  startsOn: string
  endsOn: string | null
  /** Oldest first, so a pay rise leaves earlier pay as it was. */
  prices: { from: string; amount: number }[]
  createdAt: string
}

export type FinanceSettings = { budget: number | null }
export type FinanceBook = { companies: Company[]; expenses: Expense[]; subscriptions: Subscription[]; income: Income[]; settings: FinanceSettings }
export const emptyBook = (): FinanceBook => ({ companies: [], expenses: [], subscriptions: [], income: [], settings: { budget: null } })

// ---- days ----

const pad = (n: number) => String(n).padStart(2, '0')
const iso = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`
const split = (day: string) => day.split('-').map(Number) as [number, number, number]

/** How many days a month has; m is 1 to 12. */
const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate()

export function isDay(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false
  const [y, m, d] = split(v)
  return y >= 2000 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m)
}

export function addDays(day: string, n: number): string {
  const [y, m, d] = split(day)
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10)
}

/** The same day n months on. The 31st becomes the last day of a shorter month. */
export function addMonthsTo(day: string, n: number): string {
  const [y, m, d] = split(day)
  const at = y * 12 + (m - 1) + n
  const yy = Math.floor(at / 12)
  const mm = (at % 12) + 1
  return iso(yy, mm, Math.min(d, daysInMonth(yy, mm)))
}

export const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000)

// ---- what repeats ----

type Schedule = Pick<Income, 'cycle' | 'startsOn' | 'endsOn'>

/** Every day it falls due, up to and including `until`. Counted from the first charge, so the 31st comes back after February. */
export function chargeDays(s: Schedule, until: string): string[] {
  if (!s.cycle) return s.startsOn <= until ? [s.startsOn] : []
  const c = cycleOf(s.cycle)
  const last = s.endsOn && s.endsOn < until ? s.endsOn : until
  const out: string[] = []
  for (let i = 0; ; i++) {
    const day = c.months ? addMonthsTo(s.startsOn, i * c.months) : addDays(s.startsOn, i * c.days)
    if (day > last) return out
    out.push(day)
  }
}

export function priceOn(s: Pick<Subscription, 'prices'>, day: string): number {
  let amount = s.prices[0]?.amount ?? 0
  for (const p of s.prices) if (p.from <= day) amount = p.amount
  return amount
}

/** The first charge after `today`, or null once it has stopped. */
export function nextCharge(s: Schedule, today: string): string | null {
  // Two years covers the longest cycle, or the first charge where that is still to come.
  const ahead = s.startsOn > today ? s.startsOn : addMonthsTo(today, 24)
  return chargeDays(s, ahead).find((d) => d > today) ?? null
}

// ---- what comes in over the wire ----

export const MAX_CENTS = 100_000_000
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '')
const isCents = (v: unknown): v is number => Number.isInteger(v) && (v as number) > 0 && (v as number) <= MAX_CENTS
type Body = Record<string, unknown>
type Checked<T> = { value: T } | { error: string }

const AMOUNT = 'Enter an amount from 0.01 to 1,000,000.'

export const cleanCompanyName = (v: unknown) => str(v, 60)

export function cleanCompany(b: Body): Checked<Pick<Company, 'name' | 'kind' | 'category'>> {
  const name = cleanCompanyName(b.name)
  if (!name) return { error: 'Give the company a name.' }
  const kind = isCompanyKind(b.kind) ? b.kind : 'expense'
  return { value: { name, kind, category: categoryFor(kind, b.category) } }
}

/**
 * Fills in what a book saved before a company had a kind has not got: the part
 * of the archive each company belongs to, worked out from what it is used for.
 */
export function settleBook(book: FinanceBook): FinanceBook {
  for (const c of book.companies) {
    if (isCompanyKind(c.kind)) continue
    const spent = book.expenses.some((e) => e.companyId === c.id)
    const charges = book.subscriptions.some((s) => s.companyId === c.id)
    const earned = book.income.some((i) => i.companyId === c.id)
    c.kind = spent ? 'expense' : charges ? 'subscription' : earned ? 'income' : 'expense'
    c.category = categoryFor(c.kind, c.category)
  }
  return book
}

export function cleanExpense(b: Body): Checked<Pick<Expense, 'date' | 'amount' | 'category' | 'note'>> {
  if (!isCents(b.amount)) return { error: AMOUNT }
  if (!isDay(b.date)) return { error: 'Choose a date.' }
  return { value: { date: b.date, amount: b.amount, category: isCategoryId(b.category) ? b.category : 'other', note: str(b.note, 200) } }
}

/**
 * When something is due and for how much, new or a change to `old`. A changed
 * amount applies from `priceFrom` when that is given; otherwise it corrects
 * every one so far.
 */
function cleanSchedule(b: Body, old: Pick<Income, 'prices'> | undefined, noDate: string): Checked<Pick<Income, 'startsOn' | 'endsOn' | 'prices'>> {
  if (!isCents(b.amount)) return { error: AMOUNT }
  if (!isDay(b.startsOn)) return { error: noDate }
  const endsOn = b.endsOn === null || b.endsOn === undefined || b.endsOn === '' ? null : b.endsOn
  if (endsOn !== null && !isDay(endsOn)) return { error: 'The last day is not a real date.' }
  if (endsOn && endsOn < b.startsOn) return { error: 'The last day is before the first one.' }

  const amount = b.amount
  let prices = old?.prices ?? []
  if (!prices.length) prices = [{ from: b.startsOn, amount }]
  else if (prices[prices.length - 1].amount !== amount) {
    const from = b.priceFrom
    prices = isDay(from) && from > b.startsOn ? [...prices.filter((p) => p.from < from), { from, amount }] : [{ from: b.startsOn, amount }]
  }
  return { value: { startsOn: b.startsOn, endsOn, prices } }
}

export function cleanSubscription(b: Body, old?: Subscription): Checked<Pick<Subscription, 'name' | 'category' | 'cycle' | 'startsOn' | 'endsOn' | 'prices'>> {
  const due = cleanSchedule(b, old, 'Choose the date of the first charge.')
  if ('error' in due) return due
  const cycle = CYCLES.find((c) => c.id === b.cycle)
  if (!cycle) return { error: 'Choose how often it charges.' }
  return { value: { name: str(b.name, 60), category: isCategoryId(b.category) ? b.category : 'other', cycle: cycle.id, ...due.value } }
}

export function cleanIncome(b: Body, old?: Income): Checked<Omit<Income, 'id' | 'companyId' | 'createdAt'>> {
  const cycle = b.cycle === null ? null : CYCLES.find((c) => c.id === b.cycle)?.id
  if (cycle === undefined) return { error: 'Choose how often it comes in.' }
  // Something that happens once has no last day, and no earlier amount to keep.
  const due = cleanSchedule(cycle ? b : { ...b, endsOn: null }, cycle ? old : undefined, 'Choose the date it came in.')
  if ('error' in due) return due
  return { value: { source: SOURCES.find((s) => s.id === b.source)?.id ?? 'income', note: str(b.note, 200), cycle, ...due.value } }
}

export const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()
