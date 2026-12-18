import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A grid reference is how one person puts another person’s finger on the same square metre of the world, over a radio, with no room for discussion. The procedure is four rules long and two of them exist only to stop you taking the line on the wrong side.',
  nutshell: [
    '**Eastings before northings.** Along the corridor, then up the stairs. Every reference in the army, on every sheet.',
    'The easting is the first vertical grid line to the **LEFT** of the point; the northing is the first horizontal line **BELOW** it. Never the other side.',
    'Read the **large figures only** — the small ones on a grid line are the full co-ordinate and are not part of a standard reference.',
    'Tenths are **estimated by eye**, not measured, and a tenth of a kilometre square is 100 m.',
    'A six-figure reference is a **100 m box**, not a point. Four figures is a kilometre square; eight figures is 10 m.',
  ],
  sections: [
    {
      id: 'building-one',
      title: 'Building a reference, one rule at a time',
      lead: 'Click anywhere on the extract to move the point, then step through. The red lines are the two grid lines the rules pick out.',
      blocks: [{ t: 'nav-viz', viz: 'grid-ref' }],
    },
    {
      id: 'the-rules',
      title: 'The rules, and what each one prevents',
      blocks: [
        {
          t: 'table',
          head: ['Rule', 'What goes wrong without it'],
          rows: [
            ['Read the 100,000 m square letters first', 'Your reference is correct and 100 km from where you meant, on the next sheet along'],
            ['Eastings before northings', 'The classic reversal. On this sheet it puts you kilometres out, and it is the single most common error'],
            ['Vertical line to the LEFT', 'Every reference is one kilometre east of the truth'],
            ['Horizontal line BELOW', 'Every reference is one kilometre north of the truth'],
            ['Large figures only', 'You read six figures off the printed co-ordinate and give a reference nobody can use'],
            ['Estimate tenths, do not measure', 'Nothing — but people who try to measure them with a protractor edge take four times as long for no gain'],
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Why left and below',
          text: 'Because then the tenths are always counted *forwards*, east and north, in the same direction the grid numbers increase. Take the line on the other side and your tenths run backwards, which you will get wrong under load. The rule is not arbitrary; it makes the arithmetic monotonic.',
        },
      ],
    },
    {
      id: 'precision',
      title: 'How precise is six figures',
      blocks: [
        {
          t: 'p',
          text: 'A grid square on this sheet is 1 km. Splitting it into tenths gives 100 m, so a six-figure reference names a 100 m box — about the size of a football pitch and its car park. That is enough to send a section to a road junction and nowhere near enough to send one to a specific tree.',
        },
        {
          t: 'table',
          head: ['Figures', 'Box on the ground', 'Good for'],
          rows: [
            ['4', '1 km', 'A grid square, an area of operations, a rough location on the radio'],
            ['6', '100 m', 'The standard. A junction, a hill, a building, a checkpoint'],
            ['8', '10 m', 'A specific feature: a gate, a culvert, a grid intersection. Needs a protractor, not an eye'],
            ['10', '1 m', 'Survey work. Not read off paper'],
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Precision is not accuracy',
          text: 'Giving eight figures when you estimated the tenths by eye does not make you accurate — it makes you *precisely* wrong, and it makes the person receiving it believe you more than they should. Give the precision you actually have.',
        },
      ],
    },
    {
      id: 'the-reverse',
      title: 'The half that gets skipped',
      lead: 'Reading a reference off the map is taught. Finding the ground from a reference someone has just read to you is the half you will actually be doing, and it is a different skill.',
      blocks: [
        { t: 'nav-viz', viz: 'grid-ref-drill' },
        {
          t: 'p',
          text: 'If you land more than about 400 m out, check first whether you reversed the pair — an error that size is almost never a misjudged tenth and almost always eastings and northings the wrong way round.',
        },
      ],
    },
    {
      id: 'on-the-radio',
      title: 'Saying it out loud',
      blocks: [
        {
          t: 'list',
          items: [
            'Figures individually: *six zero eight, four four three*. Never "six hundred and eight".',
            'Say the grid letters if there is any chance of ambiguity, and always in orders.',
            'State the number of figures if it is not six — "eight figure grid, follows".',
            'Have the receiver read it back. A reference is the one thing on the net always worth reading back.',
          ],
        },
        { t: 'p', text: 'Radio discipline and the rest of the report formats are in [SITREPs and radio reports](@military/communications/sitrep-and-radio-reports).' },
      ],
    },
  ],
  sources: [
    'Publicly published topographic sheet margins (square identification notes).',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), grid reference chapter.',
  ],
  related: ['military/navigation/marginal-information', 'military/navigation/scale-and-distance', 'military/navigation/fixing-your-position'],
}

export default guide
