import type { ReactNode } from 'react'

/** A row of small labelled boxes: the facts under a page's title. */
export function FactRow({ children }: { children: ReactNode }) {
  return <div className="fact-row">{children}</div>
}

export function Fact({ label, children, tone }: { label: string; children: ReactNode; tone?: string }) {
  return (
    <div className="fact-box">
      <span className="label">{label}</span>
      <span className="fact-value" style={tone ? { color: tone } : undefined}>
        {children}
      </span>
    </div>
  )
}
