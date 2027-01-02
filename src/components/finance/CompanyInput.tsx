import { useId, useState } from 'react'
import { sameName, type Company } from '../../lib/finance/model'
import { CompanyLogo } from './CompanyLogo'

/** Type a company's name: ones in the archive are offered, and a new name is added to it on saving. */
export function CompanyInput({ value, onChange, onPick, companies, autoFocus, placeholder = 'Grab, NTUC FairPrice, Netflix' }: { value: string; onChange: (name: string) => void; onPick: (c: Company) => void; companies: Company[]; autoFocus?: boolean; placeholder?: string }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const listId = useId()
  const q = value.trim().toLowerCase()
  const exact = companies.find((c) => sameName(c.name, value))
  const hits = companies
    .filter((c) => !q || c.name.toLowerCase().includes(q))
    .sort((a, b) => Number(b.name.toLowerCase().startsWith(q)) - Number(a.name.toLowerCase().startsWith(q)) || a.name.localeCompare(b.name))
    .slice(0, 7)
  const show = open && hits.length > 0 && !(hits.length === 1 && exact)

  const pick = (c: Company) => {
    onPick(c)
    setOpen(false)
    setActive(-1)
  }

  return (
    <div className="relative">
      <div className="fin-company-field">
        <CompanyLogo company={exact} name={value} size={28} />
        <input
          className="field"
          role="combobox"
          aria-expanded={show}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={show && active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          autoFocus={autoFocus}
          maxLength={60}
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            onChange(e.target.value)
            setOpen(true)
            setActive(-1)
            const hit = companies.find((c) => sameName(c.name, e.target.value))
            if (hit) onPick(hit)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (!show) return
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault()
              setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length)
            } else if (e.key === 'Enter' && active >= 0) {
              e.preventDefault()
              pick(hits[active])
            } else if (e.key === 'Escape') {
              // Closes the list, not the dialog around it.
              e.nativeEvent.stopImmediatePropagation()
              e.stopPropagation()
              setOpen(false)
            }
          }}
        />
      </div>
      {show && (
        <ul id={listId} role="listbox" className="select-menu">
          {hits.map((c, i) => (
            <li key={c.id} id={`${listId}-${i}`} role="option" aria-selected={i === active} data-active={i === active} className="select-option !justify-start" onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={(e) => (e.preventDefault(), pick(c))}>
              <CompanyLogo company={c} size={22} />
              <span className="truncate">{c.name}</span>
            </li>
          ))}
        </ul>
      )}
      {value.trim() && !exact && !show && <p className="mt-1.5 text-xs" style={{ color: 'var(--ink-soft)' }}>New company. It will be added to your archive, where you can give it a logo.</p>}
    </div>
  )
}
