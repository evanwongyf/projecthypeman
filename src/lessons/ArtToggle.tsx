import { ART_STYLES, setArtStyle, useArtStyle, type ArtStyle } from './art'
import { CARTOON, CartoonSprite } from './cartoon'
import { PixelSprite, type SpriteName } from './pixel'
import { sfx } from './sfx'

/** The sprite each choice shows: the same thing, drawn both ways. */
const SAMPLE: SpriteName = 'duck'

function Sample({ art }: { art: ArtStyle }) {
  const def = CARTOON[SAMPLE]
  if (art === 'cartoon' && def) return <CartoonSprite def={def} size={1.5} />
  return <PixelSprite name={SAMPLE} size={1.5} />
}

/**
 * Retro or cartoon, for every lesson asset at once. It sits on the Lessons
 * pages rather than in Settings because the choice is about the material, not
 * about the terminal, and because the covers behind it change as you press it.
 */
export function ArtToggle({ compact }: { compact?: boolean }) {
  const art = useArtStyle()
  return (
    <div className="lx-arttoggle" role="radiogroup" aria-label="Lesson assets">
      {!compact && <span className="label lx-arttoggle-label">assets</span>}
      <div className="flex border hairline">
        {ART_STYLES.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={s.id === art}
            title={s.hint}
            onClick={() => {
              setArtStyle(s.id)
              sfx.flip()
            }}
            className={`btn !border-0 lx-arttoggle-btn ${s.id === art ? 'btn-primary' : 'btn-ghost'}`}
          >
            <Sample art={s.id} />
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
