import type { CastId } from './types'

/**
 * The cast. Faces are drawn from these parameters rather than from image files,
 * so a character can hold any expression in any panel and the whole set stays
 * in one visual style.
 */
export type Person = {
  id: CastId
  name: string
  /** One line for the teacher, not shown to students. */
  who: string
  skin: string
  hair: string
  hair2: string
  style: 'bob' | 'short' | 'curls' | 'bun' | 'tudung' | 'crop' | 'ponytail' | 'bald'
  top: string
  top2: string
  adult?: boolean
}

export const CAST: Record<CastId, Person> = {
  mei: { id: 'mei', name: 'Mei', who: 'Quiet, notices everything, slow to speak up.', skin: '#f6cba0', hair: '#2b2118', hair2: '#4a3828', style: 'bob', top: '#4f8ae0', top2: '#2f63b4' },
  arun: { id: 'arun', name: 'Arun', who: 'Funny, popular, does not always see where a joke lands.', skin: '#c98a5e', hair: '#1d1510', hair2: '#38281c', style: 'crop', top: '#e8653f', top2: '#b8452a' },
  siti: { id: 'siti', name: 'Siti', who: 'Fair-minded, hates a fuss, will say the awkward thing.', skin: '#e8b588', hair: '#241a12', hair2: '#3c2a1c', style: 'tudung', top: '#3fae8f', top2: '#2a8570' },
  daniel: { id: 'daniel', name: 'Daniel', who: 'New this term. Watching to see how things work here.', skin: '#f2d2b4', hair: '#7a4a22', hair2: '#9c6630', style: 'short', top: '#f2b53f', top2: '#c98f1e' },
  nadia: { id: 'nadia', name: 'Nadia', who: 'Confident, decisive, dislikes being wrong in public.', skin: '#8d5a3a', hair: '#15100c', hair2: '#2c1f16', style: 'curls', top: '#a56ae0', top2: '#7a44b8' },
  ben: { id: 'ben', name: 'Ben', who: 'Goes along with things. Would rather nobody noticed him.', skin: '#f3d9bd', hair: '#c88b3f', hair2: '#e0a85c', style: 'short', top: '#5ec0d8', top2: '#3a95ae' },
  priya: { id: 'priya', name: 'Priya', who: 'Careful with money, careful with people.', skin: '#c9855a', hair: '#1a120c', hair2: '#33241a', style: 'ponytail', top: '#e86a9a', top2: '#c04474' },
  teacher: { id: 'teacher', name: 'Ms Lim', who: 'The adult. Fair, busy, will act if told.', skin: '#edc39a', hair: '#211812', hair2: '#3a2a1e', style: 'bun', top: '#5f6c84', top2: '#424d61', adult: true },
  auntie: { id: 'auntie', name: 'Auntie Rose', who: 'Runs the drinks stall. Sees the whole canteen.', skin: '#d79a68', hair: '#6b6b6b', hair2: '#8f8f8f', style: 'bun', top: '#d8734f', top2: '#ab5338', adult: true },
}

export const personOf = (id: CastId) => CAST[id]
