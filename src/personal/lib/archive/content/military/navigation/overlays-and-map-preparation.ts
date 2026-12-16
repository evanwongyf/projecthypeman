import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Preparation is the part nobody watches and everybody notices the absence of. A map prepared badly fails at the exact moment it matters, which is the first time you need it in a hurry — and overlays prepared badly fail silently, by being half a kilometre out of register and looking perfectly normal.',
  nutshell: [
    'Fold to the **area of operations**, so you can read the whole route without opening the sheet.',
    'Waterproof it. Paper that has been wet once never folds the same way again.',
    'The overlay stack is four sheets: **control**, **route**, **working**, **cover**.',
    'The **anchor points go on every single overlay**. That is what lets a lifted sheet go back in register, and what lets someone else put your overlay on their map.',
    'Tape along **one edge only**, so sheets hinge rather than slide.',
  ],
  sections: [
    {
      id: 'preparation',
      title: 'Preparing the map',
      blocks: [{ t: 'nav-viz', viz: 'map-prep' }],
    },
    {
      id: 'the-stack',
      title: 'The overlay stack',
      lead: 'Four sheets of acetate, laid in an order, each with one job.',
      blocks: [
        { t: 'nav-viz', viz: 'overlays' },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Why the anchor points repeat',
          text: 'This is the thing the usual teaching draws on every slide and never explains. Each overlay carries the same two or more anchor points, with their full grid references written out in figures. Lift a sheet off and put it back, and the anchor points tell you instantly whether it went back true. Hand the sheet to someone with a different copy of the map, and they can register it on their own sheet with no further instruction. **Two is the minimum, because one point fixes position but not rotation.** Three is better: with two you cannot tell a mirrored placement from a correct one.',
        },
        {
          t: 'table',
          head: ['Sheet', 'Carries', 'Why it is its own sheet'],
          rows: [
            ['Base map', 'Nothing. Not one mark', 'It is the only thing you cannot replace in the field'],
            ['1st · control', 'Anchor points, control points, out of bounds', 'The boundaries of the problem: fixed, and set by someone above you'],
            ['2nd · route', 'Anchor points, route in blue, checkpoints in black', 'The plan. Lift it off and the control measures are still readable underneath'],
            ['3rd · working', 'Anchor points only — it starts blank', 'You draw on this during the exercise. It starts empty so it can be thrown away'],
            ['4th · cover', 'Nothing', 'It takes the scuffs, and it means a careless pencil does not land on the working sheet'],
          ],
        },
      ],
    },
    {
      id: 'colour-code',
      title: 'The colour code',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Blue', def: 'Route of advance. The line you intend to walk.' },
            { term: 'Green', def: 'Out of bounds. Ground you may not enter, for safety or for deconfliction with another callsign.' },
            { term: 'Black', def: 'Checkpoints, control points, anchor points, boundaries. The structure of the problem.' },
            { term: 'Red', def: 'Reserved. On a tactical overlay, the enemy — which is why nothing friendly is ever drawn in it.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The code only works if everyone uses it',
          text: 'An overlay is read by people who did not draw it, often in a hurry and often by torchlight where colours are hard to tell apart. Label the lines as well as colouring them — *CP2*, *OOB*, *route* — so that the overlay survives being read in red light, which flattens red and black to the same thing.',
        },
      ],
    },
    {
      id: 'making-one',
      title: 'Drawing an overlay that someone else can use',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Anchor points first, before anything else goes on the sheet',
            'Full grid reference written in figures beside each anchor point',
            'The sheet name, series number and edition written in a corner',
            'Your callsign, the date-time group, and what the overlay is for',
            'A north arrow, even though the anchor points imply it',
            'The scale, in case the overlay is ever copied onto a different sheet',
            'Nothing drawn that is not needed — an overlay with everything on it is a map with extra steps',
          ],
        },
      ],
    },
  ],
  sources: [
    'Publicly published overlay and map preparation procedures in land navigation manuals.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), overlays chapter.',
  ],
  related: ['military/navigation/marginal-information', 'military/navigation/route-planning', 'military/navigation/grid-references'],
}

export default guide
