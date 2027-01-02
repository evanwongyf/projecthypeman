/** What a finance page shows until the book arrives, or if it cannot be read. */
export function Status({ error, loading }: { error: string | null; loading: boolean }) {
  if (error)
    return (
      <p className="text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
        {error}
      </p>
    )
  return loading ? <p className="label">loading…</p> : null
}
