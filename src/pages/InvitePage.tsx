import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, type InviteView } from '../lib/api'
import { Field } from '../components/Field'
import { Logo } from '../components/Logo'
import { InviteChef, UNLOCK_MS } from '../components/invite/InviteChef'

type Step = 'code' | 'details' | 'password' | 'done'

const MIN_PASSWORD = 8

/** Shows a code as XXXX-XXXX while it is typed, whatever spacing or case was used. */
function formatCode(raw: string): string {
  const s = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8)
  return s.length > 4 ? `${s.slice(0, 4)}-${s.slice(4)}` : s
}

/** A username from a name: lower case letters and digits only. */
const suggestUsername = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24)

/**
 * The page every invitation link opens (always /invite). The chef waits while
 * the code is checked; a single invitation already knows who it is for, a bulk
 * one asks for name, username and email; then a password; then the chef opens
 * the treasure chest and the door, and Proceed goes to sign in.
 */
export function InvitePage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('code')
  const [code, setCode] = useState('')
  const [invite, setInvite] = useState<InviteView | null>(null)
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [usernameTouched, setUsernameTouched] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [shake, setShake] = useState(0)
  const [busy, setBusy] = useState(false)
  const [canProceed, setCanProceed] = useState(false)
  const [welcomeName, setWelcomeName] = useState('')

  useEffect(() => {
    if (step !== 'done') return
    const t = setTimeout(() => setCanProceed(true), UNLOCK_MS)
    return () => clearTimeout(t)
  }, [step])

  function fail(message: string) {
    setError(message)
    setShake((n) => n + 1)
  }

  async function checkCode(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const r = await api.verifyInvite(code)
      setInvite(r.invite)
      if (r.invite.kind === 'single') {
        setName(r.invite.name)
        setUsername(r.invite.username)
        setEmail(r.invite.email)
        setStep('password')
      } else setStep('details')
    } catch (err) {
      fail(err instanceof Error ? err.message : 'Could not check that code.')
    } finally {
      setBusy(false)
    }
  }

  function saveDetails(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (!name.trim()) return fail('Enter your name.')
    if (!/^[a-z0-9]{3,24}$/.test(username)) return fail('A username is 3 to 24 lower-case letters or digits.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return fail('Enter a valid email address.')
    setStep('password')
  }

  async function register(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (password.length < MIN_PASSWORD) return fail(`Use a password of at least ${MIN_PASSWORD} characters.`)
    if (password !== confirm) return fail('The two passwords don’t match.')
    setBusy(true)
    try {
      const r = await api.registerInvite({ code, name: name.trim(), username, email: email.trim(), password })
      setWelcomeName(r.name)
      setStep('done')
    } catch (err) {
      fail(err instanceof Error ? err.message : 'Could not make your account.')
    } finally {
      setBusy(false)
    }
  }

  const match = confirm.length > 0 && password === confirm

  return (
    <div className="invite-page grid-field flex flex-1 items-center justify-center p-5">
      <div className="invite-backdrop" aria-hidden="true" />
      <div key={shake} className={`invite-card panel ${shake ? 'invite-shake' : ''} ${step === 'done' ? 'invite-card-wide' : ''}`} role="dialog" aria-modal="true" aria-label="Your invitation to Project Hypeman">
        <div className="flex items-center justify-between gap-3 border-b px-5 py-3 hairline">
          <Logo className="text-sm" />
          {step !== 'done' && (
            <ol className="invite-steps" aria-label="Steps">
              {(invite?.kind === 'bulk' ? ['code', 'details', 'password'] : ['code', 'password']).map((s, i) => (
                <li key={s} data-on={s === step} data-done={(['code', 'details', 'password'] as Step[]).indexOf(step) > (['code', 'details', 'password'] as Step[]).indexOf(s as Step)}>
                  {i + 1}
                </li>
              ))}
            </ol>
          )}
        </div>

        {step === 'done' ? (
          <div className="p-5">
            <InviteChef scene="unlock">
              <p className="invite-welcome">
                Welcome to Project Hypeman{welcomeName ? `, ${welcomeName.split(' ')[0]}` : ''}!
              </p>
            </InviteChef>
            <div className="mt-4 flex min-h-[2.75rem] justify-center">
              {canProceed ? (
                <button type="button" className="btn btn-primary invite-proceed" onClick={() => navigate(`/login?email=${encodeURIComponent(email.trim())}`, { replace: true })} autoFocus>
                  Proceed
                </button>
              ) : (
                <button type="button" className="btn btn-ghost text-xs" onClick={() => setCanProceed(true)}>
                  skip
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="p-5">
            <div className="invite-chef">
              <InviteChef scene="waiting" />
            </div>

            {step === 'code' && (
              <form onSubmit={checkCode} className="space-y-4">
                <div className="text-center">
                  <h1 className="text-lg font-semibold tracking-tight">You’re invited!</h1>
                  <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
                    Key in the invitation code you were given. The chef has been keeping the pot warm.
                  </p>
                </div>
                <Field label="Invitation code">
                  <input
                    className="field invite-code-input"
                    value={code}
                    onChange={(e) => setCode(formatCode(e.target.value))}
                    placeholder="XXXX-XXXX"
                    autoCapitalize="characters"
                    autoComplete="off"
                    spellCheck={false}
                    autoFocus
                    required
                  />
                </Field>
                {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
                <button type="submit" className="btn btn-primary w-full" disabled={busy || code.replace('-', '').length !== 8}>
                  {busy ? 'Checking…' : 'Check my code'}
                </button>
              </form>
            )}

            {step === 'details' && (
              <form onSubmit={saveDetails} className="space-y-4">
                <div className="text-center">
                  <h1 className="text-lg font-semibold tracking-tight">That code works!</h1>
                  <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>Tell the chef who you are.</p>
                </div>
                <Field label="Your name" required>
                  <input
                    className="field"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (!usernameTouched) setUsername(suggestUsername(e.target.value))
                    }}
                    autoComplete="name"
                    autoFocus
                    required
                  />
                </Field>
                <Field label="Username" hint="letters and digits" required>
                  <input
                    className="field"
                    value={username}
                    onChange={(e) => {
                      setUsernameTouched(true)
                      setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24))
                    }}
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                  />
                </Field>
                <Field label="Email" hint="you’ll sign in with this" required>
                  <input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" autoCapitalize="none" spellCheck={false} required />
                </Field>
                {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
                <div className="flex gap-2">
                  <button type="button" className="btn" onClick={() => { setStep('code'); setError(null) }}>
                    Back
                  </button>
                  <button type="submit" className="btn btn-primary flex-1">Next</button>
                </div>
              </form>
            )}

            {step === 'password' && (
              <form onSubmit={register} className="space-y-4">
                <div className="text-center">
                  <h1 className="text-lg font-semibold tracking-tight">Hi {name.split(' ')[0] || 'there'}!</h1>
                  <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
                    Your username is <b className="font-mono">{username}</b> and you’ll sign in with <b>{email}</b>. Pick a password to finish.
                  </p>
                </div>
                {/* lets password managers save the pair */}
                <input type="hidden" name="username" value={email} autoComplete="username" readOnly />
                <Field label="Password" hint={`at least ${MIN_PASSWORD} characters`} required>
                  <input className="field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" autoFocus required />
                </Field>
                <Field label="Confirm password" required>
                  <input className="field" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" required />
                </Field>
                {confirm.length > 0 && (
                  <p className="font-mono text-xs" style={{ color: match ? 'var(--collected)' : 'var(--ink-faint)' }}>
                    {match ? '✓ passwords match' : 'passwords don’t match yet'}
                  </p>
                )}
                {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
                <div className="flex gap-2">
                  <button type="button" className="btn" onClick={() => { setStep(invite?.kind === 'bulk' ? 'details' : 'code'); setError(null) }}>
                    Back
                  </button>
                  <button type="submit" className="btn btn-primary flex-1" disabled={busy}>
                    {busy ? 'Making your account…' : 'Create my account'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
