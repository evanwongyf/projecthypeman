import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The protractor is the instrument that joins the other two. The map holds positions, the compass holds directions, and the protractor is what turns a line drawn between two points on paper into a number the compass can hold.',
  nutshell: [
    'The military protractor is a **square** of clear plastic, not a semicircle: scales along the edges for distance, a graduated circle in the middle for direction, and corner scales for reading references.',
    'It measures against the **grid lines**, so what comes off the paper is a **grid bearing** — always, with no exceptions.',
    'The centre goes on your position and the zero goes on **grid north**: a vertical grid line, not the edge of the paper and not the needle.',
    'A bearing measured and not converted is a bearing you cannot walk.',
  ],
  sections: [
    {
      id: 'measuring',
      title: 'Measuring a grid bearing',
      lead: 'Click the extract to move the far end of the leg. The blue dashed line is grid north through the origin.',
      blocks: [{ t: 'nav-viz', viz: 'protractor' }],
    },
    {
      id: 'the-drill',
      title: 'The drill',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Draw the leg', body: 'A pencil line from where you are to where you are going. On an overlay, not on the map.' },
            { title: 'Centre on the origin', body: 'The protractor’s centre point goes exactly on your start position.' },
            { title: 'Zero to grid north', body: 'Turn the protractor until its zero lies along a vertical grid line, pointing to the top of the sheet. The horizontal index should sit along a horizontal grid line; if it does not, the protractor is skewed.' },
            { title: 'Read where the leg crosses', body: 'Read the graduation the drawn line passes through. That is the grid bearing.' },
            { title: 'Convert', body: 'Subtract the grid magnetic angle to get the magnetic bearing you will actually walk. [The three norths](@military/navigation/the-three-norths).' },
            { title: 'Write both', body: 'Grid and magnetic, both, on the route card. Then you never convert in the field.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Two ways to be 180° out',
          text: 'Putting the zero at the bottom of the sheet instead of the top, and measuring from the destination instead of the origin. Both give you a clean, confident reading of the back bearing, and nothing about it looks wrong. Check the quadrant against the map before you believe any bearing: if the destination is north-east of you, the bearing is between 0 and 1600 mils, and if your number is not, you have made one of these two mistakes.',
        },
      ],
    },
    {
      id: 'the-other-scales',
      title: 'The other things on it',
      blocks: [
        {
          t: 'list',
          items: [
            '**Edge scales** graduated for common map scales, so a distance can be read straight off without the bar scale — useful, but check the scale printed on the edge matches the sheet.',
            '**Corner scales** for reading grid references directly: lay the corner in the grid square and read the tenths off instead of estimating them. This is how you get honest eight-figure references.',
            '**The straight edge itself**, for measuring distance and for drawing a leg.',
            '**The hole at the centre**, for marking the origin without displacing the instrument.',
          ],
        },
        {
          t: 'p',
          text: 'A protractor matched to the wrong scale is the quiet failure here. The circle is scale-independent — an angle is an angle — but every linear scale on it is not. Read the scale labels on the edge, every time you pick up an unfamiliar one.',
        },
      ],
    },
  ],
  sources: [
    'Publicly published military protractor instructions and map-reading manuals.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), azimuth measurement chapter.',
  ],
  related: ['military/navigation/the-three-norths', 'military/navigation/the-prismatic-compass', 'military/navigation/scale-and-distance'],
}

export default guide
