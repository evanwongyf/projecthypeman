import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Every map is a decision about what to leave out, and the omission is what will catch you. Naming it is therefore more useful than admiring the detail. Five products besides the 1:50,000 sheet turn up in practice, and each one is best described by the question it refuses to answer.',
  nutshell: [
    'Scale decides **generalisation**: anything smaller than about half a millimetre on the paper is simply not there.',
    'A 1:25,000 sheet is **four times the paper** for the same ground \u2014 better detail, unmanageable coverage.',
    'A 1:250,000 graphic is for **movement**, not navigation: the re-entrant you planned to use does not exist on it.',
    'Imagery shows what is there **today** and says nothing whatever about **height**. Shadow is a liar about slope.',
    'A chart draws the land only where it helps you fix from seaward, and reduces everything to a **stated tidal datum**.',
    'A field sketch is the only product that records a **point of view** rather than a plan.',
  ],
  sections: [
    {
      id: 'families',
      title: 'Six products over the same square kilometre',
      lead: 'Each sketch is schematic, at the grain the product would actually carry.',
      blocks: [
        { t: 'nav-viz', viz: 'map-families' },
      ],
    },
    {
      id: 'generalisation',
      title: 'What scale throws away',
      blocks: [
        {
          t: 'p',
          text: 'A cartographer cannot draw a line thinner than it can be printed and read, which in practice is about 0.1 mm, and cannot place two features closer than they can be told apart, about 0.4 mm. Those two numbers, multiplied by the scale, are the resolution of the sheet.',
        },
        {
          t: 'table',
          head: ['Scale', '0.4 mm on the ground', 'First thing to disappear', 'Sheet for 8 \u00d7 8 km'],
          rows: [
            ['1:25,000', '10 m', 'Individual trees, narrow ditches', 'About a third of a sheet'],
            ['1:50,000', '20 m', 'Field boundaries, small buildings, minor banks', 'A quarter sheet'],
            ['1:100,000', '40 m', 'Tracks, streams, small settlements merge', 'A hand\u2019s width'],
            ['1:250,000', '100 m', 'Everything you navigate by on foot', 'A matchbox'],
          ],
          caption: 'Generalisation is not sloppiness. It is the only way to fit a country on a table.',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Displacement, not just omission',
          text: 'When a road and a railway run side by side closer than the symbols can be drawn, the cartographer moves one of them. On a 1:250,000 graphic that displacement can be a hundred metres or more, and the river that appears to run beside the road may actually run under it. Smaller scales do not merely lose detail: they relocate it.',
        },
      ],
    },
    {
      id: 'imagery',
      title: 'Imagery, and the two things it cannot do',
      blocks: [
        {
          t: 'p',
          text: 'An orthophoto is the only product on this list that is current rather than surveyed, which makes it the right tool for confirming a sheet before you rely on it. It shows the new building, the felled plantation, the track nobody mapped, and the going \u2014 whether a field is stubble or plough.',
        },
        {
          t: 'dodont',
          do: [
            'Use imagery to check the sheet\u2019s vegetation, buildings and tracks',
            'Use it to brief people who have never seen the ground',
            'Note the capture date, which is the imagery equivalent of a survey date',
            'Lay contours or hillshade over it before drawing any conclusion about slope',
          ],
          dont: [
            'Read slope off shadow \u2014 shadow length depends on sun angle, not gradient',
            'Assume a path visible from above is passable on the ground',
            'Navigate off imagery with no grid or graticule on it',
            'Mistake a cloud shadow for ground, or a dry riverbed for a track',
          ],
        },
      ],
    },
    {
      id: 'chart',
      title: 'Charts, datums and where the land is',
      blocks: [
        {
          t: 'p',
          text: 'A nautical chart is built from a different question: not what is the ground like, but what is under me and what can I fix on. Heights on a chart are above one datum and depths below another, and the coastline is drawn at a third. Three datums, all printed, all different.',
        },
        {
          t: 'terms',
          items: [
            { term: 'Chart datum', def: 'The level soundings are reduced to, usually the lowest astronomical tide. Depths on the chart are the shallowest you should expect, not the depth now.' },
            { term: 'Drying height', def: 'Ground that is above water at low tide and below it at high \u2014 printed underlined. In mangrove and over tidal flats this can be a band hundreds of metres wide.' },
            { term: 'Mean sea level', def: 'The datum land heights are usually given from, including every spot height on your topographic sheet. Not the same as chart datum, and the difference matters where the two products meet.' },
            { term: 'Coastline', def: 'Drawn at the high-water line on a topographic sheet and sometimes elsewhere on a chart. The edge of the land you navigate to may not be where either shows it, at the tide you arrive at.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'A coast is a time-dependent feature',
          text: 'Everything else on a sheet stays where it is drawn. The coast does not. In mangrove, over sand flats and in estuaries, the land can move a few hundred metres twice a day, and the tidal datum in the margin is the only thing that tells you which version you are holding.',
        },
      ],
    },
    {
      id: 'sketch',
      title: 'The field sketch',
      blocks: [
        {
          t: 'p',
          text: 'A panorama sketch records what one person could see from one place at one time, with ranges, bearings and arcs annotated. It has no scale and no grid, and it is the right product precisely when a sheet is the wrong one: handing over an observation post, describing an arc of fire, or recording ground whose important features are all smaller than the sheet can carry.',
        },
        {
          t: 'steps',
          items: [
            { title: 'Fix the frame first', body: 'Note where you are standing, as a grid reference, and the bearings of the left and right edges of the sketch. Without those three numbers the sketch is a drawing, not a record.' },
            { title: 'Draw the skyline, then the layers', body: 'Nearest skyline last, so each layer sits in front of the one behind. Outline only \u2014 no shading, no detail inside the shapes yet.' },
            { title: 'Mark what matters, name what you can', body: 'Features that constrain movement or observation. Give each a bearing and an estimated range.' },
            { title: 'Annotate dead ground explicitly', body: 'The gaps between layers. Writing *dead ground* across a gap is the single most useful thing on a handover sketch, and the thing most often left off.' },
          ],
        },
        { t: 'p', text: 'Matching a real view to a sheet, which is the skill the sketch is built on, is in [Matching ground to map](@military/navigation/ground-to-map).' },
      ],
    },
  ],
  sources: [
    'Publicly published topographic and joint operations graphic sheet specifications.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), map types and terrain association.',
    'Published hydrographic office conventions on chart datum and drying heights.',
  ],
  related: ['military/navigation/what-a-topographic-map-is', 'military/navigation/ground-to-map', 'military/navigation/map-indicators'],
}

export default guide
