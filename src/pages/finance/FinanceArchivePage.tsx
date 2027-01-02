import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CompanyLogo } from '../../components/finance/CompanyLogo'
import { CompanyModal } from '../../components/finance/forms'
import { Status } from '../../components/finance/Status'
import { IconPlus } from '../../components/Icons'
import { PageHeader } from '../../components/PageHeader'
import { SearchField } from '../../components/SearchField'
import { categoryLabel, type Company } from '../../lib/finance/model'
import { money, rank, shortDay } from '../../lib/finance/stats'
import { useFinance } from '../../lib/finance/store'
import '../../finance.css'

/** Finance → Archive: every company money has gone to or come from, with its logo. */
export function FinanceArchivePage() {
  const { book, charges, income, error } = useFinance()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Company | 'new' | null>(null)
  const totals = useMemo(() => new Map(rank(charges.filter((c) => c.companyId), (c) => c.companyId!).map((s) => [s.id, s])), [charges])
  const earned = useMemo(() => new Map(rank(income.filter((c) => c.companyId), (c) => c.companyId!).map((s) => [s.id, s])), [income])
  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (book?.companies ?? []).filter((c) => !q || c.name.toLowerCase().includes(q)).sort((a, b) => (totals.get(b.id)?.total ?? 0) - (totals.get(a.id)?.total ?? 0) || a.name.localeCompare(b.name))
  }, [book, totals, query])
  const bare = book?.companies.filter((c) => !c.logoAt).length ?? 0
  const open = editing && editing !== 'new' ? editing : undefined
  const seen = open && totals.get(open.id)
  const got = open && earned.get(open.id)

  return (
    <>
      <PageHeader
        eyebrow="Finance"
        title="Archive"
        actions={
          <button type="button" className="btn btn-primary" disabled={!book} onClick={() => setEditing('new')}>
            <IconPlus />
            Add company
          </button>
        }
      />
      <div className="fin px-5 py-6 sm:px-8">
        <Status error={error} loading={!book} />
        {book && !book.companies.length && (
          <div className="panel mx-auto mt-6 max-w-md p-8 text-center">
            <h2 className="text-lg font-semibold">No companies yet</h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
              Add one with its logo here, or just add an expense. Any company you name joins the archive, and its logo then shows on every chart and list.
            </p>
            <button type="button" className="btn btn-primary mt-5" onClick={() => setEditing('new')}>
              Add a company
            </button>
          </div>
        )}
        {book && book.companies.length > 0 && (
          <>
            <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <SearchField className="field fin-search" value={query} onChange={setQuery} placeholder="Search companies" aria-label="Search companies" />
              {bare > 0 && (
                <p className="fin-sub">
                  {bare} without a logo. Pick a company to add its logo.
                </p>
              )}
            </div>
            {!list.length && <p className="fin-none">No company matches “{query}”.</p>}
            <ul className="fin-companies">
              {list.map((c) => {
                const t = totals.get(c.id)
                const e = earned.get(c.id)
                return (
                  <li key={c.id}>
                    <button type="button" className="panel" onClick={() => setEditing(c)}>
                      <CompanyLogo company={c} size={88} />
                      <span className="mt-4 w-full truncate font-medium">{c.name}</span>
                      <span className="fin-sub">{t ? money(t.total) : e ? `${money(e.total)} received` : categoryLabel(c.category)}</span>
                      {t && <span className="fin-sub">{t.count === 1 ? '1 payment' : `${t.count} payments`}</span>}
                      {t && e && <span className="fin-sub">{money(e.total)} received</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>
      {editing && (
        <CompanyModal
          company={open}
          onClose={() => setEditing(null)}
          summary={
            <>
            {seen && (
              <p className="text-sm">
                <b>{money(seen.total)}</b> spent over {seen.count} {seen.count === 1 ? 'payment' : 'payments'}, last on {shortDay(charges.find((c) => c.companyId === open.id)!.date)}.{' '}
                <button type="button" className="fin-link" onClick={() => navigate(`/finance/spending?company=${open.id}`)}>
                  See them
                </button>
              </p>
            )}
            {got && (
              <p className="text-sm">
                <b>{money(got.total)}</b> received.{' '}
                <button type="button" className="fin-link" onClick={() => navigate(`/finance/income?company=${open.id}`)}>
                  See it
                </button>
              </p>
            )}
            </>
          }
        />
      )}
    </>
  )
}
