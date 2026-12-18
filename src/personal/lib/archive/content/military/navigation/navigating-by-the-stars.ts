import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The taught syllabus lists celestial navigation and then declares it out of scope, which is reasonable for a one-day map-reading package and unhelpful the first night a compass is lost. The usable version is small: five patterns, two constructions, one daylight method, and a clear-eyed account of what the sky near the equator will and will not give you.',
  nutshell: [
    'A constellation is useful only if it yields a **line**. Recognition and use are different skills.',
    '**Orion\u2019s belt rises due east and sets due west, from every latitude on Earth**, because Orion straddles the celestial equator.',
    'The belt gives you **east\u2013west, not north**. Using it as a north reference puts you ninety degrees out.',
    '**Polaris\u2019 altitude equals your latitude**, so near the equator it sits in the haze and is useless.',
    'The **Southern Cross** gives south by extending its long axis four and a half times \u2014 and the False Cross will put you thirty degrees out.',
    'The **shadow-tip method** is the daylight equivalent: good to about ten degrees, which decides a valley but not a bearing.',
  ],
  sections: [
    {
      id: 'patterns',
      title: 'Five patterns and the line each one gives',
      lead: 'Pick a pattern, then draw the construction. The dashed line is the only part of it that navigates.',
      blocks: [
        { t: 'nav-viz', viz: 'star-finder' },
        {
          t: 'p',
          text: 'Two of these are pole-finders, one is an east\u2013west reference, one is a backup pole-finder for when the first is low, and one is a clock. Knowing which is which is most of the skill: people who learn five patterns without learning what each yields end up pointing confidently at Orion and calling it north.',
        },
      ],
    },
    {
      id: 'orion',
      title: 'Orion, the one that works everywhere',
      blocks: [
        {
          t: 'p',
          text: 'Alnilam, the middle star of the belt, lies within a quarter of a degree of the celestial equator. Any object on the celestial equator rises due east and sets due west for every observer on Earth, which makes the belt the only asterism in the sky that gives the same answer at every latitude. It is the single most useful thing in this guide for anyone operating in the tropics.',
        },
        {
          t: 'steps',
          items: [
            { title: 'Find the three', body: 'Three bright stars in a short straight line, evenly spaced. Orange Betelgeuse above one end, brilliant blue-white Rigel below the other. Nothing else in the sky resembles it.' },
            { title: 'Decide whether it is rising or setting', body: 'Rising in the east in the evening from about November; setting in the west late in the night and in the spring. Watch it for a few minutes if you are unsure \u2014 the direction of drift settles it.' },
            { title: 'Take the line, not the point', body: 'Extend the belt itself. Where it meets the horizon is close to due east on one side and due west on the other.' },
            { title: 'Turn it into north', body: 'Face the rising point: north is on your left hand, south on your right. Write that down before you need it \u2014 it is the step people get backwards.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Rising point, not current position',
          text: 'The belt marks east and west where it crosses the horizon. High in the sky it marks nothing: a star overhead has no bearing. Use it at low elevation, or extend the belt line down to the horizon rather than reading the stars themselves.',
        },
      ],
    },
    {
      id: 'poles',
      title: 'The two pole constructions',
      blocks: [
        {
          t: 'cards',
          items: [
            { title: 'The Plough to Polaris', body: 'The two stars forming the far side of the pan, away from the handle, are the pointers. Extend the line between them about five times its own length and you arrive at Polaris, which sits within three quarters of a degree of the north celestial pole. Good to a degree for foot navigation.', tag: 'north' },
            { title: 'Cassiopeia as a backup', body: 'A flattened W or M of five similar stars, on the opposite side of the pole from the Plough. When one is low the other is high, so between them something is always available. Run the pointer from the centre star through the shallower of the two Vs.', tag: 'north' },
            { title: 'Crux to the south celestial pole', body: 'Extend the long axis of the cross \u2014 Gacrux through Acrux \u2014 four and a half times its own length. There is no star at the south pole, so you drop from that empty point vertically to the horizon and that is south.', tag: 'south' },
            { title: 'The pointers confirm Crux', body: 'Rigil Kent and Hadar, two brilliant stars, sit beside the true Southern Cross. The False Cross is larger, dimmer, and has no bright pair beside it. Check for the pointers before you trust the cross you have found.', tag: 'check' },
          ],
          cols: 2,
        },
        {
          t: 'math',
          tex: '\\text{altitude of Polaris} \\approx \\text{your latitude}',
          caption: 'Which is why Polaris is a latitude instrument as well as a direction one — and why it is unavailable near the equator.',
        },
      ],
    },
    {
      id: 'latitude',
      title: 'What the sky gives you where you are',
      lead: 'Move the latitude slider. Near the equator both pole references sit in the haze band at once.',
      blocks: [
        { t: 'nav-viz', viz: 'sky-latitude' },
        {
          t: 'p',
          text: 'This is the fact that most celestial navigation teaching, written for middle latitudes, leaves out. At 1\u00b0 N, Polaris is one degree above the horizon \u2014 inside the haze, behind the trees, and bent by refraction. The south celestial pole is one degree below it. Neither is usable, and a reader who has learned only pole stars has learned nothing applicable where they are standing.',
        },
        {
          t: 'table',
          head: ['Reference', 'Near the equator', 'At 50\u00b0 N', 'At 35\u00b0 S'],
          rows: [
            ['Polaris', 'On the horizon \u2014 unusable', 'Half way up the northern sky \u2014 excellent', 'Below the horizon \u2014 absent'],
            ['Crux construction', 'Low but workable for part of the year', 'Below the horizon \u2014 absent', 'High \u2014 excellent'],
            ['Orion\u2019s belt', 'Passes overhead; use it low \u2014 excellent', 'Low in the south \u2014 good', 'Low in the north \u2014 good'],
            ['Sun rising and setting points', 'Close to due east and west all year', 'Swings widely with season', 'Swings widely with season'],
          ],
        },
      ],
    },
    {
      id: 'daylight',
      title: 'The shadow-tip method',
      blocks: [
        { t: 'nav-viz', viz: 'shadow-stick' },
        {
          t: 'p',
          text: 'The first mark is the west end and the second is the east end, in both hemispheres, because the sun moves east to west and the shadow therefore moves west to east. That relationship does not depend on which side of the equator you are on; only the question of which way you face afterwards does.',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'When not to use it',
          text: 'Near the equator and near local noon the shadow is short and swings through a large angle quickly, so the method is least reliable exactly when the sun looks most helpful. Take the sight mid-morning or mid-afternoon, and give it an hour if you can.',
        },
      ],
    },
    {
      id: 'honesty',
      title: 'What this is actually worth',
      blocks: [
        {
          t: 'table',
          head: ['Method', 'Realistic accuracy', 'What it is good for'],
          rows: [
            ['Polaris at usable latitude', '1\u20132\u00b0', 'A true north reference good enough to walk a leg on'],
            ['Crux construction', '3\u20135\u00b0', 'South to within the width of a hand at arm\u2019s length'],
            ['Orion\u2019s belt at the horizon', '3\u20135\u00b0', 'East and west, from anywhere, in any season it is up'],
            ['Shadow-tip, one hour', 'About 10\u00b0', 'Deciding which way out of a valley; not a bearing'],
            ['Shadow-tip, fifteen minutes', '15\u201320\u00b0', 'Confirming you are not walking in a circle'],
          ],
          caption: 'None of this replaces a compass. All of it beats guessing, and one of them works when the compass does not.',
        },
        {
          t: 'checklist',
          items: [
            'Can name which construction gives north, which gives south, and which gives east\u2013west',
            'Knows that Orion\u2019s belt must be read near the horizon',
            'Can state the altitude of Polaris at the operating latitude from memory',
            'Can distinguish Crux from the False Cross by the pointers',
            'Has decided, in advance, which way to face after a shadow-tip line',
            'Treats every celestial fix as a check on dead reckoning, not a replacement for it',
          ],
        },
        { t: 'p', text: 'The instruments this is a fallback for are in [The five basic aids](@military/navigation/navigation-aids), and the north references it approximates are in [The three norths](@military/navigation/the-three-norths).' },
      ],
    },
  ],
  sources: [
    'Published astronomical positions for Alnilam, Polaris and the Crux stars (celestial equator and pole relationships).',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), field-expedient direction finding.',
    'Standard published treatments of the shadow-tip and star-construction methods.',
  ],
  related: ['military/navigation/navigation-aids', 'military/navigation/the-three-norths', 'military/navigation/the-prismatic-compass'],
}

export default guide
