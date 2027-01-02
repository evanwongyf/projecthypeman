import { useState } from 'react'
import type { Company } from '../../lib/finance/model'
import { finance } from '../../lib/finance/store'

/** A company's logo on a white tile, as most are drawn for white; its initials until it has one. */
export function CompanyLogo({ company, name, size = 32 }: { company?: Company | null; name?: string; size?: number }) {
  const src = company?.logoAt ? finance.logoUrl(company.id, company.logoAt) : null
  const [loaded, setLoaded] = useState<string | null>(null)
  const label = company?.name ?? name ?? ''
  const initials = label
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => [...w][0] ?? '')
    .join('')
    .toUpperCase()
  // The initials hold the place until the picture is really there.
  const shown = src !== null && loaded === src
  return (
    <span className="fin-logo" data-image={shown} style={{ width: size, height: size, fontSize: size * 0.34 }} aria-hidden="true">
      {!shown && (initials || '–')}
      {src && <img key={src} src={src} alt="" hidden={!shown} onLoad={() => setLoaded(src)} />}
    </span>
  )
}
