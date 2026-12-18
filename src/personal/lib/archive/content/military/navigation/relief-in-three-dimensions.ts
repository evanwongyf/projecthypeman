import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Contours are a staircase and the ground is not. Every reader of a topographic sheet is doing an interpolation in their head — filling in the slope between one ring and the next — and the interesting part of that work is not the filling in but the knowing where the filling in is wrong. This builds the ground out of the sheet one stage at a time, in the order the reasoning actually runs, and then lets you distort it on purpose.',
  nutshell: [
    'A sheet guarantees only the **surveyed points**: trig pillars, spot heights, bench marks. Everything else is interpolation.',
    'Contours are **level slices**; the surface between them is an assumption that the slope runs evenly.',
    'The assumption is wrong in exactly the places that matter \u2014 a small cliff or a ditch **between** two contours is never drawn.',
    'Drape the printed sheet over the surface and nothing is added: it is the same flat map with its third dimension put back.',
    'Hillshade turns **dead ground into shadow**, which is the same calculation you do when you choose a route off a skyline.',
    '**Vertical exaggeration is a lie every relief model tells.** At \u00d76 a one-in-nine slope looks impassable.',
  ],
  sections: [
    {
      id: 'studio',
      title: 'Seven stages from grid to lit ground',
      lead: 'Drag to orbit, scroll to zoom. Walk the stages in order — each one adds exactly one idea — then pull the exaggeration back to \u00d71 and look again.',
      blocks: [
        { t: 'nav-viz', viz: 'terrain-3d' },
        {
          t: 'p',
          text: 'Nothing in the model comes from outside the sheet. The surface is the height field the contours were cut from; the texture is the printed map, drawn from the same symbol data as every other extract on this shelf. The sequence is the argument: a grid that knows nothing about the ground, a handful of surveyed numbers, lines joining equal numbers, a surface guessed between the lines, and only then something that looks like terrain.',
        },
      ],
    },
    {
      id: 'interpolation',
      title: 'What interpolation hides',
      blocks: [
        {
          t: 'levels',
          items: [
            { name: 'Surveyed', body: 'A number someone measured. On this sheet: two trig points, three spot heights, one bench mark. Six numbers for sixty-four square kilometres.' },
            { name: 'Contoured', body: 'Lines of equal height, drawn from the survey and from photogrammetry. Honest to about half the contour interval \u2014 ten metres here.' },
            { name: 'Interpolated', body: 'The surface between the contours, assumed even. This is what a relief model, a hillshade and your mental picture are all made of.' },
            { name: 'Invented', body: 'Anything finer than the contour interval. A two-metre bank, a ditch, a terrace, a small quarry face: real, impassable, and absent from both the sheet and the model.' },
          ],
          caption: 'The model is no better than the sheet. It is only faster to read.',
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The gap between contours is where you get stopped',
          text: 'On a twenty-metre interval, a nineteen-metre cliff can sit between two contours and appear nowhere. Rendered terrain makes that absence look like smooth ground, and it looks authoritative because it is three-dimensional. A model is a reading aid for the sheet, never evidence about the ground.',
        },
      ],
    },
    {
      id: 'exaggeration',
      title: 'Vertical exaggeration, and why everything does it',
      blocks: [
        {
          t: 'p',
          text: 'Relief models, cross-sections, hiking apps and flight-simulator terrain all stretch the vertical axis, usually without saying so, because at true scale most landscapes are nearly flat. An eight-kilometre sheet with a 182 m summit on it has a relief of about two percent of its width: drawn honestly, the highest hill is a bump you would miss.',
        },
        {
          t: 'table',
          head: ['Exaggeration', 'How Bukit Tinggi reads', 'What it is really'],
          rows: [
            ['\u00d71', 'A low swell, barely a feature', 'The truth: a 168 m hill over about 1.5 km, averaging one in nine'],
            ['\u00d73', 'A recognisable hill', 'Useful for teaching shape; already lying about effort'],
            ['\u00d76', 'A steep, serious climb', 'The default on most relief models and most apps'],
            ['\u00d714', 'A mountain, visibly impassable', 'Nonsense, and exactly how it is usually rendered in a briefing deck'],
          ],
          caption: 'The slope has not changed between any two rows. Only the picture has.',
        },
        {
          t: 'math',
          tex: '\\text{average gradient} = \\frac{\\Delta h}{d} = \\frac{168\\ \\text{m}}{1500\\ \\text{m}} \\approx 0.11 \\approx 1\\ \\text{in}\\ 9',
          caption: 'A track, not a climb. Read the gradient off the contour spacing, never off a rendered view.',
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The habit',
          text: 'Whenever you are shown a three-dimensional view of ground, ask what the vertical exaggeration is. If nobody knows, it is at least \u00d73 and probably more, and the judgement you were about to make about slope should be made off the contours instead.',
        },
      ],
    },
    {
      id: 'light',
      title: 'Hillshade, dead ground and the skyline',
      blocks: [
        {
          t: 'p',
          text: 'Lighting a surface from a low sun does two useful things at once. It makes the relief legible to an eye that reads shading faster than it counts lines, and it marks the ground that cannot be seen from the light source — which is the definition of dead ground, with the sun standing in for an observer.',
        },
        {
          t: 'steps',
          items: [
            { title: 'Put the sun where the threat is', body: 'Move the sun bearing to the direction you expect to be observed from. Everything in shadow is dead ground relative to that direction.' },
            { title: 'Read the lit slopes as exposure', body: 'A slope lit from the observer\u2019s bearing is a slope they can see. A route along it is a route in view, whatever the vegetation suggests.' },
            { title: 'Check the skyline separately', body: 'Shadow tells you about visibility of the ground. The skyline tells you about silhouette, which is a different and worse exposure \u2014 and crossing a ridge puts you on it regardless of shading.' },
            { title: 'Confirm on the profile', body: 'The cross-section cutter gives the same answer numerically. Use the model to find the question and the profile to answer it.' },
          ],
        },
        { t: 'p', text: 'The profile cutter and the formal treatment of dead ground are in [Contours and relief](@military/navigation/contours-and-relief).' },
      ],
    },
  ],
  sources: [
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), relief and terrain chapters.',
    'Published cartographic literature on hypsometric tinting, hillshading and vertical exaggeration.',
  ],
  related: ['military/navigation/contours-and-relief', 'military/navigation/ground-to-map', 'military/navigation/other-kinds-of-map'],
}

export default guide
