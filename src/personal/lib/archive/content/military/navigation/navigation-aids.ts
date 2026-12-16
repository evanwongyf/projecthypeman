import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Five instruments, and the useful thing to know about them is not what each one does but what each one cannot do. No single aid navigates. Take any one away and the others still work; lean on any one alone and you will be lost.',
  nutshell: [
    '**Map** — where everything is and what shape the ground is. Dated: a track cut last year is not on it.',
    '**Compass** — direction. Points at magnetic north, not the map’s north, and lies near metal.',
    '**Protractor** — the measurement. Gives grid bearings only, so everything it gives you needs converting.',
    '**Pace counter** — how far you have actually come. Your pace is not a constant, and that is the part that gets skipped.',
    '**GPS** — a reference, instantly. A check on your own navigation, not a replacement for it.',
  ],
  sections: [
    {
      id: 'the-five',
      title: 'The five, and where each fails',
      blocks: [{ t: 'nav-viz', viz: 'nav-aids' }],
    },
    {
      id: 'pacing',
      title: 'Pace counting',
      lead: 'Measure your own pace over a known hundred metres, both ways, and average. Then measure it again with a pack on, and again at night, because those are three different numbers.',
      blocks: [
        { t: 'nav-viz', viz: 'pace' },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Count double paces',
          text: 'Every time the same foot lands. Counting every footfall doubles the number and doubles the chance of losing the count — and you will lose it, because somebody will speak to you. Move a bead at every hundred and your hands hold the count instead of your head.',
        },
        {
          t: 'dodont',
          do: [
            'Measure your pace on the ground you will be walking, not on a parade square',
            'Keep separate figures for loaded, unloaded, uphill and night',
            'Move the bead the instant the hundred is up, not at the next convenient moment',
            'Hand the count to your buddy at a halt, out loud, so it survives you being distracted',
          ],
          dont: [
            'Use one figure for all ground — that is where the error comes from',
            'Rely on pacing for legs over about a kilometre; use time instead',
            'Count in your head while also trying to hold a bearing and watch the ground',
          ],
        },
      ],
    },
    {
      id: 'time',
      title: 'Time and distance',
      blocks: [
        { t: 'nav-viz', viz: 'time-distance' },
        {
          t: 'p',
          text: 'Naismith’s rule is old and still right: time for the distance, then add a minute for every ten metres of climb. It says nothing about descent, nothing about rest and nothing about the slowest man in the section. Add those yourself, and write the figure you actually plan on the route card — not the one the rule gave you.',
        },
      ],
    },
    {
      id: 'gps',
      title: 'The GPS, honestly',
      blocks: [
        { t: 'nav-viz', viz: 'datum' },
        {
          t: 'list',
          items: [
            '**Batteries.** The only aid on the list with a failure mode that is a flat battery.',
            '**Canopy and terrain shadow.** Under primary forest or in a steep valley, the fix degrades or disappears, and those are exactly the places navigation is hard.',
            '**Datum.** A receiver set to the wrong datum gives an internally perfect reference hundreds of metres from where the map puts it, and it will not warn you.',
            '**The habit.** A navigator who stops reading ground stops being able to. Use it to confirm a position you have already worked out — that way the skill survives and the check is still a real check.',
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'A confirmation, not an answer',
          text: 'The discipline worth building: work out where you think you are, say it out loud or write it down, and only then look at the receiver. If you look first, you have not navigated — you have read a number, and you have learned nothing about the ground you just crossed.',
        },
      ],
    },
  ],
  sources: [
    'Publicly published navigation aid handling instructions and user guides.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released).',
    'Naismith, W. (1892). Rule of thumb for hill walking time, as commonly published.',
  ],
  related: ['military/navigation/the-prismatic-compass', 'military/navigation/route-planning', 'military/navigation/scale-and-distance'],
}

export default guide
