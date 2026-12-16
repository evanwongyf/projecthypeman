import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Contours are the hardest part of a map to learn and the only part that tells you something you cannot see for yourself. A symbol tells you there is a church; a contour tells you that you will be skylined for the last two hundred metres of your approach.',
  nutshell: [
    'A contour is a **line joining points of equal height**. Everything else follows from that one definition.',
    'Contours never cross, and they always close — if not on this sheet then on the next.',
    '**Close together, steep. Far apart, gentle.** Meaningless without the contour interval, which is in margin item **h**.',
    'The single rule that separates most landforms: a V pointing **uphill** is a valley or draw; a V pointing **downhill** is a ridge or spur.',
    'Index contours are drawn heavier and carry the figure, written so its top faces uphill — so the label tells you which way the ground rises.',
  ],
  sections: [
    {
      id: 'where-they-come-from',
      title: 'Where contours come from',
      lead: 'Flood the ground to a height and draw round the water. That is the whole construction, and going back to it will resolve any pattern you are unsure of.',
      blocks: [{ t: 'nav-viz', viz: 'contour-idea' }],
    },
    {
      id: 'the-landforms',
      title: 'The eight shapes',
      lead: 'Each drawn as contours and in profile. Six of the eight are told apart by which way a V points and whether heights rise or fall inwards.',
      blocks: [
        { t: 'nav-viz', viz: 'landforms' },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Hill and depression are the same picture',
          text: 'Closed rings inside closed rings. The only things that distinguish them are the **hachure ticks** on the inside edge of a depression, pointing into the hollow, and the direction the heights run. Check the ticks before you commit a route to a feature you think is high ground.',
        },
        {
          t: 'table',
          head: ['Shape', 'The giveaway', 'What it means for movement'],
          rows: [
            ['Hill', 'Closed rings, heights rise inwards', 'Observation, and being observed. Named and used as a common reference'],
            ['Ridge', 'Long parallel runs, Vs point downhill', 'Fast and dry, and visible for kilometres. Skyline risk'],
            ['Valley', 'Vs point uphill, usually with a stream', 'Cover and water. Also the obvious line, so it gets watched'],
            ['Spur', 'Finger reaching out and down, low on three sides', 'A way off a feature that is not the steepest line'],
            ['Saddle', 'Two ring sets with a waist between', 'The crossing place, and therefore the covered place'],
            ['Depression', 'Rings with ticks pointing inwards', 'Dead ground you can sit in'],
            ['Cliff', 'Contours merged into one band, ticks downhill', 'Impassable. A hard boundary on the route card'],
            ['Draw', 'Shallow valley, Vs uphill, pattern dies before the crest', 'Covered approach onto a feature, usually steep and overgrown'],
          ],
        },
      ],
    },
    {
      id: 'slope',
      title: 'Slope from spacing',
      blocks: [
        { t: 'nav-viz', viz: 'slope' },
        {
          t: 'p',
          text: 'Spacing only means anything once you know the interval, and the interval is a decision the publisher made about *this* sheet. Twenty metres is normal for 1:50,000; supplementary contours at 5 and 10 m are added where the ground is too flat for the main interval to say anything. On very flat ground, read the spot heights instead — contours there are too far apart to carry the shape.',
        },
      ],
    },
    {
      id: 'the-section',
      title: 'Cutting a section',
      lead: 'The exercise that turns contour reading from recall into sight: cut a line across the sheet, look at the profile, then look back at the rings and see the profile in them.',
      blocks: [
        { t: 'nav-viz', viz: 'profile' },
        {
          t: 'p',
          text: 'The dashed line is the line of sight from head height at one end to head height at the other. Where the ground pushes above it, the far end is in **dead ground**: you cannot see it and it cannot see you. Every intervisibility question in the field is this picture, drawn on a scrap of paper or imagined.',
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Dead ground cuts both ways',
          text: 'It is cover, and it is a blind spot. A position with no dead ground in front of it has no covered approach and also nowhere for you to go. Reading dead ground off contours is the main reason infantry learn contours properly rather than just well enough to pass.',
        },
      ],
    },
    {
      id: 'building-up',
      title: 'The sheet, layer by layer',
      blocks: [{ t: 'nav-viz', viz: 'relief-layers' }],
    },
    {
      id: 'drill',
      title: 'Name the landform',
      lead: 'Contours only. No labels, no symbols, no colour — which is the condition you read a map in when it matters.',
      blocks: [{ t: 'nav-viz', viz: 'landform-drill' }],
    },
  ],
  sources: [
    'Publicly published topographic sheet contour notes and relief conventions.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), elevation and relief chapter.',
  ],
  related: ['military/navigation/what-a-topographic-map-is', 'military/navigation/route-planning', 'military/fieldcraft/camouflage-and-concealment'],
}

export default guide
