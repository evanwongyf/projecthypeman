import { useEffect, useSyncExternalStore } from 'react'

/**
 * Which set of lesson assets to draw: the original 8-bit pixel art, or the
 * cartoon set (smooth vector shapes and Inter type).
 *
 * The choice is one value for the whole app, held here rather than in a React
 * context so that `Sprite` can read it wherever it is drawn -- deck slides,
 * chapter covers, the toolkit -- without a provider having to wrap each of
 * them. Components subscribe with `useArtStyle()`.
 */
export type ArtStyle = 'retro' | 'cartoon'

export const ART_STYLES: { id: ArtStyle; label: string; hint: string }[] = [
  { id: 'retro', label: 'Retro', hint: '8-bit pixel art and arcade type' },
  { id: 'cartoon', label: 'Cartoon', hint: 'Smooth vector art, Inter and IBM Plex Mono' },
]

/* The face each set is typeset in. Cartoon is the Neue pairing: Inter for the
   words, IBM Plex Mono for the labels stamped on them. */
const FONTS: Record<ArtStyle, string> = {
  retro: 'https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Press+Start+2P&display=swap',
  cartoon:
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap',
}

/**
 * Pull in the faces the chosen asset set is typeset in. Both sets can end up
 * loaded in a visit, which is the point: switching sets mid-lesson should not
 * leave the slide in a fallback face while a stylesheet downloads. Pages that
 * are always drawn in one set name it, rather than following the toggle.
 */
export function useLessonFonts(only?: ArtStyle) {
  const chosen = useArtStyle()
  const art = only ?? chosen
  useEffect(() => {
    if (document.querySelector(`link[data-lessons-font='${art}']`)) return
    const l = document.createElement('link')
    l.rel = 'stylesheet'
    l.href = FONTS[art]
    l.dataset.lessonsFont = art
    document.head.appendChild(l)
  }, [art])
}

const KEY = 'hypeman.lessons.art.v1'

function read(): ArtStyle {
  try {
    return localStorage.getItem(KEY) === 'cartoon' ? 'cartoon' : 'retro'
  } catch {
    return 'retro'
  }
}

let current: ArtStyle = typeof window === 'undefined' ? 'retro' : read()
const listeners = new Set<() => void>()

/**
 * The style also lands on <html> as `data-lx-art`, which is how `lessons.css`
 * re-skins the stage (type, panels, scenery) without any component knowing.
 */
function paint() {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.lxArt = current
}

paint()

export function artStyle(): ArtStyle {
  return current
}

export function setArtStyle(next: ArtStyle) {
  if (next === current) return
  current = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    /* blocked storage, the choice just won't survive a reload */
  }
  paint()
  for (const fn of listeners) fn()
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function useArtStyle(): ArtStyle {
  return useSyncExternalStore(subscribe, artStyle, () => 'retro' as ArtStyle)
}
