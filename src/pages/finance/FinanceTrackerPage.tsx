import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CompanyLogo } from '../../components/finance/CompanyLogo'
import { ChargeList } from '../../components/finance/ChargeList'
import { ChartCard, MonthCalendar, MonthsChart, PaceChart, ProfitChart, RankedBars } from '../../components/finance/charts'
import { Status } from '../../components/finance/Status'
import { useEditors } from '../../components/finance/useEditors'
import { IconPlus } from '../../components/Icons'
import { PageHeader } from '../../components/PageHeader'
import { categoryLabel, type CategoryId, type SourceId } from '../../lib/finance/model'
import { addMonths, companyMap, dayTotals, daysIn, incomeAhead, incomeSince, lastDay, money, monthName, monthOf, monthTotals, profitMonths, rank, roughly, running, shortDay, soon, sum, upcoming } from '../../lib/finance/stats'
import { useFinance } from '../../lib/finance/store'
import '../../finance.css'

/** How a figure compares with the same one a month earlier. */
const against = (now: number, then: number, when: string) => (now === then ? `The same as ${when}` : `${money(Math.abs(now - then))} ${now > then ? 'more' : 'less'} than ${when}`)

/** Finance → Financial Tracker: one month at a glance, in the company of the eleven before it. */
export function FinanceTrackerPage() {
  const { book, charges, income, today, error } = useFinance()
  const edit = useEditors(book, today)
  const navigate = useNavigate()
  const thisMonth = monthOf(today)
  const [picked, setPicked] = useState<string | null>(null)
  const month = picked ?? thisMonth
  const isNow = month === thisMonth

  const v = useMemo(() => {
    if (!book) return null
    const inMonth = charges.filter((c) => monthOf(c.date) === month)
    const before = addMonths(month, -1)
    const upTo = isNow ? Number(today.slice(8)) : daysIn(month)
    const beforeDays = dayTotals(charges, before)
    const byThen = running(beforeDays)[Math.min(upTo, beforeDays.length) - 1]
    const end = month >= addMonths(thisMonth, -11) ? thisMonth : month
    const coming = upcoming(book, today, lastDay(thisMonth))
    const since = incomeSince(book)
    const gotInMonth = income.filter((c) => monthOf(c.date) === month)
    const months = monthTotals(charges, end)
    const total = sum(inMonth)
    const got = sum(gotInMonth)
    const incomeToCome = sum(incomeAhead(book, today, lastDay(thisMonth)))
    const toCome = sum(coming)
    return {
      since,
      hasProfit: since !== null && month >= since,
      got,
      gotBefore: sum(income.filter((c) => monthOf(c.date) === before)),
      incomeToCome,
      profit: got - total,
      byMonthEnd: got + incomeToCome - total - toCome,
      outBefore: sum(charges.filter((c) => monthOf(c.date) === before)),
      profits: profitMonths(months, income, since),
      bySource: rank(gotInMonth, (c) => c.category),
      inMonth,
      before,
      upTo,
      beforeDays,
      byThen,
      total,
      subs: sum(inMonth.filter((c) => c.subscription)),
      toCome,
      next: upcoming(book, today, addMonths(thisMonth, 1) + '-31').slice(0, 5),
      days: dayTotals(charges, month),
      months,
      companies: companyMap(book),
      byCompany: rank(inMonth.filter((c) => c.companyId), (c) => c.companyId!),
      byCategory: rank(inMonth, (c) => c.category),
    }
  }, [book, charges, income, month, isNow, today, thisMonth])

  const empty = book && !book.expenses.length && !book.subscriptions.length && !book.income.length
  const first = [charges[charges.length - 1]?.date, income[income.length - 1]?.date].filter((d) => d !== undefined).sort()[0]
  const budget = book?.settings.budget ?? null
  const budgetKey = budget ? [{ label: `Budget ${roughly(budget)}`, mark: 'budget' as const }] : []
  const spendingAt = (q: Record<string, string>) => navigate(`/finance/spending?${new URLSearchParams({ month, ...q })}`)

  return (
    <>
      <PageHeader
        eyebrow="Finance"
        title="Financial Tracker"
        actions={
          book &&
          !empty && (
            <>
              <div className="fin-month" role="group" aria-label="Month shown">
                <button type="button" aria-label="Previous month" disabled={!first || month <= monthOf(first)} onClick={() => setPicked(addMonths(month, -1))}>
                  ‹
                </button>
                <span aria-live="polite">{monthName(month)}</span>
                <button type="button" aria-label="Next month" disabled={isNow} onClick={() => setPicked(addMonths(month, 1))}>
                  ›
                </button>
              </div>
              <button type="button" className="btn" onClick={edit.addIncome}>
                Add income
              </button>
              <button type="button" className="btn" onClick={edit.addSubscription}>
                Add subscription
              </button>
              <button type="button" className="btn btn-primary" onClick={() => edit.addExpense()}>
                <IconPlus />
                Add expense
              </button>
            </>
          )
        }
      />
      <div className="fin px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {empty && (
          <div className="panel mx-auto mt-6 max-w-lg p-8 text-center">
            <h2 className="text-lg font-semibold">Where does the money go?</h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
              Add something you spent, a subscription, or your pay. Anything that repeats is counted from the day it began, so a few of them will fill these charts straight away.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <button type="button" className="btn btn-primary" onClick={() => edit.addExpense()}>
                Add an expense
              </button>
              <button type="button" className="btn" onClick={edit.addSubscription}>
                Add a subscription
              </button>
              <button type="button" className="btn" onClick={edit.addIncome}>
                Add income
              </button>
            </div>
          </div>
        )}

        {book && v && !empty && (
          <div className="grid grid-cols-1 gap-5">
            <section className="panel fin-stats" data-profit={v.hasProfit} aria-label={`${monthName(month)} in figures`}>
              {v.hasProfit && (
                <>
                  <div>
                    <p className="fin-stat-label">{`${v.profit < 0 ? 'Loss' : 'Profit'} ${isNow ? 'so far this month' : `in ${monthName(month)}`}`}</p>
                    <p className="fin-hero">{money(Math.abs(v.profit))}</p>
                    <p className="fin-stat-note">
                      {isNow && (v.incomeToCome || v.toCome)
                        ? `${v.byMonthEnd < 0 ? 'A loss' : 'A profit'} of ${money(Math.abs(v.byMonthEnd))} once this month’s income and subscriptions are in`
                        : v.since! <= v.before
                          ? `${monthName(v.before)} made a ${v.gotBefore < v.outBefore ? 'loss' : 'profit'} of ${money(Math.abs(v.gotBefore - v.outBefore))}`
                          : 'Money in, less money out'}
                    </p>
                  </div>
                  <div>
                    <p className="fin-stat-label">Money in</p>
                    <p className="fin-stat">{money(v.got)}</p>
                    <p className="fin-stat-note">{isNow && v.incomeToCome ? `${money(v.incomeToCome)} more to come this month` : v.got && v.profit >= 0 ? `You kept ${Math.round((v.profit / v.got) * 100)}% of it` : 'Less than went out'}</p>
                  </div>
                </>
              )}
              <div>
                <p className="fin-stat-label">{v.hasProfit ? 'Money out' : isNow ? 'Spent so far this month' : `Spent in ${monthName(month)}`}</p>
                <p className={v.hasProfit ? 'fin-stat' : 'fin-hero'}>{money(v.total)}</p>
                <p className="fin-stat-note">
                  {v.byThen > 0
                    ? against(v.total, v.byThen, isNow ? `by ${shortDay(`${v.before}-${String(Math.min(v.upTo, v.beforeDays.length)).padStart(2, '0')}`)}` : monthName(v.before))
                    : `Nothing recorded ${isNow ? 'by this point last month' : `in ${monthName(v.before)}`}`}
                </p>
                {!v.since && (
                  <p className="fin-stat-note">
                    <button type="button" className="fin-link" onClick={edit.addIncome}>
                      Add income
                    </button>{' '}
                    to see your profit.
                  </p>
                )}
              </div>
              <div>
                <p className="fin-stat-label">Subscriptions</p>
                <p className="fin-stat">{money(v.subs)}</p>
                <p className="fin-stat-note">{isNow ? (v.toCome ? `${money(v.toCome)} more to come this month` : 'No more due this month') : `${v.total ? Math.round((v.subs / v.total) * 100) : 0}% of spending`}</p>
              </div>
              <div>
                <p className="fin-stat-label">Average per day</p>
                <p className="fin-stat">{money(Math.round(v.total / v.upTo))}</p>
                <p className="fin-stat-note">over {v.upTo} {v.upTo === 1 ? 'day' : 'days'}</p>
              </div>
              <div>
                <p className="fin-stat-label">Budget</p>
                {budget ? (
                  <>
                    <p className="fin-stat">{v.total > budget ? `${money(v.total - budget)} over` : `${money(budget - v.total)} left`}</p>
                    <div className="fin-meter" role="meter" aria-label="Budget used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(100, Math.round((v.total / budget) * 100))} data-over={v.total > budget}>
                      <i style={{ width: `${Math.min(100, (v.total / budget) * 100)}%` }} />
                    </div>
                    <p className="fin-stat-note">
                      {Math.round((v.total / budget) * 100)}% of {roughly(budget)}{' '}
                      <button type="button" className="fin-link" onClick={edit.editBudget}>
                        Change
                      </button>
                    </p>
                  </>
                ) : (
                  <p className="fin-stat-note">
                    <button type="button" className="fin-link" onClick={edit.editBudget}>
                      Set a monthly budget
                    </button>{' '}
                    to see what is left.
                  </p>
                )}
              </div>
            </section>

            {v.since && (
              <div className="fin-pair" data-lead="true">
                <ChartCard
                  title="Profit by month"
                  note="What came in, less what went out"
                  legend={[
                    { label: 'Profit', mark: 'in' },
                    { label: 'Loss', mark: 'loss' },
                  ]}
                  table={{ head: ['Month', 'In', 'Out', 'Profit'], rows: v.profits.map((m) => [monthName(m.month), m.profit === null ? '–' : money(m.in), money(m.out), m.profit === null ? '–' : money(m.profit)]) }}
                >
                  <ProfitChart data={v.profits} month={month} onPick={setPicked} />
                </ChartCard>
                <ChartCard title="Where it came from" note={monthName(month)}>
                  <div data-mark="in">
                    <RankedBars
                      empty={isNow && v.incomeToCome ? 'Nothing has come in yet this month.' : 'Nothing came in this month.'}
                      rows={v.bySource.map((s) => ({ id: s.id, label: categoryLabel(s.id as SourceId), total: s.total, detail: `${Math.round((s.total / v.got) * 100)}% of what came in`, onPick: () => navigate(`/finance/income?${new URLSearchParams({ month, category: s.id })}`) }))}
                    />
                  </div>
                </ChartCard>
              </div>
            )}

            <div className="fin-pair" data-lead="true">
              <ChartCard
                title="Spending by month"
                note="Pick a month to see it in full"
                legend={[
                  { label: 'One-off spending', mark: 'other' },
                  { label: 'Subscriptions', mark: 'subs' },
                  ...budgetKey,
                ]}
                table={{ head: ['Month', 'One-off', 'Subscriptions', 'Total'], rows: v.months.map((m) => [monthName(m.month), money(m.other), money(m.subs), money(m.total)]) }}
              >
                <MonthsChart data={v.months} month={month} budget={budget} onPick={setPicked} />
              </ChartCard>
              <ChartCard
                title="How spending built up"
                note="Running total by day"
                legend={[
                  { label: monthName(month), mark: 'other' },
                  { label: monthName(v.before), mark: 'before' },
                  ...budgetKey,
                ]}
                table={{
                  head: ['Day', monthName(month), monthName(v.before)],
                  rows: Array.from({ length: Math.max(v.days.length, v.beforeDays.length) }, (_, i) => [String(i + 1), i < v.upTo ? money(running(v.days)[i]) : '–', i < v.beforeDays.length ? money(running(v.beforeDays)[i]) : '–']),
                }}
              >
                <PaceChart days={v.days} upTo={v.upTo} before={v.beforeDays} month={month} beforeMonth={v.before} budget={budget} />
              </ChartCard>
            </div>

            <div className="fin-pair">
              <ChartCard title="Spending by company" note={monthName(month)}>
                <RankedBars
                  empty="Nothing spent at a company this month."
                  rows={v.byCompany.slice(0, 8).map((s) => {
                    const c = v.companies.get(s.id)!
                    return { id: s.id, label: c.name, total: s.total, detail: `${s.count} ${s.count === 1 ? 'payment' : 'payments'}`, media: <CompanyLogo company={c} size={34} />, onPick: () => spendingAt({ company: s.id }) }
                  })}
                />
                {v.byCompany.length > 8 && (
                  <p className="fin-none">
                    {v.byCompany.length - 8} more came to {money(v.byCompany.slice(8).reduce((n, s) => n + s.total, 0))}
                  </p>
                )}
              </ChartCard>
              <ChartCard title="Spending by category" note={monthName(month)}>
                <RankedBars
                  empty="Nothing spent this month."
                  rows={v.byCategory.map((s) => ({ id: s.id, label: categoryLabel(s.id as CategoryId), total: s.total, detail: `${Math.round((s.total / v.total) * 100)}% of spending`, onPick: () => spendingAt({ category: s.id }) }))}
                />
              </ChartCard>
            </div>

            <div className="fin-pair">
              <ChartCard title="Spending by day" note="Deeper means more spent">
                <MonthCalendar month={month} days={v.days} today={today} onPick={(day) => spendingAt({ day })} />
              </ChartCard>
              <section className="panel fin-card">
                <header className="fin-card-head">
                  <div>
                    <h2>Coming up</h2>
                    <p>Subscriptions about to charge</p>
                  </div>
                  <Link to="/finance/subscriptions" className="fin-link">
                    All subscriptions
                  </Link>
                </header>
                {v.next.length ? (
                  <ul className="fin-next">
                    {v.next.map((c) => (
                      <li key={c.key}>
                        <CompanyLogo company={c.companyId ? v.companies.get(c.companyId) : null} name={c.text} size={34} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">{c.text}</span>
                          <span className="fin-sub">{soon(c.date, today)}</span>
                        </span>
                        <span className="fin-amount">{money(c.amount)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="fin-none">Nothing due this month or next.</p>
                )}
              </section>
            </div>

            <section>
              <header className="fin-card-head !mb-3">
                <h2>Latest spending in {monthName(month)}</h2>
                <Link to={`/finance/spending?month=${month}`} className="fin-link">
                  See all {v.inMonth.length}
                </Link>
              </header>
              {v.inMonth.length ? <ChargeList charges={v.inMonth.slice(0, 6)} companies={v.companies} onPick={edit.editCharge} /> : <p className="fin-none">Nothing recorded yet this month.</p>}
            </section>
          </div>
        )}
      </div>
      {edit.dialog}
    </>
  )
}
