import type { ArchiveNode } from '../topics'

// Military fieldcraft: general infantry fieldcraft and battle-drill concepts, written for
// someone revising ahead of Singapore National Service field training (commonly called
// IFC, individual field craft). This covers publicly known, widely taught infantry
// fundamentals (fire and movement, individual movement technique, contact drills, casualty
// classification, radio reporting) at a conceptual level, it is not a reproduction of any
// restricted training manual, and it is never a substitute for live instruction, your
// unit's current SOPs, or your instructors' safety directions.

export const MILITARY: ArchiveNode = {
  slug: 'military',
  title: 'Military fieldcraft',
  blurb: 'General infantry fieldcraft for Singapore NS field camp revision: fire and movement, individual movement technique, contact drills, SITREPs, and casualty classification, concepts, not a substitute for your instructors.',
  glyph: '✪',
  color: 'color-mix(in srgb, var(--mustard) 50%, var(--teal))',
  tags: ['military', 'national service', 'ns', 'ifc', 'field camp', 'bmt', 'fieldcraft', 'sitrep', 'fire and movement', 'saf'],
  children: [
    {
      slug: 'start-here',
      title: 'Start here',
      blurb: 'What is on this shelf, how it relates to actual field camp, and what it is not.',
      minutes: 5,
      glyph: '★',
      tags: ['beginner', 'overview', 'roadmap', 'safety'],
    },
    {
      slug: 'fieldcraft',
      title: 'Individual fieldcraft',
      blurb: 'Reacting to fire, moving under observation, and staying hidden, the individual skills everything else builds on.',
      glyph: '☗',
      tags: ['fieldcraft', 'imt', 'camouflage', 'movement'],
      children: [
        { slug: 'imt-and-contact-reaction', title: 'Individual movement technique: reacting to effective fire', blurb: 'Going from standing to a stable firing position fast, and why the first move under fire is always down, with a step-by-step animated sequence.', minutes: 8, tags: ['imt', 'proning', 'react to fire', 'contact'] },
        { slug: 'reaction-to-enemy-fire', title: 'IFC 3: Reaction to enemy fire', blurb: 'Prone down, cover, target indication, fire and movement or disengaging, plus artillery and night reactions, revision notes from the IFC 3 module.', minutes: 8, tags: ['ifc 3', 'reaction to enemy fire', 'target indication', '4 second rule', 'disengage', 'smoke screen', 'artillery', 'night', 'flare'] },
        { slug: 'fire-and-movement', title: 'Fire and movement', blurb: 'Bounding overwatch, the 3-to-5-second rush, and why a buddy pair never moves together, with an interactive animated walkthrough.', minutes: 9, tags: ['fire and movement', 'bounding overwatch', 'buddy pair', 'rush'] },
        { slug: 'camouflage-and-concealment', title: 'Camouflage and concealment', blurb: 'The difference between cover and concealment, and the checklist (shape, shine, shadow, silhouette, spacing, movement) used to break up a human outline.', minutes: 7, tags: ['camouflage', 'concealment', 'cover', 'observation'] },
      ],
    },
    {
      slug: 'battle-drills',
      title: 'Battle drills',
      blurb: 'What a section does, together, when contact happens, including the hardest case: a defended position being overrun.',
      glyph: '⚑',
      tags: ['battle drills', 'contact drill', 'overrun', 'casualties'],
      children: [
        { slug: 'contact-drills', title: 'Contact drills: reacting as a section', blurb: 'The sequence from first contact to a decision, fight through, call for support, or break contact, with an interactive branching walkthrough.', minutes: 9, tags: ['contact drill', 'fire superiority', 'break contact'] },
        { slug: 'enemy-overrun-and-defence', title: 'If a position is overrun', blurb: 'Defence in depth, the final protective fire line, and why every defensive plan needs a rally point, with a step-by-step diagram.', minutes: 8, tags: ['overrun', 'defence', 'final protective fire', 'rally point'] },
        { slug: 'casualty-care-and-classification', title: 'Casualty classification: KIA, WIA, MIA and triage', blurb: 'What each casualty term actually means, the standard triage categories, and an interactive triage tool based on the publicly documented START method.', minutes: 9, tags: ['kia', 'wia', 'mia', 'triage', 'casualty', 'start'] },
      ],
    },
    {
      slug: 'navigation',
      title: 'Map and compass',
      blurb: 'Military topography from the sheet up: the margin, the four symbol families, grid references, scale and distance, contours and landform, the three norths, the prismatic compass, and fixing your position on the ground.',
      glyph: '◬',
      tags: ['navigation', 'topography', 'map reading', 'compass', 'grid reference', 'contours', 'bearing', 'resection', 'protractor', 'pace counting'],
      children: [
        { slug: 'what-a-topographic-map-is', title: 'What a topographic map is', blurb: 'A map that shows the shape of the ground as well as what is on it, and the four-colour rule that lets you place any symbol into a family before reading the legend, with the sheet this whole shelf is drawn from.', minutes: 8, tags: ['topographic map', 'colour rule', 'relief', 'cultural', 'hydrography', 'vegetation'] },
        { slug: 'marginal-information', title: 'Marginal information', blurb: 'The sixteen lettered items round the edge of a sheet, each one the answer to a question you will ask in the dark, with every item as a clickable hotspot and a drill that routes questions to letters.', minutes: 10, tags: ['margin', 'sheet name', 'edition', 'legend', 'declination diagram', 'bar scale', 'adjoining sheets', 'projection'] },
        { slug: 'conventional-signs', title: 'Conventional signs and symbols', blurb: 'The whole key, searchable, drawn rather than listed, with the pairs that actually get confused set side by side and the discriminator spelled out, plus the identification drill on a real extract.', minutes: 12, tags: ['symbols', 'conventional signs', 'legend', 'trig point', 'mangrove', 'identification drill'] },
        { slug: 'grid-references', title: 'Grid references', blurb: 'Eastings before northings, the line on the left and the line below, tenths by estimation, and why a six-figure reference is a hundred-metre box and not a point, built one rule at a time and drilled both directions.', minutes: 10, tags: ['grid reference', 'eastings', 'northings', 'six figure', 'square identification'] },
        { slug: 'scale-and-distance', title: 'Scale and distance', blurb: 'What the representative fraction means, measuring a straight line and a curved route, and reading the answer off the bar scale instead of doing arithmetic under load.', minutes: 9, tags: ['scale', 'representative fraction', 'bar scale', 'distance', 'curved line'] },
        { slug: 'contours-and-relief', title: 'Contours and relief', blurb: 'Where contours come from, the eight landforms and the two rules that separate them, slope from spacing, and cutting a cross-section through the sheet to see dead ground.', minutes: 14, tags: ['contours', 'relief', 'landform', 'ridge', 'valley', 'saddle', 'spur', 'dead ground', 'cross section', 'slope'] },
        { slug: 'the-three-norths', title: 'The three norths', blurb: 'True, grid and magnetic north, why they differ, and the one sentence that converts between them: magnetic to grid, add the grid magnetic angle.', minutes: 8, tags: ['true north', 'grid north', 'magnetic north', 'declination', 'grid magnetic angle', 'mils'] },
        { slug: 'the-prismatic-compass', title: 'The prismatic compass', blurb: 'Reading the card, the two holds and the single difference between them, calibrating out your instrument\u2019s own error, and setting the map so left on the paper is left on the ground.', minutes: 12, tags: ['prismatic compass', 'compass to cheek', 'centre hold', 'calibration', 'setting the map', 'back bearing'] },
        { slug: 'the-protractor', title: 'The protractor', blurb: 'The instrument that joins the map to the compass: measuring a grid bearing against the grid lines, and converting it before you walk it.', minutes: 7, tags: ['protractor', 'grid bearing', 'measuring', 'azimuth'] },
        { slug: 'navigation-aids', title: 'The five basic aids', blurb: 'Map, compass, protractor, pace counter and GPS: what each gives you, where each fails, and why no one of them navigates on its own. Includes measuring your own pace and Naismith on time.', minutes: 10, tags: ['navigation aids', 'pace counter', 'gps', 'naismith', 'datum'] },
        { slug: 'fixing-your-position', title: 'Fixing your position', blurb: 'Resection from three back bearings and the cocked hat it leaves, intersection to plot something you cannot reach, and why the angle of cut decides whether to believe the fix.', minutes: 11, tags: ['resection', 'intersection', 'cocked hat', 'back bearing', 'angle of cut', 'fix'] },
        { slug: 'route-planning', title: 'Planning and walking a route', blurb: 'Handrails, attack points, aiming off and catching features; how far off a leg will put you and why; the route card; and the lost drill, which is a procedure and not a feeling.', minutes: 12, tags: ['route card', 'handrail', 'attack point', 'aiming off', 'catching feature', 'lost drill', 'error'] },
        { slug: 'overlays-and-map-preparation', title: 'Overlays and map preparation', blurb: 'Folding, proofing and the four-sheet overlay stack, with the reason the anchor points appear on every single overlay, which the usual teaching shows and never explains.', minutes: 9, tags: ['overlay', 'anchor points', 'control points', 'out of bounds', 'map preparation', 'colour code'] },
      ],
    },
    {
      slug: 'communications',
      title: 'Reports and radio',
      blurb: 'Getting information up the chain quickly and in a fixed, predictable order.',
      glyph: '◈',
      tags: ['sitrep', 'radio', 'communications', 'salute'],
      children: [
        { slug: 'sitrep-and-radio-reports', title: 'SITREPs, SALUTE reports and radio basics', blurb: 'The SALUTE format for reporting the enemy, the structure of a SITREP, and basic radio discipline and prowords, with an interactive report builder.', minutes: 9, tags: ['sitrep', 'salute report', 'radio procedure', 'prowords'] },
      ],
    },
    {
      slug: 'singapore-ns',
      title: 'Singapore NS context',
      blurb: 'How this all fits into BMT and field camp specifically.',
      glyph: '◉',
      tags: ['bmt', 'field camp', 'singapore', 'ns'],
      children: [
        { slug: 'bmt-field-camp-overview', title: 'BMT field camp: what to expect', blurb: 'How field camp is generally structured, what it is testing for, and how to prepare physically and mentally, general orientation, not official scheduling or safety information.', minutes: 8, tags: ['bmt', 'field camp', 'ifc', 'preparation'] },
      ],
    },
  ],
}
