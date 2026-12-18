import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'There are a few hundred conventional signs and nobody memorises them. What you memorise is the four-family colour rule and the dozen pairs that actually get confused; the rest you look up in the legend, which is in the margin precisely so that you can.',
  nutshell: [
    'Signs come in three kinds: **point**, **line** and **area**. Point symbols are not to scale, line symbols are to scale along their length only, and area symbols are to scale both ways.',
    'A point symbol is drawn **centred on the thing it marks** — the dot, the centre of the triangle, the base of the tower.',
    'Learning symbols one at a time is how you end up calling a wireless mast a trigonometrical station. Learn them **in the pairs they get confused in**.',
    'Anything unusual enough to need its own symbol is defined in the legend and nowhere else.',
  ],
  sections: [
    {
      id: 'the-key',
      title: 'The whole key',
      lead: 'Searchable, drawn rather than listed. Each entry says what the symbol is on the ground, and most say how to tell it from the thing it is mistaken for.',
      blocks: [{ t: 'nav-viz', viz: 'symbol-key' }],
    },
    {
      id: 'the-three-kinds',
      title: 'Point, line and area',
      blocks: [
        {
          t: 'cards',
          items: [
            { title: 'Point', body: 'A church, a trig point, a well, a mast. Drawn larger than scale so it can be seen, so the symbol covers more ground than the feature does. Position is the symbol’s defined centre, not its outline.' },
            { title: 'Line', body: 'Roads, tracks, streams, boundaries, railways. True to scale along the line, exaggerated across it. A road drawn 0.5 mm wide on a 1:50,000 sheet would be 25 m wide on the ground.' },
            { title: 'Area', body: 'Forest, built-up areas, swamp, plantations. True to scale both ways, filled with a pattern. The boundary is a real boundary; the pattern inside is a statement of type, not of density.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Exaggeration has a consequence',
          text: 'On a 1:50,000 sheet, a symbol 2 mm across covers 100 m of ground. Two features 50 m apart cannot both be drawn at their true positions, so one gets displaced — and by convention the *harder* feature to move is kept and the softer one shifts. Roads keep their position; a building next to a road moves. In close country, treat the fine positioning of point symbols as approximate and navigate by the line features.',
        },
      ],
    },
    {
      id: 'confusable',
      title: 'The pairs that get confused',
      lead: 'This is the part the usual teaching leaves out. Each pair, side by side, with the discriminator stated.',
      blocks: [
        { t: 'nav-viz', viz: 'confusables' },
        {
          t: 'terms',
          items: [
            { term: 'Trig point vs wireless mast', def: 'The trig is a triangle with a dot at its centre and a height beside it — it is a surveyed position. The mast is a tower symbol with no height and no dot, and it is on the map because it is visible, not because it is measured. Resect from the trig, not the mast.' },
            { term: 'Spot height vs bench mark', def: 'Both carry a number. A spot height is a dot with the height of the ground at that point. A bench mark is an arrowhead against a structure, and the height is of the mark itself — usually on a wall, not on the ground.' },
            { term: 'Track vs footpath', def: 'A track is drawn with two casing lines: it will take a vehicle. A footpath is a single dashed line: it will not.' },
            { term: 'Stream vs canal', def: 'A stream wanders. A canal is straight, with parallel sides and often locks. If a blue line runs dead straight for a kilometre, it was dug.' },
            { term: 'Primary vs secondary forest', def: 'Primary is drawn with the denser, taller tree pattern; secondary with a lighter, scrubbier one. In practice the difference that matters is that secondary growth is usually *harder* to move through, not easier — the canopy is lower and the undergrowth is thicker.' },
            { term: 'Mangrove vs freshwater swamp', def: 'Mangrove sits on the coast with the tidal tick pattern; freshwater swamp is inland with the horizontal reed pattern. Both will stop you. Mangrove will also stop you on the way back out, because the tide moves.' },
          ],
        },
      ],
    },
    {
      id: 'drill',
      title: 'Identification drill',
      lead: 'A red box on an extract, four candidates, and no label to lean on.',
      blocks: [
        { t: 'nav-viz', viz: 'symbol-drill' },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Read colour, then shape, then size',
          text: 'Colour cuts the key to a quarter. Shape cuts it to a handful — a triangle, a cross, a crescent, a tower. Size and ornament pick the one. Running that order explicitly is slower for the first week and much faster forever after.',
        },
      ],
    },
  ],
  sources: [
    'Publicly published topographic map legends and conventional sign sheets (national mapping agencies, Singapore and United Kingdom).',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), topographic symbols chapter.',
  ],
  related: ['military/navigation/what-a-topographic-map-is', 'military/navigation/marginal-information', 'military/navigation/contours-and-relief'],
}

export default guide
