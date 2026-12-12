import { useMemo, useState } from 'react'
import { remarkSampleCode } from '../../lib/codes'
import type { RemarkSample } from '../../lib/types'
import { FieldGroup } from '../Field'

export const MAX_REFS = 3

/**
 * Up to 3 Remarks Studio samples, picked by code (RS-…), for drafts to follow
 * closely. Each code is checked against the store and shown with its text.
 */
export function RefCodes({ samples, refs, setRefs }: { samples: RemarkSample[]; refs: string[]; setRefs: (fn: (r: string[]) => string[]) => void }) {
  const [input, setInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const byCode = useMemo(() => new Map(samples.map((s) => [remarkSampleCode(s.id), s])), [samples])

  function add() {
    let code = input.trim().toUpperCase().replace(/\s+/g, '')
    if (!code) return
    if (!code.startsWith('RS-')) code = `RS-${code.replace(/^RS/, '')}`
    if (!byCode.has(code)) return setError(`No sample has the code ${code}.`)
    if (refs.includes(code)) return setError(`${code} is already referenced.`)
    if (refs.length >= MAX_REFS) return setError(`Up to ${MAX_REFS} references.`)
    setRefs((r) => [...r, code])
    setInput('')
    setError(null)
  }

  return (
    <FieldGroup label="Reference samples" hint={`optional · up to ${MAX_REFS} codes`}>
      {refs.length > 0 && (
        <ul className="mb-2 space-y-1.5">
          {refs.map((c) => {
            const s = byCode.get(c)
            return (
              <li key={c} className="studio-ref">
                <span className="mono studio-code">{c}</span>
                <span className="min-w-0 flex-1 truncate text-xs" style={{ color: 'var(--ink-soft)' }} title={s?.text}>
                  {s ? s.text : 'not found'}
                </span>
                <button type="button" className="text-xs underline" onClick={() => setRefs((r) => r.filter((x) => x !== c))}>
                  Remove
                </button>
              </li>
            )
          })}
        </ul>
      )}
      {refs.length < MAX_REFS && (
        <div className="flex gap-2">
          <input
            className="field mono"
            value={input}
            onChange={(e) => (setInput(e.target.value), setError(null))}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                add()
              }
            }}
            placeholder="RS-XXXXXX"
            aria-label="Sample code"
            list="ref-codes"
          />
          <datalist id="ref-codes">
            {[...byCode.entries()]
              .filter(([c]) => !refs.includes(c))
              .slice(0, 200)
              .map(([c, s]) => (
                <option key={c} value={c}>
                  {s.text.slice(0, 80)}
                </option>
              ))}
          </datalist>
          <button type="button" className="btn" disabled={!input.trim()} onClick={add}>
            Add
          </button>
        </div>
      )}
      {error && (
        <p className="mt-1 text-xs" style={{ color: 'var(--overdue)' }}>
          {error}
        </p>
      )}
      {refs.length > 0 && (
        <p className="mt-1 text-xs" style={{ color: 'var(--ink-faint)' }}>
          Drafts follow these closely: their structure, emphasis and feel.
        </p>
      )}
    </FieldGroup>
  )
}
