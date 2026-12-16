import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'There are three norths and only one of them is a direction you can measure with an instrument in your hand. Confusing them is the most expensive mistake in navigation that does not involve reversing a grid reference, because it is silent: every bearing you take is wrong by the same amount and everything looks consistent right up until you arrive somewhere else.',
  nutshell: [
    '**True north** is the North Pole — where every meridian meets. The reference the other two are quoted against. Marked with a star.',
    '**Grid north** is the way the vertical grid lines run. A flat net on a curved Earth cannot point at the pole everywhere, so it does not. Marked GN.',
    '**Magnetic north** is where the needle settles. It drifts year on year, which is why the declination diagram carries a date.',
    'The conversion is a sentence, not a sign: **magnetic to grid, ADD the grid magnetic angle. Grid to magnetic, SUBTRACT it.**',
    '6400 mils to the circle. One mil is about one metre of error at one kilometre, which is why the army counts in mils.',
  ],
  sections: [
    {
      id: 'the-three',
      title: 'The three, drawn',
      blocks: [{ t: 'nav-viz', viz: 'three-norths' }],
    },
    {
      id: 'why-they-differ',
      title: 'Why they differ at all',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Grid convergence', def: 'The angle between grid north and true north. The grid is a flat square net; meridians converge towards the pole. They can agree exactly along one line — the projection’s central meridian — and nowhere else. The further east or west of that line you are, the larger the angle.' },
            { term: 'Magnetic declination (variation)', def: 'The angle between magnetic north and true north. The Earth’s magnetic pole is not the geographic pole and it moves, measurably, year on year.' },
            { term: 'Grid magnetic angle', def: 'The angle between magnetic north and grid north — the sum of the other two, and the only one you actually use, because it converts directly between what the compass gives you and what the map wants.' },
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Which matters where',
          text: 'In Singapore the grid magnetic angle is small — a fraction of a degree — and for map-reading precision you can usually ignore it. In high latitudes it can be tens of degrees and ignoring it is catastrophic. Learn the arithmetic on a sheet where it does not matter, so that it is automatic on one where it does.',
        },
      ],
    },
    {
      id: 'the-conversion',
      title: 'The conversion',
      blocks: [
        { t: 'nav-viz', viz: 'bearing-convert' },
        {
          t: 'dodont',
          do: [
            'Learn it as a direction of travel: compass → map is ADD, map → compass is SUBTRACT',
            'Write both columns on the route card, grid and magnetic, so you never convert in the field',
            'Read the figure off the declination diagram, and check its date',
          ],
          dont: [
            'Try to remember it as a plus or minus sign attached to the angle — you will get the direction backwards',
            'Measure the declination diagram with a protractor; it is drawn out of proportion',
            'Assume last year’s figure, on a sheet where the annual change is listed',
          ],
        },
      ],
    },
    {
      id: 'mils',
      title: 'Mils and degrees',
      blocks: [
        {
          t: 'math',
          tex: '1\\ \\text{mil} = \\frac{360^{\\circ}}{6400} \\approx 0.056^{\\circ} \\qquad \\tan(1\\ \\text{mil}) \\approx \\frac{1}{1000}',
          caption: 'The second relation is the reason for the unit: one mil of angular error puts you one metre off at a kilometre, ten metres off at ten kilometres. Artillery corrections and navigation error estimates both fall straight out of it with no trigonometry.',
        },
        {
          t: 'table',
          head: ['Mils', 'Degrees', 'Direction'],
          rows: [
            ['0000', '0°', 'North'],
            ['0800', '45°', 'North-east'],
            ['1600', '90°', 'East'],
            ['3200', '180°', 'South'],
            ['4800', '270°', 'West'],
          ],
        },
        {
          t: 'p',
          text: 'Bearings are written as four figures — *0800*, not *800* — so that a dropped digit is visible. The habit is the same reason grid references are read as individual figures.',
        },
      ],
    },
  ],
  sources: [
    'Publicly published topographic sheet declination diagrams and grid notes.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), declination chapter.',
  ],
  related: ['military/navigation/the-prismatic-compass', 'military/navigation/the-protractor', 'military/navigation/marginal-information'],
}

export default guide
