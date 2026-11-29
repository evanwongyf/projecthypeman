import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'How much difference does a school make? The question has a sixty-year research history that begins with the Coleman Report’s uncomfortable finding that family background explained far more variance than schools did, and continues through school effectiveness research to the modern consensus: schools matter, teachers within schools matter more, and both matter most for the students with least at home.',
  nutshell: [
    'Coleman (1966): **family background dominated** the variance in attainment. The finding was real and was widely overread as “schools do not matter”.',
    'Modern estimates: schools account for roughly **10 to 20 per cent** of the variance in attainment; **within-school variation exceeds between-school variation** in most systems.',
    'The **teacher is the largest school-level factor**, though individual teacher effects are smaller than the popular claims and unstable year to year.',
    'Effective schools research lists the correlates — leadership, expectations, climate, monitoring, time on task — which are **associations, not a recipe**.',
    'School effects are **larger for disadvantaged students**, which is the strongest argument for school improvement work.',
  ],
  sections: [
    {
      id: 'coleman',
      title: 'What Coleman actually found',
      blocks: [
        { t: 'p', text: 'Commissioned under the US Civil Rights Act and based on data from some 600,000 students, the 1966 report found that measured school resources — buildings, libraries, per-pupil spending — explained far less of the variation in attainment than family background and the composition of the student body. It was a methodological landmark and it was politically explosive, because it appeared to say that spending on schools was futile.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What it did not say', body: 'That schools make no difference. It said that the resource measures available in 1966 explained little, and that variation between schools was smaller than variation within them.' },
            { title: 'The measurement problem', body: 'Resources are a poor proxy for teaching quality. Later work with better measures finds larger school and teacher effects.' },
            { title: 'Peer composition', body: 'One of the strongest findings, and one that still drives debate about intake, segregation and school choice.' },
            { title: 'The legacy', body: 'It launched both the “schools cannot compensate for society” tradition and, in reaction, the school effectiveness movement that set out to find schools that did.' },
          ],
        },
      ],
    },
    {
      id: 'size',
      title: 'How big are school and teacher effects?',
      blocks: [
        {
          t: 'bars',
          title: 'Rough share of variance in student attainment (%)',
          decimals: 0,
          unit: '%',
          items: [
            { label: 'Student and family background', value: 60, lo: 50, hi: 75, note: 'Prior attainment, home, community' },
            { label: 'Between schools', value: 15, lo: 8, hi: 21, note: 'Larger in strongly tracked systems' },
            { label: 'Between teachers within a school', value: 10, lo: 7, hi: 15, note: 'Usually exceeds the between-school share' },
            { label: 'Unexplained and measurement error', value: 15, lo: 10, hi: 25 },
          ],
          caption: 'Indicative, and highly dependent on system and method. The robust comparison is the second and third bars: which school a child attends matters less than which classrooms they sit in.',
        },
        { t: 'callout', tone: 'note', title: 'What follows from that comparison', text: 'If within-school variation is the larger share, then the highest-leverage improvement work is inside schools — teaching quality, consistency, curriculum — rather than moving students between schools. It is also the finding most ignored by structural reform policy.' },
      ],
    },
    {
      id: 'correlates',
      title: 'The effective schools correlates, and their limits',
      blocks: [
        {
          t: 'table',
          head: ['Correlate', 'What the research associates with effectiveness', 'The caution'],
          rows: [
            ['Leadership', 'Instructional focus; leaders involved in teaching and learning, not only operations', 'Robinson’s meta-analysis puts leading teacher learning highest; effects are indirect'],
            ['High expectations', 'Communicated to all students, with support attached', 'Easy to assert on a poster; hard to detect in practice'],
            ['Climate and order', 'Safe, orderly, purposeful environment', 'Order is necessary and not sufficient; several orderly schools teach badly'],
            ['Monitoring progress', 'Frequent, used to adapt teaching', 'Becomes data collection for its own sake without the second half'],
            ['Time on task', 'Protected teaching time, efficient routines', 'More time with poor teaching buys little'],
            ['Home–school relations', 'Communication focused on learning', 'Generic involvement matters less than specific, actionable contact'],
            ['Professional community', 'Shared practice, collective responsibility', 'The mechanism most dependent on time and trust'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Correlates are not a recipe', text: 'The effective schools lists were derived by comparing schools that outperformed predictions with those that did not. That identifies features of successful schools; it does not establish that installing those features produces success. The school improvement literature exists because the recipe approach did not work.' },
      ],
    },
    {
      id: 'practice',
      title: 'What to do with this',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Prioritise reducing variation between classrooms in your own school before looking outward.',
            'Expect school effects to be modest and worth having — the honest claim is improvement, not transformation.',
            'Look hardest at the students for whom school effects are largest: those with least support outside it.',
            'Treat correlates as hypotheses to test locally, not as a checklist to install.',
            'Be sceptical of any school improvement claim that does not account for intake.',
            'Remember Coleman’s real lesson: schools cannot do it alone, and that is an argument for better social policy as well as better teaching.',
          ],
        },
        { t: 'quote', text: 'Schools make a difference, and the difference they make is unevenly distributed: it is largest for the children who need it most.', by: 'The summary that the sixty-year literature supports' },
      ],
    },
  ],
  sources: [
    'Coleman, J. S. et al. (1966). Equality of Educational Opportunity.',
    'Rutter, M. et al. (1979). Fifteen Thousand Hours: Secondary Schools and Their Effects on Children.',
    'Robinson, V. M. J., Lloyd, C. A. & Rowe, K. J. (2008). The impact of leadership on student outcomes. Educational Administration Quarterly.',
    'Scheerens, J. (2016). Educational Effectiveness and Ineffectiveness: A Critical Review of the Knowledge Base.',
  ],
  related: ['teaching/concepts/school-leadership', 'teaching/concepts/accountability', 'teaching/case-studies/london-challenge', 'teaching/equity/structural-equity'],
}

export default guide
