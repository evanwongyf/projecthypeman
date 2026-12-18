import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Map reading is taught as a paper skill and practised as a matching problem: the thing in front of you against the thing on the sheet. The two halves are normally learned apart — contours in a classroom, ground on an exercise — and the join is left to experience. This shelf puts them side by side, with both panels computed from the same height field, so they agree exactly in a way a photograph and a sheet never do.',
  nutshell: [
    'Every feature has a **tell** — one thing that separates it from the feature it is most often mistaken for.',
    'The **V rule** is the most useful thing on a sheet and the most commonly reversed: find the water first and the rule remembers itself.',
    'Spurs and re-entrants **alternate** round a hill like gear teeth, which is how you count your way round a hillside in poor visibility.',
    'A **saddle** is the only landform that is a low point along one axis and a high point along the other at once \u2014 which is why it is the obvious position and the obvious place to be expected.',
    'Where contours merge into a hachured line, **the symbol has taken over from the interval**: the sheet has stopped telling you about slope.',
    'Point features make the best resection targets and the worst destinations.',
  ],
  sections: [
    {
      id: 'pairs',
      title: 'Eight features, seen twice',
      lead: 'The left panel is the horizon computed from the standing point marked on the right. Switch between side-by-side and each panel alone, and try naming the feature from the ground view before you look at the sheet.',
      blocks: [
        { t: 'nav-viz', viz: 'landmarks' },
        {
          t: 'p',
          text: 'The ground view here is not a photograph and does not pretend to be. It is a ray-march across the same height field the contours are drawn from, banded by distance so a near spur reads as a hard edge and the ridge behind it as a softer one. That is exactly how a real view layers, and it is why the first thing to find in any view is the nearest skyline, not the furthest.',
        },
      ],
    },
    {
      id: 'method',
      title: 'The matching drill',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Set the map', body: 'Before anything else. An unset map is read in translation and translation is where the errors live. Compass, or a known linear feature, or the sun \u2014 any of the three.' },
            { title: 'Find the nearest skyline', body: 'Not the biggest hill. The nearest break between ground and sky is the one your position most strongly constrains, and it is the one you can be sure is in front of you rather than behind something.' },
            { title: 'Count the layers', body: 'Near, middle, far. Each layer is a separate ridge, and the gaps between them are valleys you cannot see into. Those gaps are dead ground and they are where things are.' },
            { title: 'Name one feature with certainty', body: 'One, not three. A mast, a reservoir edge, a quarry face, a road cutting. Everything else is then placed relative to it.' },
            { title: 'Work outwards from the certain one', body: 'Left and right along the skyline, matching the sequence of high and low points to the sequence of contour rings. Sequence is more reliable than shape: shapes foreshorten, sequences do not.' },
            { title: 'Check the thing that should not be there', body: 'Before you commit, find one feature the sheet shows that you cannot see, and account for it. If it is hidden by nearer ground, you can say which ground. If you cannot say, your match is wrong.' },
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Foreshortening',
          text: 'A slope seen end-on reads as a cliff and a cliff seen obliquely reads as a slope. Judge gradient from the contour spacing on the sheet and use the view only for the sequence and the sky line. This is the single most common cause of a correct match being rejected as impossible.',
        },
      ],
    },
    {
      id: 'tells',
      title: 'The confusions worth rehearsing',
      blocks: [
        {
          t: 'table',
          head: ['Mistaken for', 'The pair', 'The tell'],
          rows: [
            ['Each other', 'Spur and re-entrant', 'The V points uphill for a re-entrant and downhill for a spur. A blue line in the axis settles it instantly.'],
            ['Each other', 'Saddle and valley', 'A saddle rises in two opposite directions and falls in the other two. A valley falls in one direction only.'],
            ['A hill', 'A spur end', 'Rings that close completely are a hill. Rings that run off the side of the spur are not, however round the end looks from below.'],
            ['A slope', 'A cliff', 'Contours that merge, plus a hachured line. If the sheet has stopped drawing separate contours, it has stopped describing the slope.'],
            ['A gentle rise', 'Dead ground', 'Count the contours, not the look. Ground that disappears between two contours is not flat \u2014 it is unseen.'],
          ],
        },
        { t: 'p', text: 'The landform taxonomy itself, and the profile cutter for dead ground, are in [Contours and relief](@military/navigation/contours-and-relief).' },
      ],
    },
    {
      id: 'model',
      title: 'Seeing the whole sheet as ground',
      blocks: [
        { t: 'p', text: 'Once the individual matches are working, the useful next step is to see the entire sheet as a surface. That is [Relief in three dimensions](@military/navigation/relief-in-three-dimensions), which builds the ground out of the sheet one stage at a time \u2014 and makes the vertical exaggeration adjustable, so the lie every relief model tells is visible rather than assumed.' },
      ],
    },
  ],
  sources: [
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), terrain association chapters.',
    'Published guidance on panoramic sketching and terrain visualisation.',
  ],
  related: ['military/navigation/contours-and-relief', 'military/navigation/relief-in-three-dimensions', 'military/navigation/conventional-signs'],
}

export default guide
