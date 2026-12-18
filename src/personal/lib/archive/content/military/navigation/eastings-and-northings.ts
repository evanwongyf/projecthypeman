import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Everyone learns to give a six-figure reference and almost nobody is shown what the digits are. They are not a code and they are not an address: they are a zoom level. Each pair divides the same square by ten, which is why there is no separate rule for eight figures, and why precision you have not earned is a lie told in a format that looks honest.',
  nutshell: [
    'A reference is a **square**, not a point. Four figures names a kilometre square, six a 100 m square, eight a 10 m square.',
    '**Add two digits, divide by ten.** That is the entire system. There is no second rule.',
    'Eastings are the **along** figures and northings the **up** figures, and they are quoted in that order, with no gap, no decimal point and no units.',
    'The figures you quote are the lines you have **already passed** — left of the point, below the point — so tenths always count forwards.',
    'Reversing the pair is the dangerous error, because a reversed reference is still well formed and still lands on real ground.',
    'Eight figures off a thumb is **false precision**. At 1:50,000 a 10 m square is a fifth of a millimetre on the paper.',
  ],
  sections: [
    {
      id: 'ladder',
      title: 'The digits are a zoom level',
      lead: 'Step down the ladder and watch the reference grow. Nothing about the square changes — you only look closer.',
      blocks: [
        { t: 'nav-viz', viz: 'grid-anatomy' },
        {
          t: 'p',
          text: 'The two letters at the front name a 100 km square. The first digit of each pair divides that into tenths, giving 10 km. The second gives the printed grid square, 1 km. The third gives 100 m, the fourth 10 m. People who have been taught the procedure without the structure learn four separate rules and forget three of them; people who have seen the structure derive the procedure on the spot.',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Why eastings first',
          text: 'Convention, chosen and then enforced absolutely, which is what makes it useful. The mnemonic — *along the corridor, then up the stairs* — survives because it encodes the order and the direction at once, and because it is wrong in no language.',
        },
      ],
    },
    {
      id: 'counting',
      title: 'The two errors that actually happen',
      lead: 'Turn each fault on and watch where the reference sends the listener.',
      blocks: [
        { t: 'nav-viz', viz: 'grid-counting' },
        {
          t: 'dodont',
          do: [
            'Take the vertical line to the LEFT and the horizontal line BELOW, every time, without thinking about it',
            'Count tenths forwards — east and north — in the same direction the grid figures increase',
            'Say the figures individually and have them read back',
            'Say the number of figures when it is not six',
          ],
          dont: [
            'Round to the nearest line. A reference is not nearest-line, it is the line already passed',
            'Give a reference with a gap in the middle that could be heard as two numbers',
            'Quote the small superscript figures on a grid line — those are the full co-ordinate',
            'Trust a reference you have not heard read back',
          ],
        },
        {
          t: 'p',
          text: 'The wrong-side error is self-announcing: it puts the reference a whole kilometre out in a direction nobody expects, and the first person to look at the sheet notices. The reversal is not. Within a sheet, a reversed pair lands on real ground with real features on it, and the error is only discovered by whoever walks there.',
        },
      ],
    },
    {
      id: 'precision',
      title: 'What you promise when you add digits',
      blocks: [
        { t: 'nav-viz', viz: 'grid-precision' },
        {
          t: 'table',
          head: ['Figures', 'Square named', 'Worst-case miss', 'On a 1:50,000 sheet', 'Instrument it needs'],
          rows: [
            ['4', '1 km', '1,414 m', '20 mm', 'The printed grid'],
            ['6', '100 m', '141 m', '2 mm', 'An eye, honestly used'],
            ['8', '10 m', '14 m', '0.2 mm', 'A romer or protractor scale'],
            ['10', '1 m', '1.4 m', '0.02 mm', 'Survey equipment, not paper'],
          ],
          caption: 'A reference is a promise about a square. The listener is entitled to search inside it and nowhere else.',
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The paper runs out before the grid does',
          text: 'Drafting tolerance on a printed sheet is a few tenths of a millimetre, paper moves with humidity, and a hard-creased sheet is locally stretched. At 1:50,000 all of that is tens of metres on the ground. An eight-figure reference read off paper is at the edge of what the paper itself can carry, and a ten-figure one is past it. The grid will happily accept the digits; the sheet cannot support them.',
        },
      ],
    },
    {
      id: 'margin',
      title: 'Where the figures come from, and the sheet edge',
      blocks: [
        { t: 'nav-viz', viz: 'grid-margin' },
        {
          t: 'p',
          text: 'The large figures in the margin are the grid line numbers; the small superscript figures in front of them are the 100 km digits. In speech the superscript is dropped, which is safe inside one 100 km square and unsafe the moment an exercise crosses a boundary. That is the whole reason the letters exist.',
        },
        {
          t: 'steps',
          items: [
            { title: 'Within half a square of the edge, name the sheet', body: 'A reference without a sheet is ambiguous near a boundary, and sheets overlap by design.' },
            { title: 'Check the adjoining-sheets diagram before you walk off', body: 'Nine boxes in the margin, the centre one yours. Draw the next sheet before you need it, not when you do.' },
            { title: 'Beware two editions in one patrol', body: 'If your neighbour holds a different edition, confirm the datum line in the margin before you exchange references at all.' },
          ],
        },
      ],
    },
    {
      id: 'romer',
      title: 'Using a romer, and making one',
      blocks: [
        {
          t: 'p',
          text: 'A romer is a small printed grid, cut to the scale of the sheet, that reads the tenths for you. The corner of the romer goes on the point, the scales run back to the grid lines, and the figures are read off directly instead of estimated. Protractors carry romers for the common scales along their edges, which is the real reason a protractor is one of the five basic aids rather than a drawing instrument.',
        },
        {
          t: 'steps',
          items: [
            { title: 'Pick the right scale', body: 'A 1:25,000 romer on a 1:50,000 sheet reads double. The scale is printed on the romer and it is the first thing to check, before the map is even unfolded.' },
            { title: 'Seat the corner on the feature', body: 'Romer corner on the point, scales running towards the lower-left corner of the square — towards the lines you are reading from.' },
            { title: 'Read east, then north', body: 'Same order as always. The romer removes the estimation, not the convention.' },
            { title: 'Improvise one if you have to', body: 'The edge of a notebook, marked in ten equal divisions against the printed grid of the sheet itself. It is as accurate as your marking and it costs nothing.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Romer scale matches sheet scale',
            'Sheet lying flat, not creased across the square',
            'Corner on the feature, not beside it',
            'East read before north',
            'Figure count stated if not six',
            'Read back received',
          ],
        },
      ],
    },
    {
      id: 'beyond',
      title: 'What the grid is not',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Grid reference', def: 'A position on a projected plane grid, printed on one sheet, valid in the datum named in that sheet\u2019s margin. Flat, metric, and local.' },
            { term: 'Latitude and longitude', def: 'An angular position on a figure of the earth. Not interchangeable with a grid reference, and converting between them needs the datum, which is why the datum is printed.' },
            { term: 'Datum', def: 'The model of the earth the survey was fitted to. Two sheets of the same ground on different datums give different grid references for the same tree \u2014 commonly by tens of metres, sometimes by hundreds.' },
            { term: 'Grid convergence', def: 'The angle between grid north and true north at a point. It changes across a sheet, which is why the declination diagram is stated for the sheet centre.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The silent error',
          text: 'A datum mismatch is the only error in map reading that your instruments confirm rather than contradict. The GPS reads a plausible grid reference, the sheet shows a plausible feature there, and everybody agrees — about two different points. Read the datum line in the margin and set the receiver to match it before anything else.',
        },
        { t: 'p', text: 'The taught version of all this is in [Grid references](@military/navigation/grid-references); the margin items it depends on are in [Marginal information](@military/navigation/marginal-information) and in more detail in [Map indicators in depth](@military/navigation/map-indicators).' },
      ],
    },
  ],
  sources: [
    'Publicly published topographic sheet margins (square identification and grid reference notes).',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), grid chapters.',
    'Published national grid and datum specifications for transverse Mercator systems.',
  ],
  related: ['military/navigation/grid-references', 'military/navigation/map-indicators', 'military/navigation/scale-and-distance'],
}

export default guide
