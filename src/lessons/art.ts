import { useSyncExternalStore } from 'react'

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
  { id: 'cartoon', label: 'Cartoon', hint: 'Smooth vector art and Inter type' },
]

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
