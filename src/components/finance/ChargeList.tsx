import { categoryLabel, cycleOf, type Company } from '../../lib/finance/model'
import { longDay, money, sum, type Charge } from '../../lib/finance/stats'
import { CompanyLogo } from './CompanyLogo'

/** Money in or out under the day it happened, each row opening what it came from. */
export function ChargeList({ charges, companies, onPick }: { charges: Charge[]; companies: Map<string, Company>; onPick: (c: Charge) => void }) {
  const days = new Map<string, Charge[]>()
  for (const c of charges) days.set(c.date, [...(days.get(c.date) ?? []), c])
  return (
    <div className="grid grid-cols-1 gap-5">
      {[...days].map(([day, list]) => (
        <section key={day}>
          <h3 className="fin-day">
            <span>{longDay(day)}</span>
            {list.length > 1 && <span>{money(sum(list))}</span>}
          </h3>
          <ul className="panel fin-rows">
            {list.map((c) => {
              const company = c.companyId ? companies.get(c.companyId) : null
              const kind = c.subscription ? 'Subscription' : c.income?.cycle ? cycleOf(c.income.cycle).label : null
              const note = c.expense?.note ?? c.income?.note ?? c.subscription?.name
              return (
                <li key={c.key}>
                  <button type="button" className="row-hover" onClick={() => onPick(c)}>
                    <CompanyLogo company={company} name={c.text} size={36} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{c.text}</span>
                      <span className="fin-sub">{[kind, categoryLabel(c.category), note].filter((t) => t && t !== c.text).join(' · ')}</span>
                    </span>
                    <span className="fin-amount">{money(c.amount)}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
