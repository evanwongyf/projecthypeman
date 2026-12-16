import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Two problems, one piece of geometry. Resection answers "where am I" from things you can see. Intersection answers "where is that" from places you know. Both are three bearings and a ruler, and both live or die on the angle the lines cross at.',
  nutshell: [
    '**Resection**: bearings *to* known landmarks, converted to grid, turned into back bearings, drawn *from* the landmarks. Where they meet is you.',
    '**Intersection**: bearings *from* two known positions to an unknown thing. Where they meet is it.',
    'Three lines rarely meet at a point. The small triangle they enclose is the **cocked hat**, and its size is the honest statement of how well you know where you are.',
    'Two landmarks give a crossing with **no check at all**. The third is what tells you whether to believe it.',
    'Pick landmarks **spread around you**. Two in nearly the same direction cross at a shallow angle, and the fix slides along the line.',
  ],
  sections: [
    {
      id: 'resection',
      title: 'Resection: finding yourself',
      lead: 'Click the map to move where you really are, then put an error on the bearings and watch the cocked hat open up.',
      blocks: [
        { t: 'nav-viz', viz: 'resection' },
        {
          t: 'steps',
          items: [
            { title: 'Set the map', body: 'Properly. Everything after this assumes it.' },
            { title: 'Identify three features', body: 'Things you can see *and* name on the map, spread around you — ideally 60° or more apart. Trig points, masts, summits, a lighthouse, a quarry. Identified, not assumed.' },
            { title: 'Take a bearing to each', body: 'Compass-to-cheek, three readings, middle one. Write them down as you go.' },
            { title: 'Convert each to grid', body: 'Add the grid magnetic angle. Do all three before you draw anything, so you are not switching tasks mid-plot.' },
            { title: 'Turn each into a back bearing', body: 'Add 3200 mils; take 6400 off if it overflows. This is the direction from the landmark to you.' },
            { title: 'Draw each from its landmark', body: 'Protractor centred on the landmark, zero on grid north, line out along the back bearing.' },
            { title: 'Read the cocked hat', body: 'You are inside the triangle the three lines make. If it is tight, take its centre. If it is large, your bearings or your identifications are wrong — and the triangle will not tell you which.' },
          ],
        },
      ],
    },
    {
      id: 'intersection',
      title: 'Intersection: plotting something else',
      blocks: [
        { t: 'nav-viz', viz: 'intersection' },
        {
          t: 'p',
          text: 'The same geometry run forwards instead of backwards. You know where you are; you want the reference of something you can see but cannot walk to — a feature across a valley, a position to report, a target. Take a bearing from two separated positions, convert both to grid, and draw both forwards. Where they cross is the thing.',
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The angle of cut decides everything',
          text: 'Near 90° the fix is sharp and a small bearing error moves it very little. Below about 30° the lines graze each other and the same error slides the crossing a long way along the line. That is why an observer wants his two positions well separated, and why a resection wants its landmarks spread round the horizon rather than bunched in front of him.',
        },
      ],
    },
    {
      id: 'when-you-cannot',
      title: 'When you cannot see three things',
      blocks: [
        {
          t: 'list',
          items: [
            '**Two landmarks and a linear feature.** One bearing plus "I am on this track" gives a fix at the crossing. Cheap and often available.',
            '**One landmark and a linear feature.** Same idea with less confidence: a bearing to a hill, crossed with the stream you are standing in.',
            '**A linear feature and a height.** A track plus a spot height, or a track plus the slope you can feel, narrows it to a short stretch.',
            '**Nothing at all.** Then do not invent a landmark. Go to a handrail — walk a deliberate bearing to something you cannot miss, and fix yourself there. [Route planning](@military/navigation/route-planning) covers this.',
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Misidentification does not show in the cocked hat',
          text: 'If you take a bearing to the wrong hill, the arithmetic is perfect and the triangle can still close tightly. A tight cocked hat means your bearings were *consistent*, not that they were right. The only guard is identifying the landmark properly before you sight it — by its shape, its height and its relation to other features, not by it being roughly where you expected a hill.',
        },
      ],
    },
  ],
  sources: [
    'Publicly published land navigation manuals (resection and intersection procedures).',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), field-expedient methods chapter.',
  ],
  related: ['military/navigation/the-prismatic-compass', 'military/navigation/route-planning', 'military/navigation/grid-references'],
}

export default guide
