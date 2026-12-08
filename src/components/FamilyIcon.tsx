/**
 * Pixel people for a student's contacts, one per relation. Grandparents are
 * grey-haired, siblings are drawn smaller (younger), and a guardian is a plain
 * black figure with no gender.
 */

export const RELATIONS = ['mother', 'father', 'grandmother', 'grandfather', 'sister', 'brother', 'guardian'] as const
export type Relation = (typeof RELATIONS)[number]

export const RELATION_LABEL: Record<Relation, string> = {
  mother: 'Mother',
  father: 'Father',
  grandmother: 'Grandmother',
  grandfather: 'Grandfather',
  sister: 'Sister',
  brother: 'Brother',
  guardian: 'Guardian',
}

/** Old contacts were typed freely; read them as the nearest relation. */
export function relationOf(text?: string): Relation {
  const t = (text ?? '').toLowerCase()
  if (/grand(mother|ma)|\bnai\b|ah ma|\bpo po\b/.test(t)) return 'grandmother'
  if (/grand(father|pa)|ah gong|\bye ye\b/.test(t)) return 'grandfather'
  if (/mother|\bmum|\bmom|\bma\b|mummy/.test(t)) return 'mother'
  if (/father|\bdad|\bpa\b|daddy/.test(t)) return 'father'
  if (/sister|\bsis\b/.test(t)) return 'sister'
  if (/brother|\bbro\b/.test(t)) return 'brother'
  return 'guardian'
}

const SKIN = '#f2c9a0'
const EYE = '#1d1d1d'
const MOUTH = '#d9534f'
const HAIR = '#3b2a1f'
const GREY = '#b9b9b9'

const ART: Record<Relation, { colours: Record<string, string>; rows: string[] }> = {
  mother: {
    colours: { k: HAIR, s: SKIN, e: EYE, m: MOUTH, p: '#ec6fa8' },
    rows: ['..kkkkkk..', '.kkkkkkkk.', '.kssssssk.', '.ksessesk.', '.kssssssk.', '.kssmmssk.', '.kk.ss.kk.', '..pppppp..', '.pppppppp.', '.pppppppp.'],
  },
  father: {
    colours: { k: HAIR, s: SKIN, e: EYE, m: MOUTH, b: '#3d7bd9', w: '#ffffff' },
    rows: ['..kkkkkk..', '.kkkkkkkk.', '.kssssssk.', '..sesses..', '..ssssss..', '..ssmmss..', '....ss....', '..bbbbbb..', '.bbbwwbbb.', '.bbbbbbbb.'],
  },
  grandmother: {
    colours: { g: GREY, s: SKIN, e: EYE, o: '#5a5a5a', m: MOUTH, v: '#8e6cc9' },
    rows: ['....gg....', '...gggg...', '..gggggg..', '.gssssssg.', '.goeooeog.', '.gssssssg.', '..ssmmss..', '..vvvvvv..', '.vvvvvvvv.', '.vvvvvvvv.'],
  },
  grandfather: {
    colours: { g: GREY, s: SKIN, e: EYE, r: '#9a6a3c' },
    rows: ['..........', '..ssssss..', '.gssssssg.', '.gsessesg.', '.gssssssg.', '..sggggs..', '..ssssss..', '..rrrrrr..', '.rrrrrrrr.', '.rrrrrrrr.'],
  },
  sister: {
    colours: { k: HAIR, s: SKIN, e: EYE, m: MOUTH, y: '#f2c230' },
    rows: ['..........', '..........', '...kkkk...', '..kkkkkk..', 'kkkessekkk', 'k.ksmmsk.k', '....ss....', '..yyyyyy..', '.yyyyyyyy.', '..yyyyyy..'],
  },
  brother: {
    colours: { k: HAIR, s: SKIN, e: EYE, m: MOUTH, n: '#3fa34d' },
    rows: ['..........', '..........', '...kkkk...', '..kkkkkk..', '..kessek..', '...smms...', '....ss....', '..nnnnnn..', '.nnnnnnnn.', '..nnnnnn..'],
  },
  guardian: {
    colours: { b: '#111111' },
    rows: ['..........', '...bbbb...', '..bbbbbb..', '..bbbbbb..', '..bbbbbb..', '...bbbb...', '..........', '..bbbbbb..', '.bbbbbbbb.', '.bbbbbbbb.'],
  },
}

/** The bare pixel figure, for use inside an SVG (10 × 10 units). */
export function FamilyPixels({ relation }: { relation: Relation }) {
  const a = ART[relation]
  return (
    <>
      {a.rows.flatMap((row, y) =>
        [...row].map((ch, x) => (a.colours[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={a.colours[ch]} /> : null))
      )}
    </>
  )
}

export function FamilyIcon({ relation, size = 22 }: { relation: Relation; size?: number }) {
  return (
    <svg viewBox="0 0 10 10" width={size} height={size} shapeRendering="crispEdges" role="img" aria-label={RELATION_LABEL[relation]} className="shrink-0">
      <FamilyPixels relation={relation} />
    </svg>
  )
}
