import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Two American reading programmes took opposite approaches to the same problem and both produced real gains: Success for All, a whole-school programme with scripted cooperative lessons and relentless assessment, and Reading Recovery, one-to-one daily tutoring for the lowest-attaining six-year-olds. Comparing them is the clearest available lesson in the trade-off between effectiveness, cost and scalability.',
  nutshell: [
    '**Success for All**: whole-school, cooperative learning, 90-minute reading blocks, eight-week assessment and regrouping, a facilitator, family support. Decades of evaluations find consistent positive effects.',
    '**Reading Recovery**: 30 minutes a day, one to one, for 12–20 weeks, with a specially trained teacher. Large short-term effects, debated persistence, very high cost per child.',
    'Both demand **fidelity, training and ongoing coaching** — and both decline when scaled without them.',
    'The cost difference is the policy argument: one is a **whole-school system**, the other an **intensive rescue**.',
    'The general lesson: **programme effects are implementation effects**, and the active ingredient is usually trained adults doing a specified thing often.',
  ],
  sections: [
    {
      id: 'sfa',
      title: 'Success for All',
      blocks: [
        { t: 'p', text: 'Developed by Robert Slavin and Nancy Madden at Johns Hopkins from 1987, Success for All restructures a primary school around reading. It has been evaluated repeatedly, including in large randomised trials, and is one of the few whole-school programmes with a consistent evidence base across decades.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Structured reading block', body: 'Ninety minutes daily, with a defined lesson structure and scripted materials, heavy on cooperative learning in pairs and teams.' },
            { title: 'Assessment and regrouping', body: 'Every eight weeks, children are assessed and regrouped across classes and year groups by reading level — the same insight as Teaching at the Right Level.' },
            { title: 'Tutoring for those who fall behind', body: 'One-to-one or small-group tutoring layered on top for children not keeping pace.' },
            { title: 'A facilitator', body: 'A member of staff whose job is implementation: coaching, data, fidelity. Programmes without this role decay.' },
            { title: 'Family support team', body: 'Attendance, health, behaviour and home support treated as part of the reading strategy.' },
            { title: 'Evidence', body: 'Meta-analyses and large randomised evaluations report effects of roughly 0.2 to 0.3 standard deviations on reading, larger for schools implementing with high fidelity over several years.' },
          ],
        },
      ],
    },
    {
      id: 'rr',
      title: 'Reading Recovery',
      blocks: [
        { t: 'p', text: 'Developed in New Zealand by Marie Clay, Reading Recovery provides daily half-hour one-to-one lessons from a teacher trained over a full year, for the lowest-attaining children after their first year of school. It spread to the UK, US, Canada and Australia, and has been among the most evaluated and most argued-over interventions in education.' },
        {
          t: 'table',
          head: ['Claim', 'Evidence'],
          rows: [
            ['Large short-term gains', 'Consistently found; the US i3 evaluation reported substantial effects at the end of the intervention'],
            ['Gains persist', 'Contested. Some follow-ups find fading; a widely discussed 2022 US study reported that children who had received Reading Recovery performed worse than comparison children by grades 3 and 4'],
            ['Suits all struggling readers', 'Criticised for its theoretical base: Clay’s model includes multiple-cueing strategies that conflict with later reading science'],
            ['Cost', 'High: individual teaching by a specially trained teacher, typically the most expensive per-child intervention a primary school runs'],
            ['Implementation', 'Demanding: a full year of teacher training with ongoing supervision, which is also why its effects were initially so reliable'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Why the reversal matters', text: 'A programme can produce real immediate gains and still be the wrong investment if the gains fade or if the strategies taught conflict with later instruction. Reading Recovery’s trajectory is the strongest argument in education for long-run follow-up rather than end-of-intervention testing.' },
      ],
    },
    {
      id: 'compare',
      title: 'The comparison',
      blocks: [
        {
          t: 'table',
          head: ['', 'Success for All', 'Reading Recovery'],
          rows: [
            ['Unit', 'The whole school', 'The individual child'],
            ['Dosage', '90 minutes daily for all, for years', '30 minutes daily for 12–20 weeks, for a few'],
            ['Cost per child', 'Moderate, spread across all pupils', 'High, concentrated'],
            ['Training', 'Substantial, with an on-site facilitator', 'A year of specialist training per teacher'],
            ['Theory of reading', 'Phonics-inclusive, structured, cooperative', 'Clay’s multiple-cueing model, now contested'],
            ['Evidence', 'Consistent moderate effects across many trials', 'Large immediate effects; persistence disputed'],
            ['Failure mode', 'Fidelity drift when the facilitator goes', 'Cost and the small number of children reached'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'What a school should take from this', text: 'Fix tier 1 before buying tier 3. A strong whole-class reading programme reaches every child for the cost of reaching a handful one to one — and the children who still need intensive help will need less of it.' },
      ],
    },
    {
      id: 'lessons',
      title: 'The generalisable lessons',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Named programmes are bundles: identify which component you think is doing the work before you buy it.',
            'Budget for training and coaching as the main cost, not the materials.',
            'Assign someone whose job is implementation, with time protected for it.',
            'Measure at the end of the intervention and again a year later.',
            'Check the theory of the programme against current evidence in the field, not against its own marketing.',
            'Expect effects to shrink at scale, and plan for the shrinkage rather than being surprised by it.',
          ],
        },
        { t: 'quote', text: 'The question is almost never whether a programme can work. It is whether it works when run by ordinary staff, in an ordinary week, in year three of using it.', by: 'The implementation problem, which this pair illustrates' },
      ],
    },
  ],
  sources: [
    'Slavin, R. E. & Madden, N. A. (2001). One Million Children: Success for All.',
    'Quint, J. et al. (2015). Scaling Up the Success for All Model of School Reform. MDRC.',
    'Clay, M. M. (1993). Reading Recovery: A Guidebook for Teachers in Training.',
    'May, H. et al. (2022). Reading Recovery long-term follow-up study. University of Delaware.',
  ],
  related: ['teaching/case-studies/reading-wars', 'teaching/subjects/reading', 'teaching/taxonomies/intervention-intensity', 'teaching/case-studies/project-follow-through'],
}

export default guide
