import { Link } from 'react-router-dom'

/**
 * Academic or non-academic. The two strands are different kinds of material —
 * textbook lessons and character episodes — so the switch sits at the top of
 * the Lessons shelf rather than being buried in a list.
 */
export function StrandToggle({ strand }: { strand: 'academic' | 'cce' }) {
  return (
    <div className="flex items-center gap-2">
      <span className="label" style={{ opacity: 0.7 }}>
        strand
      </span>
      <div className="flex border hairline" role="tablist" aria-label="Strand">
        <Link role="tab" aria-selected={strand === 'academic'} to="/lessons" className={`btn !border-0 ${strand === 'academic' ? 'btn-primary' : 'btn-ghost'}`}>
          Academic
        </Link>
        <Link role="tab" aria-selected={strand === 'cce'} to="/lessons/cce" className={`btn !border-0 ${strand === 'cce' ? 'btn-primary' : 'btn-ghost'}`}>
          Non-academic
        </Link>
      </div>
    </div>
  )
}
