import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Fact, FactRow } from '../components/Facts'
import { PageHeader } from '../components/PageHeader'
import { ConfirmModal } from '../components/ConfirmModal'
import { IconCopy, IconPlus, IconUsers } from '../components/Icons'
import { useAuth } from '../lib/auth-context'
import { api, type AdminUser, type Invite } from '../lib/api'
import type { Permissions } from '../lib/permissions'
import { PermissionsEditor, Switch, permissionSummary } from '../components/users/PermissionsEditor'
import { NewUserModal, copyText, inviteLink, inviteMessage } from '../components/users/NewUserModal'
import { userCode } from '../lib/codes'

const when = (iso?: string) =>
  iso ? new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : ''

const STATUS_LABEL: Record<Invite['status'], string> = { pending: 'Not opened', opened: 'Code checked', registered: 'Registered', revoked: 'Revoked' }

type Filter = 'all' | 'open' | 'registered' | 'revoked'

/**
 * User management, for the admin account: every account and its permissions,
 * every invitation and what has happened to it, and New user.
 */
export function UsersPage() {
  const { user } = useAuth()
  const [params, setParams] = useSearchParams()
  const [users, setUsers] = useState<AdminUser[]>([])
  const [invites, setInvites] = useState<Invite[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [revoking, setRevoking] = useState<Invite | null>(null)
  const [linkCopied, setLinkCopied] = useState(false)

  const load = useCallback(async () => {
    try {
      const r = await api.adminUsers()
      setUsers(r.users)
      setInvites(r.invites)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load users.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const shown = useMemo(
    () =>
      invites.filter((i) =>
        filter === 'all' ? true : filter === 'open' ? i.status === 'pending' || i.status === 'opened' : i.status === filter
      ),
    [invites, filter]
  )
  const counts = useMemo(
    () => ({
      all: invites.length,
      open: invites.filter((i) => i.status === 'pending' || i.status === 'opened').length,
      registered: invites.filter((i) => i.status === 'registered').length,
      revoked: invites.filter((i) => i.status === 'revoked').length,
    }),
    [invites]
  )

  async function saveUser(u: AdminUser, patch: { permissions?: Permissions; disabled?: boolean }) {
    // Show the change at once; put it back if the server refuses.
    setUsers((all) => all.map((x) => (x.username === u.username ? { ...x, ...patch } : x)))
    try {
      const r = await api.updateUser(u.username, patch)
      setUsers((all) => all.map((x) => (x.username === u.username ? r.user : x)))
    } catch (err) {
      setUsers((all) => all.map((x) => (x.username === u.username ? u : x)))
      setError(err instanceof Error ? err.message : 'Could not save.')
    }
  }

  async function saveInvitePerms(inv: Invite, permissions: Permissions) {
    setInvites((all) => all.map((x) => (x.code === inv.code ? { ...x, permissions } : x)))
    try {
      const r = await api.updateInvite(inv.code, { permissions })
      setInvites((all) => all.map((x) => (x.code === inv.code ? r.invite : x)))
    } catch (err) {
      setInvites((all) => all.map((x) => (x.code === inv.code ? inv : x)))
      setError(err instanceof Error ? err.message : 'Could not save.')
    }
  }

  async function revoke(inv: Invite) {
    const r = await api.updateInvite(inv.code, { action: 'revoke' })
    setInvites((all) => all.map((x) => (x.code === inv.code ? r.invite : x)))
    setRevoking(null)
  }

  const invitesTab = params.get('tab') === 'invitations'
  const setTab = (t: 'users' | 'invitations') => setParams(t === 'invitations' ? { tab: 'invitations' } : {}, { replace: true })

  if (user?.role !== 'admin') {
    return (
      <div className="p-8">
        <p className="label">admin only</p>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Users"
        meta={
          <FactRow>
            <Fact label="accounts">{users.length}</Fact>
            <Fact label="active">{users.filter((u) => !u.disabled).length}</Fact>
            <Fact label="open invitations">{counts.open}</Fact>
            <Fact label="registered">{counts.registered}</Fact>
          </FactRow>
        }
        actions={
          <button type="button" className="btn btn-primary" onClick={() => setCreating(true)}>
            <IconPlus />
            New user
          </button>
        }
      />

      <div className="px-5 pt-5 sm:px-8">
        <div className="seg" role="tablist">
          <button type="button" role="tab" aria-selected={!invitesTab} className={invitesTab ? '' : 'on'} onClick={() => setTab('users')}>
            Users · {users.length}
          </button>
          <button type="button" role="tab" aria-selected={invitesTab} className={invitesTab ? 'on' : ''} onClick={() => setTab('invitations')}>
            Invitations · {invites.length}
          </button>
        </div>
      </div>

      <div className="space-y-8 px-5 py-6 sm:px-8">
        {error && (
          <p className="panel p-3 font-mono text-xs" style={{ borderColor: 'var(--overdue)', color: 'var(--overdue)' }}>
            {error}
          </p>
        )}

        {invitesTab && (
          <section className="panel flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="label">invitation link, the same for everyone</p>
            <p className="mt-1 truncate font-mono text-sm">{inviteLink()}</p>
          </div>
          <button
            type="button"
            className="btn"
            onClick={async () => {
              if (await copyText(inviteLink())) {
                setLinkCopied(true)
                setTimeout(() => setLinkCopied(false), 1400)
              }
            }}
          >
            <IconCopy className="h-3.5 w-3.5" />
            {linkCopied ? 'Copied' : 'Copy link'}
          </button>
          </section>
        )}

        {/* ---- accounts ---- */}
        {!invitesTab && (
        <section>
          <h2 className="label mb-3">accounts</h2>
          {loading ? (
            <p className="label">loading…</p>
          ) : (
            <div className="grid gap-3 xl:grid-cols-2">
              {users.map((u) => (
                <AccountCard key={u.username} u={u} invite={invites.find((i) => i.code === u.inviteCode)} onSave={(patch) => saveUser(u, patch)} />
              ))}
            </div>
          )}
        </section>
        )}

        {/* ---- invitations ---- */}
        {invitesTab && (
        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="label">invitations</h2>
            <div className="toggle" role="tablist" aria-label="Filter invitations">
              {(['all', 'open', 'registered', 'revoked'] as Filter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  className="toggle-option !px-3"
                  style={filter === f ? { background: 'var(--panel-3)', color: 'var(--ink)' } : undefined}
                  onClick={() => setFilter(f)}
                >
                  {f} {counts[f]}
                </button>
              ))}
            </div>
          </div>
          {!loading && shown.length === 0 && (
            <div className="panel p-6 text-center">
              <IconUsers className="mx-auto h-6 w-6" />
              <p className="mt-2 text-sm" style={{ color: 'var(--ink-soft)' }}>
                {invites.length === 0 ? 'No invitations yet. New user makes one.' : 'Nothing here.'}
              </p>
            </div>
          )}
          <div className="space-y-2">
            {shown.map((inv) => (
              <InviteRow key={inv.code} inv={inv} onRevoke={() => setRevoking(inv)} onPerms={(p) => saveInvitePerms(inv, p)} />
            ))}
          </div>
        </section>
        )}
      </div>

      {creating && <NewUserModal onClose={() => setCreating(false)} onCreated={load} />}
      {revoking && (
        <ConfirmModal
          title={`Revoke ${revoking.code}?`}
          body="The code stops working at once and can never be used or issued again."
          confirmLabel="Revoke"
          onConfirm={() => revoke(revoking)}
          onClose={() => setRevoking(null)}
        />
      )}
    </div>
  )
}

function AccountCard({ u, invite, onSave }: { u: AdminUser; invite?: Invite; onSave: (patch: { permissions?: Permissions; disabled?: boolean }) => void }) {
  const [open, setOpen] = useState(false)
  const admin = u.role === 'admin'
  return (
    <article className="panel p-4" style={u.disabled ? { opacity: 0.6 } : undefined}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-medium">
            {u.name} {admin && <span className="lib-chip hot ml-1">admin</span>}
            {u.disabled && <span className="lib-chip bad ml-1">disabled</span>}
          </p>
          <p className="label mt-1 normal-case">
            {u.username} · {u.email} · <span className="mono">{userCode(u.username)}</span>
          </p>
          <p className="mt-1 text-xs" style={{ color: 'var(--ink-faint)' }}>
            joined {when(u.createdAt)}
            {u.inviteCode && ` · code ${u.inviteCode}`}
            {invite?.kind === 'bulk' && ' (bulk)'}
          </p>
        </div>
        {!admin && (
          <label className="flex items-center gap-2 text-xs" style={{ color: 'var(--ink-soft)' }}>
            {u.disabled ? 'off' : 'active'}
            <Switch on={!u.disabled} onChange={(on) => onSave({ disabled: !on })} label={`${u.name} can sign in`} />
          </label>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 hairline">
        <p className="text-xs" style={{ color: 'var(--ink-soft)' }}>
          {admin ? 'Full access to everything' : permissionSummary(u.permissions)}
        </p>
        {!admin && (
          <button type="button" className="btn !py-1 text-xs" onClick={() => setOpen((v) => !v)}>
            {open ? 'Done' : 'Permissions'}
          </button>
        )}
      </div>
      {open && !admin && (
        <div className="mt-3">
          <PermissionsEditor value={u.permissions} onChange={(p) => onSave({ permissions: p })} />
        </div>
      )}
    </article>
  )
}

function InviteRow({ inv, onRevoke, onPerms }: { inv: Invite; onRevoke: () => void; onPerms: (p: Permissions) => void }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const live = inv.status === 'pending' || inv.status === 'opened'
  const copy = async (what: string, text: string) => {
    if (await copyText(text)) {
      setCopied(what)
      setTimeout(() => setCopied(null), 1400)
    }
  }
  const steps: { label: string; at?: string; done: boolean }[] = [
    { label: 'Generated', at: inv.createdAt, done: true },
    { label: 'Code checked', at: inv.openedAt, done: !!inv.openedAt },
    { label: inv.status === 'revoked' ? 'Revoked' : 'Registered', at: inv.status === 'revoked' ? inv.events.find((e) => e.type === 'revoked')?.at : inv.registeredAt, done: inv.status === 'registered' || inv.status === 'revoked' },
  ]
  return (
    <article className="panel p-4" data-status={inv.status}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="um-code">{inv.code}</span>
            <span className={`um-status um-status-${inv.status}`}>{STATUS_LABEL[inv.status]}</span>
            <span className="lib-chip">{inv.kind === 'single' ? 'single' : `bulk · ${inv.batch}`}</span>
          </div>
          <p className="mt-1.5 text-sm">
            {inv.name ? (
              <>
                {inv.name} <span style={{ color: 'var(--ink-faint)' }}>· {inv.username} · {inv.email}</span>
              </>
            ) : (
              <span style={{ color: 'var(--ink-faint)' }}>Anyone with the code: they fill in their own details</span>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {live && (
            <>
              <button type="button" className="btn !py-1 text-xs" onClick={() => copy('code', inv.code)}>
                {copied === 'code' ? 'Copied' : 'Copy code'}
              </button>
              <button type="button" className="btn !py-1 text-xs" onClick={() => copy('msg', inviteMessage(inv))}>
                {copied === 'msg' ? 'Copied' : 'Copy message'}
              </button>
              <button type="button" className="btn !py-1 text-xs" onClick={() => setOpen((v) => !v)}>
                {open ? 'Done' : 'Permissions'}
              </button>
              <button type="button" className="btn btn-delete !py-1 text-xs" onClick={onRevoke}>
                Revoke
              </button>
            </>
          )}
        </div>
      </div>

      {/* timeline: generated, code checked, registered (or revoked) */}
      <ol className="um-timeline mt-3">
        {steps.map((s) => (
          <li key={s.label} data-done={s.done} data-bad={s.label === 'Revoked'}>
            <span className="um-dot" />
            <span className="font-mono text-[10px] tracking-[0.08em] uppercase">{s.label}</span>
            <span className="text-xs" style={{ color: 'var(--ink-faint)' }}>{s.at ? when(s.at) : '—'}</span>
          </li>
        ))}
      </ol>
      {inv.status === 'registered' && inv.registeredUsername && (
        <p className="mt-2 text-xs" style={{ color: 'var(--ink-soft)' }}>
          Became the account <b className="font-mono">{inv.registeredUsername}</b>
        </p>
      )}
      <p className="mt-2 text-xs" style={{ color: 'var(--ink-faint)' }}>
        Starts with: {permissionSummary(inv.permissions)}
      </p>
      {open && live && (
        <div className="mt-3">
          <PermissionsEditor value={inv.permissions} onChange={onPerms} />
        </div>
      )}
    </article>
  )
}
