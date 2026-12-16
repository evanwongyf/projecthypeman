import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A bearing and a pace count will get you within a few per cent. On a two-kilometre leg a few per cent is fifty metres — nothing in open country, and everything when the objective is a culvert in a treeline at two in the morning. Route planning is the set of habits that closes that gap.',
  nutshell: [
    '**Attack point** is the highest-value habit in navigation: go confidently to a big feature near the objective, then run one short exact leg from there.',
    '**Handrail** a linear feature whenever one runs your way — faster than a bearing, and it cannot be lost.',
    '**Aim off** deliberately to one side when the objective sits on a line, so you know which way to turn when you hit it.',
    '**Catching feature** beyond the objective: something unmissable that tells you that you have overshot.',
    'Error grows with the **length of the leg you are relying on**, and with nothing else. That is the whole argument for breaking a long leg.',
  ],
  sections: [
    {
      id: 'techniques',
      title: 'Making a bearing survive the ground',
      blocks: [{ t: 'nav-viz', viz: 'techniques' }],
    },
    {
      id: 'the-arithmetic',
      title: 'How far off you will be',
      lead: 'One mil of bearing error is one metre at a kilometre. Pull the sliders and the case for attack points makes itself.',
      blocks: [
        { t: 'nav-viz', viz: 'error-growth' },
        {
          t: 'math',
          tex: 'e_{\\perp} \\approx d \\times \\frac{\\theta_{\\text{mils}}}{1000} \\qquad e_{\\parallel} \\approx d \\times \\frac{p\\%}{100}',
          caption: 'Across-track error from bearing, along-track error from pacing. Both are proportional to leg length, which is why halving the leg halves the search you do on arrival.',
        },
      ],
    },
    {
      id: 'route-card',
      title: 'The route card',
      lead: 'Written before you move, and written so a tired person can read it by red light.',
      blocks: [
        { t: 'nav-viz', viz: 'route-card' },
        {
          t: 'checklist',
          items: [
            'One line per leg — if a leg needs a sentence of explanation, it is two legs',
            'Bearing in both grid and magnetic, so nobody converts in the field',
            'Distance in metres and in your own paces for this ground',
            'What the ground does: climb, going, anything that will slow you',
            'A catching feature for every leg, without exception',
            'An attack point for any objective smaller than about a hundred metres across',
            'Grid references for each checkpoint, in case the card is lost and the plan has to be rebuilt',
          ],
        },
      ],
    },
    {
      id: 'choosing-the-line',
      title: 'Choosing the line',
      blocks: [
        {
          t: 'p',
          text: 'The shortest line is almost never the right one. Contours, cover and the going decide the route; the straight line is just the first guess. Read [contours and relief](@military/navigation/contours-and-relief) onto your route before you commit: a leg that crosses three re-entrants is three climbs, and a leg along a spur is one.',
        },
        {
          t: 'dodont',
          do: [
            'Leave a handrail at a known point, decided in advance, not when it feels right',
            'Break any leg over about a kilometre at a feature you cannot miss',
            'Plan the night legs on the simplest ground, and the complicated navigation for daylight if you have the choice',
            'Walk the first hundred metres of a bearing on a visible object, then re-sight — a leg walked in short sighted stretches holds the line far better than one walked watching the compass',
          ],
          dont: [
            'Route along the obvious line — a valley floor or a track — without deciding that being seen there is acceptable',
            'Rely on a vegetation boundary as a handrail; they move between editions',
            'Count paces and hold a bearing and read ground all at once, alone — split the jobs across the pair',
          ],
        },
      ],
    },
    {
      id: 'lost',
      title: 'When you do not know where you are',
      lead: 'Everybody gets lost. The difference between a navigator and a passenger is what happens in the first two minutes, and those two minutes are a procedure you can rehearse sitting down.',
      blocks: [
        { t: 'nav-viz', viz: 'lost-drill' },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Say it out loud',
          text: 'Uncertainty announced is a navigation problem. Uncertainty hidden, walked on for another forty minutes in the hope that something will resolve it, is a search-and-rescue problem. The cost of saying "I am not sure of the position" is a minute of embarrassment, and it is the cheapest thing on this shelf.',
        },
      ],
    },
  ],
  sources: [
    'Publicly published land navigation manuals (route planning, attack points, aiming off).',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released).',
  ],
  related: ['military/navigation/fixing-your-position', 'military/navigation/navigation-aids', 'military/navigation/contours-and-relief'],
}

export default guide
