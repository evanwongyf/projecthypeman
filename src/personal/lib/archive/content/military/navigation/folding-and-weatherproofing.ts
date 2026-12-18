import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A fold is a decision about which part of the sheet you expect to need and where you are willing to let it wear out. Weatherproofing is a decision about what you are willing to give up — issuability, flatness, weight or honesty about scale — to keep the sheet readable in rain. Both decisions are better made in daylight, sitting down, than at two in the morning with one hand.',
  nutshell: [
    'Fold the sheet to the **task**, not to the paper. The working area should never straddle a crease.',
    'The **concertina** fold is the field standard: alternating creases let any panel come to the face in one movement.',
    'Crease **hard, once**. Paper remembers the first crease and tears at the second.',
    'A **map case** is the only method that also gives you a wipe-clean writing surface, and you mark the case, never the sheet.',
    'Lamination can **shrink a sheet by a percent** — 500 m across a 1:50,000 sheet. Always re-measure the grid interval afterwards.',
    'Weight matters: a method you leave behind protects nothing.',
  ],
  sections: [
    {
      id: 'folds',
      title: 'Four folds, and what each one costs',
      lead: 'Step through each method and watch the creases appear in order, with the edge-on stack underneath.',
      blocks: [
        { t: 'nav-viz', viz: 'fold' },
        {
          t: 'p',
          text: 'The quarter fold is what a sheet arrives in and what most people do without thinking, which is why most people end up reading a route across the centre crease. The concertina costs a minute and buys back every subsequent map read. The case fold is the concertina applied to a specific task. The roll is for a sheet that must stay archival, and is close to useless in a pocket.',
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Square the sheet before the first crease',
          text: 'Every later crease inherits the error in the first one. A sheet folded on a skewed edge never lines up again, and the misalignment compounds: by the eighth panel the margin is a centimetre out and the fan jams.',
        },
      ],
    },
    {
      id: 'wear',
      title: 'Where a sheet actually dies',
      blocks: [
        {
          t: 'table',
          head: ['Failure', 'Where it starts', 'What prevents it'],
          rows: [
            ['Crease split', 'The centre crossing of a quarter fold, where four layers meet', 'Spread the wear over more creases, or tape the back of the crossing before it goes'],
            ['Corner loss', 'The outer corners of the folded stack, rubbed in a pocket', 'A case, or a bag, or accepting that the margin corners will go first'],
            ['Ink lift', 'Anywhere water sits and is then rubbed', 'Keep water off, and never rub a wet sheet \u2014 blot it'],
            ['Illegibility', 'Chinagraph and alcohol pen marked directly on the sheet', 'Mark the case or an overlay, never the paper'],
            ['Silent shrinkage', 'Everywhere, invisibly, after heat lamination', 'Re-measure ten grid intervals against a steel rule'],
          ],
        },
      ],
    },
    {
      id: 'proofing',
      title: 'Five ways to keep it dry',
      lead: 'Scored on water, wear, writing and bulk. The reversibility row is the one that decides whether the sheet can go back to stores.',
      blocks: [
        { t: 'nav-viz', viz: 'weatherproof' },
        {
          t: 'p',
          text: 'The tape method is the field-expedient one and it is worth describing exactly, because the order matters: **fold the sheet to its final pattern first, then tape**. Tape applied to a flat sheet and folded afterwards cracks along every crease on the first cold morning. Overlapping strips on the back, then on the face with the strips running the other way, trimmed flush, and the creases re-set by hand because the tape has stiffened the paper.',
        },
        {
          t: 'dodont',
          do: [
            'Fold first, then proof',
            'Test any spray or wax on the margin before the printed area',
            'Re-measure the grid interval after any heat treatment',
            'Carry a spare bag if the bag is your method',
            'Mark the case, the laminate or an overlay \u2014 not the sheet',
          ],
          dont: [
            'Laminate a sheet you have not copied the margin from',
            'Trust a zip bag with anything sharp in the same pocket',
            'Re-crease a taped fold in the opposite direction',
            'Assume the printed bar scale still applies after lamination',
            'Proof a sheet you will need to hand on as issuable',
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The shrinkage check',
          text: 'Lay a steel rule across ten grid intervals. On a 1:50,000 sheet that should measure exactly 200 mm. At 198 mm the sheet has shrunk one percent: every distance you measure reads one percent short, a 10 km leg is 100 m wrong before any error of your own, and your romer no longer matches the squares it is reading. Write the measured interval on the sheet if it has moved.',
        },
      ],
    },
    {
      id: 'overlays',
      title: 'What goes on top',
      blocks: [
        { t: 'p', text: 'Marking is a separate problem from proofing, and the four-sheet overlay stack \u2014 with the reason anchor points repeat on every single overlay \u2014 is in [Overlays and map preparation](@military/navigation/overlays-and-map-preparation).' },
        {
          t: 'checklist',
          items: [
            'Folded to the task, working area clear of creases',
            'A bar scale and the grid magnetic angle still visible',
            'Proofed by a method you can carry',
            'Scale re-checked if heat was involved',
            'Marking surface is the case or an overlay',
            'Sheet name, number and edition still legible after folding',
          ],
        },
      ],
    },
  ],
  sources: [
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), care of maps.',
    'Published cartographic conservation guidance on paper dimensional stability and lamination.',
  ],
  related: ['military/navigation/overlays-and-map-preparation', 'military/navigation/marginal-information', 'military/navigation/scale-and-distance'],
}

export default guide
