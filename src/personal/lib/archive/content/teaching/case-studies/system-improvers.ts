import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Finland and Singapore are the famous cases, and both are hard to copy because the explanation runs through decades of institution building. Three less-discussed systems — Poland, Estonia and Ontario — improved measurably within about a decade, from ordinary starting points, using identifiable policies. They are the better case studies for anyone asking what a system can actually change.',
  nutshell: [
    '**Poland** delayed tracking by a year and raised expectations for the lowest-attaining students; PISA scores rose sharply from 2000 to 2012.',
    '**Estonia** combined an equitable, coherent curriculum with high teacher autonomy and early digital infrastructure, and now leads Europe in PISA.',
    '**Ontario** raised literacy and numeracy and cut the dropout rate through a sustained, non-punitive capacity-building strategy with the teaching unions rather than against them.',
    'Common features: **a small number of priorities held for a decade**, **investment in teaching capacity**, and **data used to support rather than to punish**.',
    'Common caveat: all three show that gains can **stall or reverse** when attention moves elsewhere.',
  ],
  sections: [
    {
      id: 'poland',
      title: 'Poland: delaying selection',
      blocks: [
        { t: 'p', text: 'Poland’s 1999 reform created a three-year comprehensive lower secondary school (gimnazjum), delaying the point at which students were separated into academic and vocational routes by one year, and introduced a new core curriculum and external examinations. PISA scores rose substantially between 2000 and 2012, with the largest gains among the lowest-performing students.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What changed', body: 'One extra year of common general education for everyone; a new curriculum; external assessment; more school autonomy with accountability.' },
            { title: 'What the evidence attributes it to', body: 'Economists including Jakubowski have attributed a significant part of the gain to the delay in tracking: the students who would have gone to vocational schools gained most.' },
            { title: 'The caveat', body: 'Other changes were simultaneous, and later reforms partly reversed the structure — the gimnazjum was abolished from 2017, which is itself an instructive political footnote.' },
            { title: 'The transferable point', body: 'Where selection happens early, delaying it tends to raise the bottom without lowering the top. This is one of the better-evidenced structural findings in education policy.' },
          ],
        },
      ],
    },
    {
      id: 'estonia',
      title: 'Estonia: equity as the strategy',
      blocks: [
        { t: 'p', text: 'Estonia emerged from the Soviet system with limited resources and now performs at or near the top of European PISA rankings, with an unusually small gap between its highest and lowest performers and a weak link between socio-economic background and results.' },
        {
          t: 'table',
          head: ['Feature', 'Detail'],
          rows: [
            ['Comprehensive schooling', 'No early selection; students stay together through basic education'],
            ['Teacher autonomy', 'A national curriculum framework with substantial freedom at school level; relatively little inspection'],
            ['Free school meals and textbooks', 'Removing the small costs that fall hardest on poorer families'],
            ['Early childhood participation', 'High enrolment in subsidised preschool, widely cited as part of the equity picture'],
            ['Digital infrastructure', 'Early and systematic — e-school, digital materials — which also proved valuable during the pandemic'],
            ['Modest teacher pay', 'A persistent weakness: recruitment and the age profile of the workforce are policy concerns'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'Why Estonia is interesting', text: 'It achieves top results with moderate spending per student, strong equity and relatively low pressure — a combination the East Asian high performers do not match. It is the counterexample to the claim that high performance requires high pressure.' },
      ],
    },
    {
      id: 'ontario',
      title: 'Ontario: capacity building',
      blocks: [
        { t: 'p', text: 'From 2003, Ontario pursued a small number of goals — raise literacy and numeracy in primary, raise high school graduation, build public confidence — over more than a decade, with a strategy designed by Michael Fullan and colleagues that deliberately avoided naming and shaming.' },
        {
          t: 'steps',
          items: [
            { title: '1. A few goals, held for years', body: 'Three priorities, publicly stated, with targets and no addition of new initiatives each year.' },
            { title: '2. A dedicated unit', body: 'The Literacy and Numeracy Secretariat, with field staff working alongside schools rather than inspecting them.' },
            { title: '3. Capacity before accountability', body: 'Coaching, shared practice and resources for struggling schools, with intervention only where support had been tried.' },
            { title: '4. Partnership with the unions', body: 'A deliberate shift after the conflict of the 1990s, which bought the stability the strategy needed.' },
            { title: '5. Dropout strategy', body: 'Student success teachers in every secondary school, individual tracking, and alternative routes to graduation. Graduation rates rose substantially.' },
            { title: '6. Data for improvement', body: 'Assessment results used in school-level conversations rather than published as punitive league tables.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The plateau', text: 'Ontario’s literacy and numeracy gains levelled off in the 2010s, and mathematics results drifted down, prompting a change of approach. Sustained improvement appears to require periodic renewal of the strategy rather than steady application of the original one.' },
      ],
    },
    {
      id: 'common',
      title: 'What the three have in common',
      blocks: [
        {
          t: 'checklist',
          items: [
            'A small number of priorities, held long enough to become practice rather than policy.',
            'Investment in the capability of teachers already in the system, not only in recruitment or structures.',
            'Equity treated as the route to higher averages, not as a trade-off against them.',
            'Accountability designed to be informative rather than humiliating.',
            'Structural change (Poland) used sparingly and targeted at a specific, diagnosed problem.',
            'A political settlement that allowed the strategy to outlive one government or one minister.',
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What does not travel', body: 'The specific institutions. Ontario’s secretariat, Poland’s gimnazjum and Estonia’s digital base grew from local conditions.' },
            { title: 'What does', body: 'Few priorities, long horizons, capacity before compliance, and delaying selection where selection is early.' },
            { title: 'The honest caution', body: 'Every one of these cases has a demographic and economic story running alongside the policy story, and attribution is contested in all three.' },
            { title: 'For a school leader', body: 'The same pattern scales down: three priorities, two years, invest in your own staff, and stop adding initiatives.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Jakubowski, M. et al. (2010). The impact of the 1999 education reform in Poland. OECD Education Working Papers.',
    'OECD (2011). Strong Performers and Successful Reformers in Education.',
    'Fullan, M. (2010). All Systems Go: The Change Imperative for Whole System Reform.',
    'OECD. PISA country notes for Estonia, Poland and Canada, 2000–2022.',
  ],
  related: ['teaching/case-studies/finland', 'teaching/case-studies/london-challenge', 'teaching/concepts/streaming-and-tracking', 'teaching/concepts/school-leadership'],
}

export default guide
