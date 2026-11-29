import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'In 2003 London had the worst secondary results in England. Within a decade its disadvantaged pupils were outperforming disadvantaged pupils everywhere else in the country. The London Challenge is the most studied school improvement programme in England, and the argument about what caused the turnaround is instructive in itself: the programme, the population, primary reform, or all three.',
  nutshell: [
    'A government programme, 2003–2011: **data-driven identification, school-to-school support, families of schools, and an adviser corps**.',
    'By the 2010s, **disadvantaged London pupils were well ahead** of their counterparts in the rest of England — the “London effect”.',
    'The central mechanism was **expert, credible challenge and support to named schools**, not structural reform.',
    'Rival explanations: **migration and the aspirations of newer communities**, and the earlier **National Literacy and Numeracy Strategies** in primary schools.',
    'The most defensible conclusion: **several causes compounded**, and the programme’s method — diagnose, pair, support, follow up — is the part that transfers.',
  ],
  sections: [
    {
      id: 'what',
      title: 'What the programme actually did',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Families of schools', body: 'Schools grouped with genuinely similar intakes, with results shared openly. A school could no longer explain away performance by its catchment when a statistical twin was doing better.' },
            { title: 'London Challenge advisers', body: 'A small group of experienced, credible practitioners with authority to broker support, diagnose problems and hold schools to account. Their standing with heads is cited by every evaluation.' },
            { title: 'Keys to Success schools', body: 'The lowest-performing schools were identified individually and given a bespoke package: a review, a named partner school, targeted funding and frequent monitoring.' },
            { title: 'School-to-school support', body: 'Strong schools paired with weaker ones, with leaders released to work across them. Improvement treated as a professional transfer problem rather than an inspection problem.' },
            { title: 'Teaching and leadership development', body: 'Chartered London Teacher status, leadership programmes, and investment in recruiting and keeping staff in the city.' },
            { title: 'Data in the open', body: 'Granular, comparative data used to start conversations rather than to publish league tables.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The design principle', text: 'Pressure and support in the same hand. The adviser who brokered help was also the person who would be back in six weeks to see whether anything had changed.' },
      ],
    },
    {
      id: 'results',
      title: 'What happened to results',
      blocks: [
        { t: 'p', text: 'Over the decade from 2003, the proportion of London secondary schools below the government floor standard fell sharply, and the gap between disadvantaged pupils in London and disadvantaged pupils nationally reversed. Inner London boroughs that had been among the lowest performing became among the highest, particularly for pupils eligible for free school meals.' },
        {
          t: 'table',
          head: ['Explanation', 'Evidence for', 'Evidence against'],
          rows: [
            ['The London Challenge programme', 'Ofsted’s 2010 evaluation; timing; head teachers’ accounts; comparable gains in Manchester and the Black Country where it was extended', 'Hard to separate from concurrent reforms; no randomised design'],
            ['Primary reform (literacy and numeracy strategies)', 'Burgess and others show improvement visible in London primary cohorts before the secondary programme began', 'Does not explain why London improved more than elsewhere under the same national strategies'],
            ['Changing population', 'Higher proportions of pupils from ethnic groups with strong attainment trajectories and high educational aspiration', 'Gains appear within groups as well as between them; analyses adjusting for ethnicity still find a London effect'],
            ['Teacher labour market', 'Large supply of young graduates; Teach First concentrated in London', 'Also high turnover and cost of living'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The attribution problem', text: 'Almost every national improvement story has this shape: a programme, a demographic change and a prior reform arriving together. Claims that any one of them caused the whole effect should be read with care, including the claims made by the people who ran the programme.' },
      ],
    },
    {
      id: 'transfer',
      title: 'What transfers',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Compare schools with genuine statistical twins', body: 'Comparison with similar intakes removes the main defence against improvement and is motivating rather than punitive.' },
            { title: '2. Use credible practitioners, not officials', body: 'The advisers worked because heads respected them. The same role filled by someone without school credibility does not function.' },
            { title: '3. Name the schools and stay with them', body: 'Identify specific schools, give bespoke support, and return. Generic programmes for all schools dilute to nothing.' },
            { title: '4. Make support concrete', body: 'A partner school, released leaders, a named person — not a conference.' },
            { title: '5. Keep pressure and support together', body: 'Support alone is ignored; pressure alone produces gaming. The combination is the mechanism.' },
            { title: '6. Allow years, not terms', body: 'The programme ran for most of a decade. Reform cycles shorter than three years mostly measure disruption.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Afterwards', text: 'The programme ended in 2011 and the structures were dismantled. London’s advantage persisted for some years and later analyses suggest the gap has narrowed as other regions improved and London’s cost pressures grew. Whether a system can hold an improvement after the machinery that produced it is removed is the open question this case leaves.' },
      ],
    },
  ],
  sources: [
    'Ofsted (2010). London Challenge.',
    'Hutchings, M. et al. (2012). Evaluation of the City Challenge programme. Department for Education.',
    'Burgess, S. (2014). Understanding the success of London’s schools. CMPO Working Paper.',
    'Greaves, E., Macmillan, L. & Sibieta, L. (2014). Lessons from London schools for attainment gaps and social mobility. Social Mobility and Child Poverty Commission.',
  ],
  related: ['teaching/case-studies/finland', 'teaching/concepts/school-leadership', 'teaching/case-studies/michaela-and-no-excuses', 'teaching/concepts/school-climate-and-culture'],
}

export default guide
