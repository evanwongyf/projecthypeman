import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A topographic map is a map that tells you the shape of the ground as well as what is sitting on it. That second half is the whole point: a street map will get you to a road junction, and a topographic map will tell you that the junction is in dead ground, forty metres below a ridge you cannot see over, with a swamp between you and it.',
  nutshell: [
    'Topographic means **the shape of the ground is on the map** — carried by contours, heights and a handful of relief symbols.',
    'Everything on the sheet belongs to one of **four families**, and the family is told by colour before you read a single word.',
    'Black is what people built, **red** is main roads and anything needing emphasis, **brown** is relief, **blue** is water, **green** is vegetation.',
    'The colour rule cuts the legend to a quarter before you start looking, which is why it is worth more than memorising symbols.',
    'Every diagram on this shelf draws one invented sheet, *Tanjong Merbau*, generated from a single height field — so its contours, coastline and spot heights all agree with each other.',
  ],
  sections: [
    {
      id: 'the-sheet',
      title: 'The sheet this shelf is built on',
      lead: 'Nothing here is traced from a real military map. The relief is a generated height field; the coastline is that field’s zero contour; the contours are extracted from it by marching squares. That means the sheet is physically consistent — a spur really does run where the contours say it runs — and it means nothing restricted is reproduced.',
      blocks: [{ t: 'nav-viz', viz: 'sheet' }],
    },
    {
      id: 'the-colour-rule',
      title: 'The colour rule',
      lead: 'Four families, four rules. Switch three off and the fourth becomes obvious.',
      blocks: [
        { t: 'nav-viz', viz: 'colour-rule' },
        {
          t: 'table',
          head: ['Colour', 'Family', 'What it carries', 'What it is telling you'],
          rows: [
            ['Black', 'Cultural', 'Buildings, tracks, railways, boundaries, names, grid figures', 'Someone built this, or someone drew this'],
            ['Red', 'Cultural, emphasised', 'Main roads, expressways, some built-up areas, geographic border ticks', 'This matters enough to shout'],
            ['Brown', 'Relief', 'Contours, spot heights, cliffs, cuttings, embankments, sand', 'The shape of the ground'],
            ['Blue', 'Hydrography', 'Sea, rivers, streams, reservoirs, swamps, the metric grid', 'Water, and the net you measure against'],
            ['Green', 'Vegetation', 'Forest, scrub, mangrove, plantations, grassland, parks', 'What is growing, and therefore what you can see through'],
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Blue does two jobs',
          text: 'Water is blue and so is the grid. They are never confused in practice because the grid is perfectly straight and water never is — but it is worth knowing that the blue border ticks carry the metric grid while the red ones carry latitude and longitude. The margin says so, in item **p**.',
        },
      ],
    },
    {
      id: 'what-it-is-not',
      title: 'What the map does not tell you',
      blocks: [
        {
          t: 'list',
          items: [
            '**How old the ground is.** The map is as current as its newest source, and that date is printed in the margin. A track cut last year is not on it.',
            '**What the going is like.** Green says there are trees; it does not say whether you can walk through them. Vegetation symbols distinguish type, not density.',
            '**What is under the canopy.** Forest hides buildings, tracks and watercourses the surveyor could not see either.',
            '**Whether a feature is still there.** Bridges wash out, quarries close, kampongs are cleared. The symbol stays until the next edition.',
          ],
        },
        {
          t: 'p',
          text: 'None of this makes the map unreliable. It makes it a *dated statement*, and reading the date off the margin is part of reading the map. That is the first of the sixteen things in [marginal information](@military/navigation/marginal-information).',
        },
      ],
    },
    {
      id: 'the-shelf',
      title: 'How this shelf runs',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'The sheet and its margin', body: 'What is printed round the edge and what each item answers. [Marginal information](@military/navigation/marginal-information).' },
            { title: 'The symbols', body: 'The whole key, drawn, with the confusable pairs set side by side. [Conventional signs](@military/navigation/conventional-signs).' },
            { title: 'Position', body: 'Grid references in both directions — reading one off, and finding the ground from one. [Grid references](@military/navigation/grid-references).' },
            { title: 'Distance', body: 'Scale, straight lines, curved routes, the bar scale. [Scale and distance](@military/navigation/scale-and-distance).' },
            { title: 'Shape', body: 'Contours, the eight landforms, slope, and cutting a section. [Contours and relief](@military/navigation/contours-and-relief).' },
            { title: 'Direction', body: 'The three norths, then the compass, then the protractor that joins them to the map.' },
            { title: 'Putting it together', body: 'The five aids, fixing a position by resection, and planning a route you can actually walk.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Publicly published topographic map conventions and legends (civil national mapping agencies, Singapore and United Kingdom).',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released).',
  ],
  related: ['military/navigation/marginal-information', 'military/navigation/conventional-signs', 'military/navigation/contours-and-relief'],
}

export default guide
