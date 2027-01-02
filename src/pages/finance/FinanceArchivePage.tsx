import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CompanyLogo } from '../../components/finance/CompanyLogo'
import { CompanyModal } from '../../components/finance/forms'
import { Status } from '../../components/finance/Status'
import { IconPlus } from '../../components/Icons'
import { PageHeader } from '../../components/PageHeader'
import { SearchField } from '../../components/SearchField'
import { COMPANY_KINDS, categoryLabel, companyKindOf, type Company, type CompanyKind } from '../../lib/finance/model'
import { money, rank, shortDay } from '../../lib/finance/stats'
import { useFinance } from '../../lib/finance/store'
import '../../finance.css'

/** Finance → Archive: every company money has gone to or come from, with its logo, kept in three parts. */
export function FinanceArchivePage() {
  const { book, charges, income, error } = useFinance()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [part, setPart] = useState<CompanyKind | 'all'>('all')
  const [editing, setEditing] = useState<Company | 'new' | null>(null)
  const totals = useMemo(() => new Map(rank(charges.filter((c) => c.companyId), (c) => c.companyId!).map((s) => [s.id, s])), [charges])
  const earned = useMemo(() => new Map(rank(income.filter((c) => c.companyId), (c) => c.companyId!).map((s) => [s.id, s])), [income])
  const found = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (book?.companies ?? []).filter((c) => !q || c.name.toLowerCase().includes(q)).sort((a, b) => (totals.get(b.id)?.total ?? 0) - (totals.get(a.id)?.total ?? 0) || a.name.localeCompare(b.name))
  }, [book, totals, query])
  /** What is on show, in its three parts; only the chosen one when a part is picked. */
  const parts = useMemo(
    () => COMPANY_KINDS.filter((k) => part === 'all' || part === k.id).map((k) => ({ ...k, companies: found.filter((c) => companyKindOf(c) === k.id) })),
    [found, part]
  )
  const counts = useMemo(() => new Map(COMPANY_KINDS.map((k) => [k.id, book?.companies.filter((c) => companyKindOf(c) === k.id).length ?? 0])), [book])
  const shown = parts.reduce((n, p) => n + p.companies.length, 0)
  const bare = parts.reduce((n, p) => n + p.companies.filter((c) => !c.logoAt).length, 0)
  const open = editing && editing !== 'new' ? editing : undefined
  const seen = open && totals.get(open.id)
  const got = open && earned.get(open.id)

  const card = (c: Company) => {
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
  }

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
              Add one with its logo here, saying whether it is an expense, a subscription or income, or just add an expense. Any company you name joins the archive, and its logo then shows on every chart and list.
            </p>
            <button type="button" className="btn btn-primary mt-5" onClick={() => setEditing('new')}>
              Add a company
            </button>
          </div>
        )}
        {book && book.companies.length > 0 && (
          <>
            <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="seg">
                <button type="button" className={part === 'all' ? 'on' : ''} onClick={() => setPart('all')}>
                  All {book.companies.length}
                </button>
                {COMPANY_KINDS.map((k) => (
                  <button key={k.id} type="button" className={part === k.id ? 'on' : ''} onClick={() => setPart(k.id)}>
                    {k.plural} {counts.get(k.id) ?? 0}
                  </button>
                ))}
              </div>
              <SearchField className="field fin-search" value={query} onChange={setQuery} placeholder="Search companies" aria-label="Search companies" />
              {bare > 0 && <p className="fin-sub">{bare} without a logo. Pick a company to add its logo.</p>}
            </div>
            {!shown && <p className="fin-none">{query.trim() ? `No company matches “${query}”.` : 'Nothing in this part of the archive yet.'}</p>}
            {parts.map(
              (p) =>
                p.companies.length > 0 && (
                  <section key={p.id} className="mb-8 last:mb-0">
                    {part === 'all' && (
                      <h2 className="fin-title">
                        {p.plural} <span className="font-normal" style={{ color: 'var(--ink-soft)' }}>{p.companies.length}</span>
                      </h2>
                    )}
                    <ul className="fin-companies">{p.companies.map(card)}</ul>
                  </section>
                )
            )}
          </>
        )}
      </div>
      {editing && (
        <CompanyModal
          company={open}
          kind={part === 'all' ? 'expense' : part}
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
