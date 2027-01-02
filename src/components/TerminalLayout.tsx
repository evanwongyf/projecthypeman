import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth-context'
import { useData } from '../lib/data-context'
import { ConfirmModal } from './ConfirmModal'
import { Logo } from './Logo'
import { IconArchive, IconBook, IconCapsule, IconTypewriter, IconChat, IconCompass, IconPace, IconProtractor, IconSheet, IconTarget, IconPot, IconCoins, IconIncome, IconReceipt, IconRepeat, IconClock, IconNote, IconPhone, IconClass, IconHomework, IconFolder, IconScan, IconLab, IconLessons, IconLogout, IconRoster, IconRun, IconSettings, IconStar, IconUsers } from './Icons'
import { TabsProvider, useTabs } from '../lib/tabs-context'
import { ModeSwitcher } from './profile/ModeSwitcher'
import { TabBar } from './tabs/TabBar'
import { PathBar } from './tabs/PathBar'
import { TabPane } from './tabs/TabPane'
import { PROFILE_MODES } from '../lib/profile-context'
import { canUse, moduleForPath } from '../lib/permissions'
import { useNow } from '../lib/useNow'
import { dueFollowUps } from '../pages/ContactLogPage'

const NAV = {
  teaching: [
    { to: '/students', label: 'Students', Icon: IconRoster },
    { to: '/classes', label: 'Classes', Icon: IconClass },
    { to: '/worksheets', label: 'Worksheet Studio', Icon: IconHomework },
    { to: '/references', label: 'References', Icon: IconScan },
    { to: '/additionals', label: 'Additionals', Icon: IconStar },
    { to: '/drive', label: 'Drive', Icon: IconFolder },
    { to: '/lessons', label: 'Lessons', Icon: IconLessons },
    { to: '/archive', label: 'Archive', Icon: IconBook },
    { to: '/settings', label: 'Settings', Icon: IconSettings },
  ],
  personal: [
    { to: '/personal/archive', label: 'Archive', Icon: IconBook },
    { to: '/personal/time-capsule', label: 'Time Capsules', Icon: IconCapsule },
    { to: '/personal/reflections', label: 'Reflections', Icon: IconTypewriter },
    { to: '/settings', label: 'Settings', Icon: IconSettings },
  ],
  finance: [
    { to: '/finance', label: 'Tracker', Icon: IconCoins, end: true },
    { to: '/finance/spending', label: 'Spending', Icon: IconReceipt },
    { to: '/finance/income', label: 'Income', Icon: IconIncome },
    { to: '/finance/subscriptions', label: 'Subscriptions', Icon: IconRepeat },
    { to: '/finance/archive', label: 'Archive', Icon: IconArchive },
    { to: '/settings', label: 'Settings', Icon: IconSettings },
  ],
  navigation: [
    { to: '/navigation', label: 'Compass', Icon: IconCompass, end: true },
    { to: '/navigation/protractor', label: 'Protractor', Icon: IconProtractor },
    { to: '/navigation/pacing', label: 'Pacing', Icon: IconPace },
    { to: '/navigation/drills', label: 'Drills', Icon: IconTarget },
    { to: '/navigation/data-sheets', label: 'Data Sheets', Icon: IconSheet },
    { to: '/settings', label: 'Settings', Icon: IconSettings },
  ],
  play: [
    { to: '/play/culinary-studio', label: 'Culinary Studio', Icon: IconPot },
    { to: '/settings', label: 'Settings', Icon: IconSettings },
  ],
  running: [
    { to: '/running', label: 'Runs', Icon: IconRun, end: true },
    { to: '/running/race-lab', label: 'Race Lab', Icon: IconLab },
    { to: '/running/archive', label: 'Archive', Icon: IconArchive },
    { to: '/settings', label: 'Settings', Icon: IconSettings },
  ],
}

/** The Admin group sits at the foot of every mode's rail, for the admin account only. */
const ADMIN_LINKS = [
  { to: '/admin/users', label: 'Users', Icon: IconUsers, adminOnly: true },
  { to: '/admin/remarks', label: 'Remarks Studio', Icon: IconNote, adminOnly: true },
]

/** Teaching tools in the Admin group, for every teacher. */
const TEACHER_ADMIN_LINKS = [
  { to: '/admin/contact-log', label: 'Contact Log', Icon: IconPhone },
  { to: '/admin/message-wizard', label: 'Message Wizard', Icon: IconChat },
  { to: '/admin/timetable', label: 'Timetable', Icon: IconClock },
]

/** The terminal: rail on the left, tabs and their pages on the right. */
export function TerminalLayout() {
  return (
    <TabsProvider>
      <Shell />
    </TabsProvider>
  )
}

function Shell() {
  const { user, logout } = useAuth()
  const { error, data } = useData()
  const navigate = useNavigate()
  const [signingOut, setSigningOut] = useState(false)
  const [confirmingOut, setConfirmingOut] = useState(false)
  const { mode, open, switchMode } = useTabs()
  const isAdmin = user?.role === 'admin'
  const perms = user?.permissions

  // Only the modules this account may use; the admin also gets the Admin group.
  const nav = NAV[mode].filter(({ to }) => {
    const m = moduleForPath(to)
    return !m || !perms || canUse(perms, m)
  })

  // The Admin group: the contact log and message wizard for teaching, user tools for the admin account.
  const now = useNow()
  const followUps = dueFollowUps(data.contactLogs, now).length
  const admin = [
    ...(mode === 'teaching' ? TEACHER_ADMIN_LINKS.filter(({ to }) => !perms || canUse(perms, moduleForPath(to)!)) : []),
    ...(isAdmin ? ADMIN_LINKS : []),
  ].map((l) => (l.to === '/admin/contact-log' && followUps ? { ...l, badge: followUps } : l))

  // A mode switched off for this account moves it to one it has.
  useEffect(() => {
    if (!perms || perms.modes[mode]) return
    const next = PROFILE_MODES.find((m) => perms.modes[m.id])
    if (next) switchMode(next.id)
  }, [perms, mode, switchMode])

  // Ctrl/Cmd-click or middle-click opens the page in a new tab, as in a browser.
  const link = ({ to, label, Icon, badge, ...rest }: { to: string; label: string; Icon: (p: { className?: string }) => ReactNode; end?: boolean; badge?: number }) => (
    <NavLink
      key={to}
      to={to}
      end={'end' in rest ? Boolean(rest.end) : undefined}
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault()
          open(to)
        }
      }}
      onAuxClick={(e) => {
        if (e.button === 1) {
          e.preventDefault()
          open(to)
        }
      }}
      className={({ isActive }) =>
        `flex items-center gap-2.5 border px-3 py-2 font-mono text-[11px] font-medium tracking-[0.1em] uppercase whitespace-nowrap transition-colors ${
          isActive ? '' : 'border-transparent'
        }`
      }
      style={({ isActive }) => ({
        background: isActive ? 'var(--panel-3)' : 'transparent',
        borderColor: isActive ? 'var(--line)' : 'transparent',
        color: isActive ? 'var(--ink)' : 'var(--ink-soft)',
      })}
    >
      <Icon />
      {label}
      {badge ? <span className="rail-badge" title={`${badge} follow-up ${badge === 1 ? 'reminder' : 'reminders'}`}>{badge}</span> : null}
    </NavLink>
  )

  async function signOut() {
    setSigningOut(true)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex min-h-full flex-1 flex-col lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* ---- rail ---- */}
      <aside
        className="rail flex shrink-0 flex-col border-b lg:h-screen lg:w-60 lg:border-r lg:border-b-0 lg:sticky lg:top-0"
        style={{ borderColor: 'var(--line)', background: 'var(--panel)' }}
      >
        <div className="flex items-center justify-between gap-3 border-b px-5 py-4 hairline">
          <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2.5 lg:flex-col lg:items-start">
            <Logo className="text-base" />
            <ModeSwitcher />
          </div>
          <button
            type="button"
            className="btn btn-delete !px-2 lg:!hidden"
            onClick={() => setConfirmingOut(true)}
            disabled={signingOut}
            aria-label="Sign out"
          >
            <IconLogout />
          </button>
        </div>

        <nav className="flex gap-1 overflow-x-auto p-3 lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto">
          {nav.map(link)}
          {admin.length > 0 && (
            <>
              <p className="label rail-group">Admin</p>
              {admin.map(link)}
            </>
          )}
        </nav>

        <div className="mt-auto hidden shrink-0 border-t p-5 lg:block hairline">
          <div>
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="label mt-0.5 truncate">{user?.username}</p>
            <button type="button" className="btn btn-delete mt-3 w-full justify-center" onClick={() => setConfirmingOut(true)} disabled={signingOut}>
              <IconLogout />
              {signingOut ? 'Signing out' : 'Sign out'}
            </button>
          </div>
        </div>
      </aside>
      {confirmingOut && (
        <ConfirmModal
          title="Sign out?"
          body="You will need your username and password to sign back in. Anything you have saved stays saved."
          confirmLabel="Sign out"
          icon={<IconLogout />}
          onConfirm={signOut}
          onClose={() => setConfirmingOut(false)}
        />
      )}

      {/* ---- content ---- */}
      <main id="workspace" className="min-w-0 flex-1 lg:overflow-y-auto">
        {error && (
          <div
            className="border-b px-5 py-3 font-mono text-xs sm:px-8"
            style={{ borderColor: 'var(--overdue)', background: 'var(--overdue-dim)', color: 'var(--overdue)' }}
          >
            {error}
          </div>
        )}
        <Workspace />
      </main>
    </div>
  )
}


/** The tab strip and every mounted tab's page; only the one in front is visible. */
function Workspace() {
  const { state, mode, activeTab, mounted } = useTabs()
  // Bumped when a draft changes, so the tab strip's unsaved dots stay current.
  const [, setTick] = useState(0)
  const bump = useCallback(() => setTick((n) => n + 1), [])

  return (
    <>
      <div className="sticky top-0 z-30">
        <TabBar />
        <PathBar />
      </div>
      {(Object.keys(state) as (keyof typeof state)[]).flatMap((m) =>
        state[m].tabs
          .filter((t) => mounted.has(t.id))
          .map((t) => <TabPane key={t.id} tab={t} visible={m === mode && t.id === activeTab?.id} onDraftChange={bump} />)
      )}
    </>
  )
}
