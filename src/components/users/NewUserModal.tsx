import { useState } from 'react'
import { Modal } from '../Modal'
import { Field } from '../Field'
import { IconCopy } from '../Icons'
import { api, type Invite } from '../../lib/api'
import { defaultPermissions, type Permissions } from '../../lib/permissions'
import { PermissionsEditor } from './PermissionsEditor'

export const inviteLink = () => `${window.location.origin}/invite`

/** The message to send someone: the link (the same for everyone) and their code. */
export function inviteMessage(inv: Invite): string {
  const hi = inv.name ? `Hi ${inv.name.split(' ')[0]}! ` : 'Hi! '
  return `${hi}You're invited to Project Hypeman.\n\n1. Open ${inviteLink()}\n2. Key in your invitation code: ${inv.code}\n3. Set your password, then sign in.`
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className="btn !py-1 text-xs"
      onClick={async () => {
        if (await copyText(text)) {
          setDone(true)
          setTimeout(() => setDone(false), 1400)
        }
      }}
    >
      <IconCopy className="h-3 w-3" />
      {done ? 'Copied' : label}
    </button>
  )
}

const suggestUsername = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24)

/**
 * New user: one named person (name, username, email set here, one code), or a
 * bulk run of blank codes (each person fills in their own details on sign-up).
 * Both start with the permissions chosen below, teaching only by default.
 */
export function NewUserModal({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
  const [kind, setKind] = useState<'single' | 'bulk'>('single')
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [usernameTouched, setUsernameTouched] = useState(false)
  const [email, setEmail] = useState('')
  const [count, setCount] = useState(10)
  const [permissions, setPermissions] = useState<Permissions>(defaultPermissions)
  const [showPerms, setShowPerms] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [made, setMade] = useState<Invite[] | null>(null)

  async function create(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const r =
        kind === 'single'
          ? await api.createInvites({ kind, name: name.trim(), username, email: email.trim(), permissions })
          : await api.createInvites({ kind, count, permissions })
      setMade(r.invites)
      onCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not make the invitation.')
    } finally {
      setBusy(false)
    }
  }

  if (made) {
    const csv = ['code,link', ...made.map((i) => `${i.code},${inviteLink()}`)].join('\n')
    return (
      <Modal title={made.length === 1 ? 'Invitation ready' : `${made.length} invitation codes ready`} eyebrow="New user" onClose={onClose} wide>
        <div className="space-y-4 p-5">
          <div className="panel flex flex-wrap items-center justify-between gap-2 p-3">
            <div className="min-w-0">
              <p className="label">invitation link, the same for everyone</p>
              <p className="mt-1 truncate font-mono text-sm">{inviteLink()}</p>
            </div>
            <CopyButton text={inviteLink()} />
          </div>

          {made.length === 1 ? (
            <div className="space-y-3">
              <div className="um-code-big">{made[0].code}</div>
              <p className="text-center text-sm" style={{ color: 'var(--ink-soft)' }}>
                For <b>{made[0].name}</b> ({made[0].username}, {made[0].email})
              </p>
              <pre className="um-message">{inviteMessage(made[0])}</pre>
              <div className="flex justify-center gap-2">
                <CopyButton text={made[0].code} label="Copy code" />
                <CopyButton text={inviteMessage(made[0])} label="Copy message" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
                Give each person one code. They key it in at the link, then fill in their name, username and email. Each code makes one account.
              </p>
              <div className="um-code-grid">
                {made.map((i) => (
                  <span key={i.code} className="font-mono">{i.code}</span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <CopyButton text={made.map((i) => i.code).join('\n')} label="Copy all codes" />
                <a className="btn !py-1 text-xs" href={`data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`} download={`hypeman-invites-${made[0].batch ?? 'batch'}.csv`}>
                  Download CSV
                </a>
              </div>
            </div>
          )}
          <div className="flex justify-end">
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
      </Modal>
    )
  }

  return (
    <Modal title="Create new user" eyebrow="User management" onClose={onClose} wide>
      <form onSubmit={create} className="space-y-5 p-5">
        <div className="toggle w-full" role="tablist" aria-label="Single user or bulk">
          {(['single', 'bulk'] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={kind === k}
              className="toggle-option"
              style={kind === k ? { background: 'var(--panel-3)', color: 'var(--ink)' } : undefined}
              onClick={() => {
                setKind(k)
                setError(null)
              }}
            >
              {k === 'single' ? 'Single user' : 'Bulk'}
            </button>
          ))}
        </div>

        {kind === 'single' ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="Name" required>
                <input
                  className="field"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (!usernameTouched) setUsername(suggestUsername(e.target.value))
                  }}
                  autoFocus
                  required
                />
              </Field>
            </div>
            <Field label="Username" hint="letters and digits" required>
              <input
                className="field"
                value={username}
                onChange={(e) => {
                  setUsernameTouched(true)
                  setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24))
                }}
                autoCapitalize="none"
                spellCheck={false}
                required
              />
            </Field>
            <Field label="Email" hint="they sign in with this" required>
              <input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoCapitalize="none" spellCheck={false} required />
            </Field>
          </div>
        ) : (
          <div className="space-y-2">
            <Field label="How many codes" hint="1 to 100">
              <input className="field max-w-[8rem]" type="number" min={1} max={100} value={count} onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))} />
            </Field>
            <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>
              Each code is unique and makes one account. The people you give them to fill in their own name, username and email when they sign up.
            </p>
          </div>
        )}

        <div>
          <button type="button" className="label underline" onClick={() => setShowPerms((v) => !v)}>
            {showPerms ? 'hide' : 'set'} starting permissions · {permissions.modes.teaching && !permissions.modes.running && !permissions.modes.personal ? 'teaching only' : 'custom'}
          </button>
          {showPerms && (
            <div className="mt-3">
              <PermissionsEditor value={permissions} onChange={setPermissions} />
            </div>
          )}
        </div>

        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Making…' : kind === 'single' ? 'Generate invitation' : `Generate ${count} code${count === 1 ? '' : 's'}`}
          </button>
        </div>
      </form>
    </Modal>
  )
}
