import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Between the late 1960s and the late 1970s, thousands of schools in Britain, the United States, Australia and Canada were built or converted without internal walls. The open-plan school was the architecture of progressive education, and within a decade most of the walls were being put back. The episode recurs: open-plan “learning commons” are being built again, and the same evidence applies.',
  nutshell: [
    'The idea: remove walls to enable **team teaching, flexible grouping and child-led learning**.',
    'In practice, the binding constraint was **noise and visual distraction**, which fell hardest on the children least able to filter it.',
    'Research reviews of the era found **no consistent attainment advantage** and persistent problems with acoustics and teacher workload.',
    'Most schools **reinstated partitions** within a decade, often informally with cupboards and screens first.',
    'The enduring findings are about **acoustics, light, temperature and ownership of space** — which are well evidenced and widely ignored.',
  ],
  sections: [
    {
      id: 'idea',
      title: 'Where the idea came from',
      blocks: [
        { t: 'p', text: 'England’s Plowden Report (1967) endorsed child-centred primary education, and architecture followed the pedagogy. If children were to move between activities, work in groups of varying size and be guided rather than instructed, walls looked like an obstacle. Open plan was also cheaper to build and promised flexibility as rolls changed.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The pedagogical case', body: 'Team teaching, mixed-age grouping, learning areas rather than classrooms, visibility of practice between teachers.' },
            { title: 'The economic case', body: 'Fewer walls, fewer corridors, more usable floor area per pound, and adaptability as cohorts changed.' },
            { title: 'The professional case', body: 'Teachers would learn from seeing each other teach — a genuine benefit that later forms of open practice have pursued more successfully.' },
            { title: 'The assumption', body: 'That the physical arrangement would produce the pedagogy. In most cases the pedagogy did not change, and the arrangement simply made the existing pedagogy harder.' },
          ],
        },
      ],
    },
    {
      id: 'what',
      title: 'What went wrong',
      blocks: [
        {
          t: 'table',
          head: ['Problem', 'Mechanism', 'Who it hurt most'],
          rows: [
            ['Noise', 'Several classes in one volume; speech is the hardest noise to ignore because it is processed involuntarily', 'Children with hearing loss, language disorders, ADHD, and those learning in a second language'],
            ['Visual distraction', 'Movement in peripheral vision pulls attention', 'Younger children and those with attention difficulties'],
            ['Loss of teacher voice', 'Teachers raised their voices; voice strain and fatigue rose', 'Teachers, measurably'],
            ['Constrained pedagogy', 'Teachers avoided whole-class exposition, drama, music and discussion to avoid disturbing neighbours', 'Everyone, invisibly'],
            ['No ownership', 'No space to display work, store materials, or build the identity of a class', 'Class cohesion and routines'],
            ['Interpersonal strain', 'Team teaching imposed on people who had not chosen each other', 'Staff retention'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'The acoustics evidence is solid', text: 'Studies consistently show that background noise and reverberation impair children’s listening comprehension more than adults’, and that the penalty is greatest for the youngest children and for anyone with a hearing or language difficulty. This is one of the better-established findings in educational environment research, and it did not depend on the open-plan debate.' },
      ],
    },
    {
      id: 'evidence',
      title: 'What the research actually found',
      blocks: [
        { t: 'p', text: 'Reviews from the late 1970s and early 1980s, including a widely cited meta-analytic review by Giaconia and Hedges, found that open education produced small negative effects on standardised attainment and small positive effects on attitudes, creativity and independence — with enormous variation depending on what “open” meant in each study. The space and the pedagogy were conflated throughout, which is the methodological heart of the problem.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Open space versus open pedagogy', body: 'Many open-plan schools taught traditionally; many traditional buildings ran open pedagogy. Studies that separate the two find the pedagogy matters and the walls matter mainly through noise.' },
            { title: 'The HEAD study', body: 'Barrett and colleagues, examining 153 UK primary classrooms, attributed around 16 per cent of the variation in pupil progress to physical classroom factors — chiefly light, temperature, air quality, ownership and flexibility, not openness.' },
            { title: 'Modern learning environments', body: 'Recent evaluations of flexible and open learning spaces in Australia and New Zealand report the same acoustic complaints, with better outcomes where teachers were trained in team teaching and where acoustic treatment was taken seriously.' },
            { title: 'What has survived', body: 'Breakout spaces attached to classrooms, glazed internal walls for visibility without noise, and moveable partitions — the compromises the original experiment produced.' },
          ],
        },
      ],
    },
    {
      id: 'now',
      title: 'What to take into a classroom today',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Treat acoustics as a teaching issue: soft furnishings, closed doors, and never competing with another class.',
            'Check that every child can hear you from their seat, and seat children with hearing or language needs accordingly.',
            'Control visual distraction in the field behind you: a busy wall behind the teacher costs attention all lesson.',
            'Light and temperature are not comfort issues; both have measurable effects on performance.',
            'Give the class ownership of the space: displayed work, named places, a stable arrangement.',
            'If you teach in an open or flexible space, agree protocols with neighbouring teachers — timing of exposition, signal volume, who uses the shared area when.',
            'Be sceptical when a building promises a pedagogy. Buildings permit; they do not teach.',
          ],
        },
        { t: 'quote', text: 'The walls came down for a pedagogy that mostly did not arrive, and went back up for a noise that always had.', by: 'The short version' },
      ],
    },
  ],
  sources: [
    'Giaconia, R. M. & Hedges, L. V. (1982). Identifying features of effective open education. Review of Educational Research, 52(4).',
    'Barrett, P., Davies, F., Zhang, Y. & Barrett, L. (2015). The impact of classroom design on pupils’ learning: final results of a holistic, multi-level analysis. Building and Environment.',
    'Shield, B. & Dockrell, J. E. (2008). The effects of environmental and classroom noise on the academic attainments of primary school children.',
    'Central Advisory Council for Education (1967). Children and their Primary Schools (the Plowden Report).',
  ],
  related: ['teaching/classroom-management/space-seating-and-technology', 'teaching/philosophies/progressivism', 'teaching/special-education/needs/sensory', 'teaching/case-studies/summerhill'],
}

export default guide
