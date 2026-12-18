import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The margin is not a title block and it is not decoration. It is sixteen lettered answers to questions you will ask at four in the morning with a red light in your teeth, and every one of them is printed there because somebody once got it badly wrong without it.',
  nutshell: [
    'Sixteen items, lettered **a** to **p**, arranged round the four sides of the sheet.',
    'The two you will use constantly are the **bar scale** (m) and the **declination diagram** (n). The two that save you from a different class of mistake are the **edition** (e) and the **disclaimer** (k), which together tell you how old and how current your map is.',
    'Square identification (**b**) is not a label — it is the actual procedure for building a grid reference on this sheet.',
    'If you can route a question to a letter, you never read the whole margin again.',
  ],
  sections: [
    {
      id: 'the-tour',
      title: 'Every item, where it sits',
      lead: 'Click a letter. The side it sits on is part of knowing it: you learn to reach for the lower margin for scale and declination without looking.',
      blocks: [{ t: 'nav-viz', viz: 'margin' }],
    },
    {
      id: 'the-four-that-matter-most',
      title: 'The four that earn their place',
      blocks: [
        {
          t: 'cards',
          items: [
            { title: 'b · Square identification', body: 'The 100,000 m square letters, and the rule: first vertical line to the LEFT, first horizontal line BELOW, large figures only, estimate the tenths. This is the grid reference procedure, printed on the map.' },
            { title: 'm · Bar scale', body: 'Three or more printed rulers in the centre of the lower margin. Measure on the paper, lay it against the bar, read the ground distance. No arithmetic.' },
            { title: 'n · Declination diagram', body: 'Grid, true and magnetic north, with the grid magnetic angle and the arithmetic. Magnetic to grid: ADD. Grid to magnetic: SUBTRACT.' },
            { title: 'h · Contour interval', body: 'The vertical distance between brown lines, the supplementary interval, and the datum heights are measured from. Without it, contour spacing means nothing.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The declination diagram is drawn out of proportion',
          text: 'The angles between the three norths are usually a fraction of a degree, far too small to draw honestly on a printed sheet. So the diagram is exaggerated and labelled with figures. **Never measure it with a protractor** — read the numbers.',
        },
      ],
    },
    {
      id: 'the-rest',
      title: 'The other twelve',
      blocks: [
        {
          t: 'table',
          head: ['Letter', 'Item', 'What it answers'],
          rows: [
            ['a', 'Sheet name', 'Which map am I holding? Named for the largest settlement on it'],
            ['c', 'Grid scale', 'What does a centimetre of paper mean on the ground?'],
            ['d', 'Grid note', 'What are the blue squares I read references off?'],
            ['e', 'Series and edition', 'Is this current, or is someone holding a newer one?'],
            ['f', 'Logo', 'Who originated this sheet?'],
            ['g', 'Abbreviations', 'What does BT. or Tg. or Kg. mean on this label?'],
            ['i', 'Projection note', 'Can I trust an angle I measure on this paper?'],
            ['j', 'Legend', 'What is that mark?'],
            ['k', 'Disclaimer', 'How old is what I am looking at, and where do I report an error?'],
            ['l', 'Publisher', 'Who is answerable for this map?'],
            ['o', 'Adjoining sheets', 'What map do I need for the ground past this edge?'],
            ['p', 'Additional note', 'There are two sets of ticks round the border. Which is which?'],
          ],
        },
        {
          t: 'p',
          text: 'Item **i**, the projection note, is the one that gets skipped and is quietly the most interesting. Military sheets use a *conformal* projection — one that preserves shape locally, so the scale factor at a point is the same in every direction. That property is exactly what makes an angle measured on paper usable on the ground. Flattening a sphere always costs you something; a conformal projection chooses to pay in area rather than in angle, because a navigator measures angles.',
        },
      ],
    },
    {
      id: 'drill',
      title: 'Route the question to the letter',
      blocks: [{ t: 'nav-viz', viz: 'margin-drill' }],
    },
    {
      id: 'the-figures',
      title: 'What an edition number actually promises',
      blocks: [
        {
          t: 'p',
          text: 'Editions run consecutively: edition 9 supersedes edition 8, and there is no edition 8a. If two people in a section are holding different editions, they can still work together — grid references are the same on both, because the grid is the grid — but a feature may exist on one sheet and not the other, and a *checkpoint identified by a feature* can therefore be in different places for different people. Check editions in orders, not on the ground.',
        },
        {
          t: 'dodont',
          do: [
            'Read the disclaimer’s source dates before planning a route that depends on a track or a bridge',
            'Note the contour interval before judging any slope',
            'Check the adjoining sheets diagram when your route runs near an edge, and draw the sheet number on your overlay',
            'Check everyone has the same edition',
          ],
          dont: [
            'Measure the declination diagram with a protractor',
            'Assume the bar scale is in metres — there are usually three bars and one of them is not',
            'Trust a feature near the edge of a sheet without the neighbouring sheet, since detail is sometimes thinner there',
          ],
        },
      ],
    },
  ],
  sources: [
    'Publicly published topographic sheet margins and legends (national mapping agencies).',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), marginal information chapter.',
  ],
  related: ['military/navigation/what-a-topographic-map-is', 'military/navigation/grid-references', 'military/navigation/the-three-norths'],
}

export default guide
