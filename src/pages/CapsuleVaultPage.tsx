import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconPlus } from '../components/Icons'
import { PageHeader } from '../components/PageHeader'
import { CapsuleGlyph } from '../components/keepsakes/CapsuleGlyph'
import { capsules } from '../lib/keepsakes/api'
import { DEFAULT_DESIGN, type CapsuleSummary } from '../lib/keepsakes/model'
import { contents, gap, longDate, until, useSecond } from '../lib/keepsakes/time'
import { useTabVisible } from '../lib/tabs-context'
import '../keepsakes.css'

/** Personal → Time Capsules: the vault. */
export function CapsuleVaultPage() {
  const navigate = useNavigate()
  const visible = useTabVisible()
  const now = useSecond()
  const [list, setList] = useState<CapsuleSummary[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const load = useCallback(() => {
    capsules.list().then(setList, (e: Error) => setError(e.message))
  }, [])
  useEffect(() => {
    if (visible) load()
  }, [visible, load])

  async function create() {
    setBusy(true)
    setError(null)
    try {
      const c = await capsules.create()
      navigate(`/personal/time-capsule/${c.id}`)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const due = (c: CapsuleSummary) => Date.parse(c.unlockAt!) <= now
  const soonest = (a: CapsuleSummary, b: CapsuleSummary) => a.unlockAt!.localeCompare(b.unlockAt!)
  const all = list ?? []
  const groups: [string, CapsuleSummary[]][] = [
    ['Ready to open', all.filter((c) => c.status === 'sealed' && due(c)).sort(soonest)],
    ['Sealed', all.filter((c) => c.status === 'sealed' && !due(c)).sort(soonest)],
    ['Being built', all.filter((c) => c.status === 'draft')],
    ['Opened', all.filter((c) => c.status === 'open')],
  ]

  return (
    <>
      <PageHeader
        eyebrow="Personal"
        title="Time Capsules"
        actions={
          <button type="button" className="btn btn-primary" onClick={create} disabled={busy}>
            <IconPlus />
            New capsule
          </button>
        }
      />
      <div className="px-5 py-6 sm:px-8">
        {error && (
          <p className="mb-4 text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
            {error}
          </p>
        )}
        {!list && !error && <p className="label">loading…</p>}
        {list?.length === 0 && (
          <div className="ks-vault-empty">
            <CapsuleGlyph design={DEFAULT_DESIGN} className="ks-float h-40" />
            <h2>Send something to yourself</h2>
            <p>Fill a capsule with reflections, letters, photos, your voice and a few predictions. Pick a day, seal it, and nobody can look inside until then. Not even you.</p>
            <button type="button" className="btn btn-primary" onClick={create} disabled={busy}>
              Build a capsule
            </button>
          </div>
        )}
        {groups.map(
          ([title, cs]) =>
            cs.length > 0 && (
              <section key={title} className="mb-9">
                <h2 className="mb-3 text-base font-semibold">{title}</h2>
                <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(215px,1fr))]">
                  {cs.map((c) => (
                    <Link key={c.id} to={`/personal/time-capsule/${c.id}`} className="ks-card" data-ready={title === 'Ready to open'} style={{ '--glow': c.design.glow } as React.CSSProperties}>
                      <CapsuleGlyph design={c.design} sealed={c.status === 'sealed'} className="ks-float mx-auto h-32" />
                      <strong>{c.name}</strong>
                      <span>
                        {c.status === 'draft'
                          ? contents(c.manifest) || 'Empty so far'
                          : c.status === 'open'
                            ? `Opened ${longDate(c.openedAt!)}`
                            : due(c)
                              ? `Sealed ${gap(Date.parse(c.sealedAt!), now)} ago`
                              : `Opens in ${until(now, Date.parse(c.unlockAt!))}`}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )
        )}
      </div>
    </>
  )
}
