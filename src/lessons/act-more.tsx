import { useState } from 'react'
import { MoreButton, Walkthrough, type ScPage } from './teach-scaffold'

/**
 * Find out more on an activity: the button over the top right of the activity,
 * and the walk-through it opens. Pass it to Act as `more`. The pages are built
 * only when the button is pressed, from the question on screen at that moment.
 */
export function ActMore({ pages, at }: { pages: () => ScPage[]; at: number }) {
  const [open, setOpen] = useState<ScPage[] | null>(null)
  return (
    <>
      <div className="lx-act-more">
        <MoreButton onClick={() => setOpen(pages())} />
      </div>
      {open && <Walkthrough key={at} pages={open} onClose={() => setOpen(null)} />}
    </>
  )
}

