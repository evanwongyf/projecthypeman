import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

/** Which side of Hypeman is in front. Each mode has its own pages and nav. */
export type ProfileMode = 'teaching' | 'running' | 'personal' | 'finance' | 'navigation' | 'play'

export const PROFILE_MODES: { id: ProfileMode; label: string; hint: string; home: string }[] = [
  { id: 'teaching', label: 'Teaching', hint: 'Students, classes, homework and points', home: '/students' },
  { id: 'running', label: 'Running', hint: 'Log runs, track distance and pace', home: '/running' },
  { id: 'personal', label: 'Personal', hint: 'Your archive, time capsules and typewritten reflections', home: '/personal/archive' },
  { id: 'finance', label: 'Finance', hint: 'What comes in, what goes out, and your profit', home: '/finance' },
  { id: 'navigation', label: 'Navigation', hint: 'Compass, protractor, pacing and the data sheet', home: '/navigation' },
  { id: 'play', label: 'Play', hint: 'Games: cook a dish in the Culinary Studio', home: '/play/culinary-studio' },
]

const STORAGE_KEY = 'hypeman.profile.mode'

function readMode(): ProfileMode {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'running' || v === 'personal' || v === 'finance' || v === 'navigation' || v === 'play' ? v : 'teaching'
  } catch {
    return 'teaching'
  }
}

type ProfileContextValue = { mode: ProfileMode; setMode: (mode: ProfileMode) => void }

const ProfileContext = createContext<ProfileContextValue | null>(null)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ProfileMode>(() => (typeof window === 'undefined' ? 'teaching' : readMode()))

  const setMode = useCallback((next: ProfileMode) => {
    setModeState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* blocked storage, the mode just won't survive a reload */
    }
  }, [])

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode])
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
