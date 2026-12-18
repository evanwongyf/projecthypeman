import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The margin tour teaches where the sixteen lettered items sit. That is a filing exercise. The useful question is what each printed indicator *decides* — because two of them can make a reference that was read perfectly still point at the wrong ground, and neither is usually taught with that weight.',
  nutshell: [
    'Indicators sort into five kinds by the question they answer: **identification, mathematical, reliability, interpretation, administrative**.',
    'The **datum** and the **survey date** are the two that can invalidate otherwise correct work.',
    'A recent print date tells you nothing. Read the **survey** date.',
    'The declination diagram is drawn exaggerated on purpose. **Read the figures, never measure the angle.**',
    'The glossary is a navigational item: on a sheet named in another language, half the relief is described in the glossary before it is drawn.',
    'Exactly one indicator on a sheet can be safely ignored in the field, and it is the stock number.',
  ],
  sections: [
    {
      id: 'index',
      title: 'Every indicator, by the question it answers',
      lead: 'Open any indicator for what it says, what it decides, and where it catches people.',
      blocks: [{ t: 'nav-viz', viz: 'indicators' }],
    },
    {
      id: 'dangerous',
      title: 'The two that can invalidate everything',
      blocks: [
        {
          t: 'table',
          head: ['Indicator', 'What it looks like', 'How it fails you'],
          rows: [
            ['Projection, grid and datum', 'A line of small type naming a projection, a grid and a spheroid or datum', 'Your receiver and your sheet agree on a grid reference that describes two different points. The error is systematic, silent, and confirmed by every instrument you own.'],
            ['Survey and revision dates', 'Two or three dates, often in different places', 'The buildings, tracks and vegetation on the sheet are from the survey date, not the print date. Those three are also the things that change fastest and the things you navigate by in close country.'],
          ],
        },
        {
          t: 'p',
          text: 'Neither failure announces itself. A wrong symbol gets questioned the first time someone looks at the ground; a wrong datum is argued about for an hour because everyone\u2019s figures agree. The habit worth building is to read the datum line and the survey date before the first reference of a new sheet, out loud, to whoever else is holding a copy.',
        },
      ],
    },
    {
      id: 'reliability',
      title: 'The reliability diagram, which nobody reads',
      blocks: [
        {
          t: 'p',
          text: 'A small panel, usually bottom right, dividing the sheet into regions and stating how each was compiled: ground survey, air photography, or compilation from older mapping, each with a year and sometimes a method. It is the sheet telling you, in writing, which of its own corners to doubt.',
        },
        {
          t: 'levels',
          items: [
            { name: 'Ground surveyed', body: 'Someone stood there with an instrument. Positions good to the drafting tolerance; detail current to the survey year.' },
            { name: 'Photogrammetric, controlled', body: 'Plotted from air photography fixed to surveyed control points. Geometry good, interpretation only as good as the photo-interpreter \u2014 vegetation boundaries and track surfaces are judgement calls.' },
            { name: 'Photogrammetric, uncontrolled', body: 'Plotted from photography with sparse or no ground control. Shapes right, absolute positions capable of being tens of metres out across the region.' },
            { name: 'Compiled from existing mapping', body: 'Redrawn from an older sheet, sometimes on another datum. Everything inherited, including the errors, and the date you care about is the date of the source, not of the compilation.' },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Use it to choose where to navigate carefully',
          text: 'If your route crosses from a ground-surveyed region into one compiled from 1960s photography, that boundary is where you stop trusting a handrail and start using bearings and pacing. The sheet has told you where its own confidence drops; the diagram is the only place it does so.',
        },
      ],
    },
    {
      id: 'language',
      title: 'The glossary and the elevation guide',
      blocks: [
        {
          t: 'p',
          text: 'Two interpretation items that look decorative and are not. The glossary lists the local generics used in place names: *bukit* hill, *sungei* river, *tanjong* cape, *kampong* village, *pasir* sand, *parit* ditch. On a sheet of that country, a reader who knows the glossary is reading the relief off the names before looking at a contour, and a reader who does not is treating half the labels as noise.',
        },
        {
          t: 'p',
          text: 'The elevation guide is a thumbnail of the sheet with the height bands tinted. It answers, in one glance and before any contour is counted, the only question that matters when you first unfold a sheet: where is the high ground, and which way does the water run.',
        },
        {
          t: 'cards',
          items: [
            { title: 'Before the first contour', body: 'Elevation guide for shape, glossary for names, reliability diagram for confidence. Thirty seconds, and the sheet is no longer anonymous.' },
            { title: 'Before the first reference', body: 'Datum, grid letters, scale, contour interval. These four decide whether your figures mean anything.' },
            { title: 'Before the first bearing', body: 'Grid magnetic angle, its date, and its annual change. A twenty-year-old sheet may be most of a degree out before you have made any error of your own.' },
          ],
        },
      ],
    },
    {
      id: 'drill',
      title: 'Where each item lives',
      blocks: [
        { t: 'p', text: 'The lettered positions and the routing drill are in [Marginal information](@military/navigation/marginal-information), which is the taught version. Use that for placement and this for consequence.' },
        { t: 'nav-viz', viz: 'margin-drill' },
      ],
    },
  ],
  sources: [
    'Publicly published topographic sheet margins and marginal-information notes.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), marginal information chapter.',
    'Published national mapping agency sheet specifications for reliability and source diagrams.',
  ],
  related: ['military/navigation/marginal-information', 'military/navigation/eastings-and-northings', 'military/navigation/other-kinds-of-map'],
}

export default guide
