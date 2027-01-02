import { useMemo } from 'react'
import { CompanyLogo } from '../../components/finance/CompanyLogo'
import { Status } from '../../components/finance/Status'
import { useEditors } from '../../components/finance/useEditors'
import { IconPlus } from '../../components/Icons'
import { PageHeader } from '../../components/PageHeader'
import { addDays, categoryLabel, cycleOf } from '../../lib/finance/model'
import { companyMap, money, shortDay, soon, sum, upcoming, viewSubscription, type SubscriptionView } from '../../lib/finance/stats'
import { useFinance } from '../../lib/finance/store'
import '../../finance.css'

/** Finance → Subscriptions: what is running, what it adds up to, and what charges next. */
export function FinanceSubscriptionsPage() {
  const { book, today, error } = useFinance()
  const edit = useEditors(book, today)
  const v = useMemo(() => {
    if (!book) return null
    const all = book.subscriptions.map((s) => viewSubscription(s, today))
    const live = all.filter((s) => s.next).sort((a, b) => b.perYear - a.perYear)
    return {
      companies: companyMap(book),
      live,
      stopped: all.filter((s) => !s.next).sort((a, b) => (b.sub.endsOn ?? '').localeCompare(a.sub.endsOn ?? '')),
      perYear: live.reduce((n, s) => n + s.perYear, 0),
      month: upcoming(book, today, addDays(today, 30)),
    }
  }, [book, today])

  const row = ({ sub, next, price, perYear, spent }: SubscriptionView, max: number) => {
    const company = sub.companyId ? v!.companies.get(sub.companyId) : null
    const title = company?.name ?? sub.name
    return (
      <li key={sub.id}>
        <button type="button" className="row-hover" onClick={() => edit.editSubscription(sub)}>
          <CompanyLogo company={company} name={title} size={44} />
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline justify-between gap-3">
              <span className="truncate font-medium">{title}</span>
              <span className="fin-amount">
                {money(price)} <small>/ {cycleOf(sub.cycle).short}</small>
              </span>
            </span>
            {next && (
              <span className="fin-bar" data-mark="subs">
                <i style={{ width: `${(perYear / max) * 100}%` }} />
              </span>
            )}
            <span className="fin-sub fin-split">
              <span>{[company && sub.name, categoryLabel(sub.category), next ? `next ${soon(next, today)}` : `stopped ${shortDay(sub.endsOn!)}`].filter(Boolean).join(' · ')}</span>
              <span>
                {next && `${money(Math.round(perYear))} a year · `}
                {money(spent)} so far
              </span>
            </span>
          </span>
        </button>
      </li>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Finance"
        title="Subscriptions"
        actions={
          <button type="button" className="btn btn-primary" disabled={!book} onClick={edit.addSubscription}>
            <IconPlus />
            Add subscription
          </button>
        }
      />
      <div className="fin px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {v && !book!.subscriptions.length && (
          <div className="panel mx-auto mt-6 max-w-md p-8 text-center">
            <h2 className="text-lg font-semibold">What renews without asking?</h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
              Add each subscription once. Its charges join your spending by themselves, and this page shows what they cost you a year.
            </p>
            <button type="button" className="btn btn-primary mt-5" onClick={edit.addSubscription}>
              Add a subscription
            </button>
          </div>
        )}
        {v && book!.subscriptions.length > 0 && (
          <div className="grid grid-cols-1 gap-6">
            <section className="panel fin-stats" aria-label="Subscriptions in figures">
              <div>
                <p className="fin-stat-label">Each year</p>
                <p className="fin-hero">{money(Math.round(v.perYear))}</p>
                <p className="fin-stat-note">at today’s prices</p>
              </div>
              <div>
                <p className="fin-stat-label">Each month</p>
                <p className="fin-stat">{money(Math.round(v.perYear / 12))}</p>
                <p className="fin-stat-note">with yearly ones spread out</p>
              </div>
              <div>
                <p className="fin-stat-label">Running</p>
                <p className="fin-stat">{v.live.length}</p>
                <p className="fin-stat-note">{v.stopped.length ? `${v.stopped.length} stopped` : 'none stopped'}</p>
              </div>
              <div>
                <p className="fin-stat-label">Next 30 days</p>
                <p className="fin-stat">{money(sum(v.month))}</p>
                <p className="fin-stat-note">
                  {v.month.length} {v.month.length === 1 ? 'charge' : 'charges'}
                </p>
              </div>
            </section>

            {v.month.length > 0 && (
              <section>
                <h2 className="fin-title">The next 30 days</h2>
                <ol className="fin-strip">
                  {v.month.map((c) => (
                    <li key={c.key} className="panel">
                      <span className="fin-sub">{shortDay(c.date)}</span>
                      <CompanyLogo company={c.companyId ? v.companies.get(c.companyId) : null} name={c.text} size={44} />
                      <span className="w-full truncate text-sm font-medium">{c.text}</span>
                      <span className="text-sm">{money(c.amount)}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {v.live.length > 0 && (
              <section>
                <h2 className="fin-title">Running, costliest first</h2>
                <ul className="panel fin-rows">{v.live.map((s) => row(s, v.live[0].perYear))}</ul>
              </section>
            )}
            {v.stopped.length > 0 && (
              <section>
                <h2 className="fin-title">Stopped</h2>
                <ul className="panel fin-rows">{v.stopped.map((s) => row(s, 1))}</ul>
              </section>
            )}
          </div>
        )}
      </div>
      {edit.dialog}
    </>
  )
}
