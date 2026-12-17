import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Scale is one multiplication and everyone can do it. The reason distance measurement still gets taught as a drill is that you will be doing it on a folded wet sheet, in the dark, with a protractor edge and a thumbnail, and the drill is what survives those conditions.',
  nutshell: [
    'The representative fraction is **paper to ground**: at 1:50,000, 1 cm of paper is 50,000 cm — half a kilometre — of ground.',
    'Larger scale means the **smaller** number. 1:25,000 shows more detail over less ground than 1:50,000.',
    'A straight line is measured with the protractor edge and carried to the bar scale. A curved route is measured in **straight pieces, pivoting at each bend**.',
    'Read the answer off the **bar scale**, not out of your head. The bar scale is printed in the margin exactly so that you never multiply under load.',
    'Check which unit the bar you are reading is in. There are three or more bars and only one of them is metres.',
  ],
  sections: [
    {
      id: 'what-scale-means',
      title: 'What the fraction means',
      blocks: [
        { t: 'nav-viz', viz: 'scale' },
        {
          t: 'math',
          tex: '\\text{ground} = \\text{paper} \\times \\text{scale denominator}',
          caption: 'All of it. 2 cm on a 1:25,000 sheet is 2 × 25,000 = 50,000 cm = 500 m.',
        },
        {
          t: 'table',
          head: ['Scale', '1 cm of paper is', '1 km grid square draws as', 'Typical use'],
          rows: [
            ['1:25,000', '250 m', '4 cm', 'Detailed foot navigation, close country, urban'],
            ['1:50,000', '500 m', '2 cm', 'The standard military sheet'],
            ['1:100,000', '1 km', '1 cm', 'Planning, vehicle movement, overview'],
          ],
        },
      ],
    },
    {
      id: 'measuring',
      title: 'Measuring a line and a route',
      lead: 'Two methods, one instrument, and the same ending: lay what you measured against the printed bar.',
      blocks: [
        { t: 'nav-viz', viz: 'distance' },
        {
          t: 'steps',
          items: [
            { title: 'Straight line', body: 'Lay the protractor edge from one point to the other. Mark both ends on the edge — pencil, or a thumbnail, or a strip of paper if you would rather not mark the instrument. Carry the two marks to the bar scale and read off the ground distance.' },
            { title: 'Curved route: line up', body: 'Put the edge along the first straight piece of the route, with the zero on your start point.' },
            { title: 'Curved route: tick', body: 'Tick the edge where the route leaves it — where it bends away.' },
            { title: 'Curved route: pivot', body: 'Hold the tick against that bend and swing the edge round onto the next piece. The tick does not move; the edge rotates about it.' },
            { title: 'Curved route: repeat', body: 'Tick, pivot, tick, pivot, all the way to the end. The marks accumulate along the edge.' },
            { title: 'Read it off', body: 'Lay the accumulated length against the bar scale. That is the route length, bends and all.' },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Pick your instrument before you start',
          text: 'Some teaching shows the first step with a protractor edge and a later step with a length of string. Both work; mixing them does not. String follows a curve directly and is quicker on a very wiggly route; the protractor edge is more accurate on a route made of straight legs, which is most military routes. Choose one and run the whole measurement with it.',
        },
      ],
    },
    {
      id: 'the-bar',
      title: 'Reading the bar scale',
      blocks: [
        { t: 'nav-viz', viz: 'bar-scale' },
        {
          t: 'p',
          text: 'The left-hand unit is divided into tenths and sits to the *left* of the zero. That is deliberate: you lay your right-hand mark on a whole number and read the remainder back off the divided part, so you never have to interpolate on an undivided bar. It feels backwards for about a minute and then it is obvious.',
        },
      ],
    },
    {
      id: 'map-distance-is-not-ground-distance',
      title: 'The distance you measured is not the distance you will walk',
      blocks: [
        {
          t: 'p',
          text: 'The map is a plan view. A kilometre measured across a hillside is a kilometre *horizontally*; the ground you actually walk is the hypotenuse. On a 1 in 5 slope that is 2% longer, which is nothing. On a 1 in 2 it is 12%, which is a tenth of your pace count gone.',
        },
        {
          t: 'math',
          tex: 'd_{\\text{ground}} = \\sqrt{d_{\\text{map}}^{2} + h^{2}}',
          caption: 'Where h is the height gained. On a 2 km leg climbing 200 m, the ground distance is 2.01 km — the slope costs you almost nothing in distance. What it costs you is time, which is why time is estimated separately.',
        },
        { t: 'p', text: 'Time is the more useful measure over long legs, and it is handled with the [five basic aids](@military/navigation/navigation-aids).' },
      ],
    },
  ],
  sources: [
    'Publicly published topographic sheet bar scales and scale notes.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), scale and distance chapter.',
  ],
  related: ['military/navigation/grid-references', 'military/navigation/navigation-aids', 'military/navigation/route-planning'],
}

export default guide
