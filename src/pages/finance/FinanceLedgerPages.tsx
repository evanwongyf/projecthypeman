import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChargeList } from '../../components/finance/ChargeList'
import { Status } from '../../components/finance/Status'
import { useEditors } from '../../components/finance/useEditors'
import { IconPlus } from '../../components/Icons'
import { PageHeader } from '../../components/PageHeader'
import { SearchField } from '../../components/SearchField'
import { Select } from '../../components/Select'
import { CATEGORIES, SOURCES, addMonthsTo, categoryLabel, emptyBook } from '../../lib/finance/model'
import { companyMap, incomeAhead, money, monthName, monthOf, shortDay, sum, type Charge } from '../../lib/finance/stats'
import { useFinance } from '../../lib/finance/store'
import '../../finance.css'

const PAGE = 120

const SIDES = {
  out: { title: 'Spending', add: 'Add expense', kinds: CATEGORIES, allKinds: 'All categories', kind: 'Category', search: 'Search spending', none: 'No spending matches that.', empty: 'Nothing recorded yet. Add your first expense to start.' },
  in: { title: 'Income', add: 'Add income', kinds: SOURCES, allKinds: 'All types', kind: 'Type', search: 'Search income', none: 'No income matches that.', empty: 'Nothing has come in yet. Add your pay, or anything you have earned, to see your profit.' },
}

/** Finance → Spending: every charge. */
export const FinanceSpendingPage = () => <LedgerPage side="out" />
/** Finance → Income: everything that came in, and what is due next. */
export const FinanceIncomePage = () => <LedgerPage side="in" />

/** One side of the book, narrowed by month, company, category or words. */
function LedgerPage({ side }: { side: 'in' | 'out' }) {
  const { book, charges: spent, income, today, error } = useFinance()
  const charges = side === 'in' ? income : spent
  const words = SIDES[side]
  const edit = useEditors(book, today)
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE)
  const get = (k: string) => params.get(k) ?? ''
  const month = get('month')
  const company = get('company')
  const category = get('category')
  const day = get('day')

  const pick = (k: string, v: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    if (k === 'month') next.delete('day')
    setParams(next, { replace: true })
    setLimit(PAGE)
  }

  const companies = useMemo(() => companyMap(book ?? emptyBook()), [book])
  const months = useMemo(() => [...new Set(charges.map((c) => monthOf(c.date)))], [charges])
  // Each thing that pays again, at its next date. Without this, pay that has not begun could not be seen or changed.
  const ahead = useMemo(() => {
    if (!book || side === 'out') return []
    const next = new Map<string, Charge>()
    for (const c of incomeAhead(book, today, addMonthsTo(today, 24))) if (!next.has(c.income!.id)) next.set(c.income!.id, c)
    return [...next.values()]
  }, [book, side, today])
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return charges.filter(
      (c) =>
        (!month || monthOf(c.date) === month) &&
        (!day || c.date === day) &&
        (!company || c.companyId === company) &&
        (!category || c.category === category) &&
        (!q || `${c.text} ${c.expense?.note ?? c.income?.note ?? ''} ${c.subscription?.name ?? ''} ${categoryLabel(c.category)}`.toLowerCase().includes(q))
    )
  }, [charges, month, day, company, category, query])
  const narrowed = month || company || category || day || query

  return (
    <>
      <PageHeader
        eyebrow="Finance"
        title={words.title}
        actions={
          <button type="button" className="btn btn-primary" disabled={!book} onClick={() => (side === 'in' ? edit.addIncome() : edit.addExpense())}>
            <IconPlus />
            {words.add}
          </button>
        }
      />
      <div className="fin px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {book && (
          <>
            <div className="fin-filters">
              <Select fit value={month} onChange={(v) => pick('month', v)} ariaLabel="Month" options={[{ value: '', label: 'All months' }, ...[...new Set(month ? [...months, month] : months)].sort().reverse().map((m) => ({ value: m, label: monthName(m) }))]} />
              <Select fit value={company} onChange={(v) => pick('company', v)} ariaLabel="Company" options={[{ value: '', label: 'All companies' }, ...[...book.companies].sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({ value: c.id, label: c.name }))]} />
              <Select fit value={category} onChange={(v) => pick('category', v)} ariaLabel={words.kind} options={[{ value: '', label: words.allKinds }, ...words.kinds.map((c) => ({ value: c.id, label: c.label }))]} />
              <SearchField className="field fin-search" value={query} onChange={setQuery} placeholder="Search names and notes" aria-label={words.search} />
            </div>
            {ahead.length > 0 && !narrowed && (
              <section className="mt-6">
                <h2 className="fin-title">Due next</h2>
                <ChargeList charges={ahead} companies={companies} onPick={edit.editCharge} />
                <h2 className="fin-title mt-8 !mb-0">Received</h2>
              </section>
            )}
            <p className="my-5 flex flex-wrap items-baseline gap-x-3 gap-y-1" role="status">
              <b className="text-xl font-semibold">{money(sum(shown))}</b>
              <span className="fin-sub">
                {shown.length} {shown.length === 1 ? 'payment' : 'payments'}
                {day && ` on ${shortDay(day)}`}
              </span>
              {narrowed && (
                <button
                  type="button"
                  className="fin-link"
                  onClick={() => {
                    setQuery('')
                    setParams({}, { replace: true })
                  }}
                >
                  Show everything
                </button>
              )}
            </p>
            {shown.length ? (
              <ChargeList charges={shown.slice(0, limit)} companies={companies} onPick={edit.editCharge} />
            ) : (
              <p className="fin-none">{charges.length ? words.none : words.empty}</p>
            )}
            {shown.length > limit && (
              <button type="button" className="btn mt-5" onClick={() => setLimit((n) => n + PAGE)}>
                Show {Math.min(PAGE, shown.length - limit)} more
              </button>
            )}
          </>
        )}
      </div>
      {edit.dialog}
    </>
  )
}
