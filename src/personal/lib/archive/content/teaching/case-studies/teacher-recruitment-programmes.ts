import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Teach For America, Teach First and their imitators in some fifty countries recruit high-performing graduates, train them over a summer, and place them in disadvantaged schools for two years. They are among the most polarising interventions in education, and they have been evaluated well enough to say something precise about what they do and do not achieve.',
  nutshell: [
    'The model: **selective recruitment, short initial training, immediate classroom responsibility, a two-year commitment, an alumni network**.',
    'Randomised and quasi-experimental studies generally find effects **comparable to other novice teachers**, sometimes **better in mathematics**, sometimes worse in reading.',
    'The strongest criticisms are about **turnover**, **the cost of churn to schools**, and the implication that teaching can be learned in six weeks.',
    'The strongest defences are about **supply to hard-to-staff schools** and the **long-run influence of alumni** in policy and leadership.',
    'The transferable finding: **who you recruit matters less than how they are trained, supported and retained**.',
  ],
  sections: [
    {
      id: 'model',
      title: 'The model',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Selectivity as a signal', body: 'Low acceptance rates and a strong brand attract graduates who would not otherwise consider teaching. This is the genuine innovation: it changed who applies.' },
            { title: 'Compressed initial training', body: 'An intensive summer institute, then placement with a reduced timetable in year one, with ongoing study towards qualification in most versions.' },
            { title: 'Placement in hard-to-staff schools', body: 'By design: schools that struggle to recruit get teachers, which is a real benefit even if those teachers are novices.' },
            { title: 'Two-year commitment', body: 'The feature that makes recruitment possible and that creates the turnover problem.' },
            { title: 'Alumni movement', body: 'An explicit theory of change: alumni become leaders, policymakers and founders who continue to work on educational inequality.' },
            { title: 'Local adaptation', body: 'Teach First in England, Teach for Australia, Enseña Chile and others vary in training length, qualification route and employer relationships.' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evaluations find',
      blocks: [
        {
          t: 'table',
          head: ['Study', 'Design', 'Finding'],
          rows: [
            ['Mathematica (2004, 2013)', 'Randomised assignment of students to TFA and non-TFA teachers', 'TFA teachers produced small positive effects in mathematics; no significant difference in reading'],
            ['Clark et al. (2015)', 'Randomised, secondary mathematics', 'No significant difference between TFA and comparison teachers'],
            ['Various state value-added studies', 'Quasi-experimental', 'Mixed: some positive in maths, some negative in early reading; differences generally small'],
            ['Teach First (England), NFER and others', 'Quasi-experimental, school-level', 'Associated with modest improvements in GCSE outcomes in participating schools'],
            ['Turnover studies', 'Administrative data', 'Substantially higher exit rates after two to three years than for traditionally trained teachers'],
          ],
          caption: 'The honest summary: broadly comparable to other new teachers, with higher turnover and better mathematics results in several studies.',
        },
        { t: 'callout', tone: 'warn', title: 'The comparison that matters', text: 'The right comparison is not with an experienced teacher but with whoever else would have been standing in that classroom — often a long-term substitute or an unfilled post. Against that counterfactual the programmes look better; against a stable, experienced teacher they look worse. Both comparisons are used selectively by advocates and critics.' },
      ],
    },
    {
      id: 'turnover',
      title: 'The turnover problem',
      blocks: [
        { t: 'p', text: 'Teaching has a steep early learning curve: most value-added studies find teachers improve rapidly in their first three to five years. A model built on two-year commitments therefore places teachers in the hardest schools during the period when they are least effective, and loses many of them as they become good. The cost is borne by the schools that can least afford instability.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The churn cost', body: 'Mentoring load on experienced staff, loss of institutional memory, disrupted relationships with students who already experience instability.' },
            { title: 'The supply argument', body: 'In genuinely hard-to-staff subjects and areas, the realistic alternative is no teacher, a succession of supply teachers or a non-specialist.' },
            { title: 'Retention improvements', body: 'Several programmes have extended commitments, added leadership pathways and improved mentoring in response to the criticism, with some effect.' },
            { title: 'The alumni claim', body: 'Hard to evaluate. Alumni influence on policy is real and includes both admired and criticised initiatives; whether it justifies the classroom costs is a value judgement rather than an empirical one.' },
          ],
        },
      ],
    },
    {
      id: 'lessons',
      title: 'What generalises about teacher quality',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Teacher effectiveness varies substantially, and the variation within any route is far larger than the average difference between routes.',
            'Most improvement happens in the first few years, which makes retention a quality strategy, not just a staffing one.',
            'Selection on academic ability alone predicts classroom effectiveness weakly; preparation and support predict more.',
            'Mentoring and structured early-career support have better evidence than recruitment marketing.',
            'Hard-to-staff schools need a supply strategy and a retention strategy; programmes of this kind address the first and can worsen the second.',
            'Evaluate against the real counterfactual for that vacancy, not against an idealised teacher.',
          ],
        },
        { t: 'quote', text: 'The question is not whether bright graduates can teach. It is whether a system built on two-year placements can staff its hardest schools without exporting instability to them.', by: 'The argument, fairly stated' },
      ],
    },
  ],
  sources: [
    'Decker, P. T., Mayer, D. P. & Glazerman, S. (2004). The Effects of Teach For America on Students. Mathematica.',
    'Clark, M. A. et al. (2015). Impacts of the Teach For America Investing in Innovation scale-up. Mathematica.',
    'Allen, R. & Allnutt, J. (2017). The impact of Teach First on pupil attainment at age 16. British Educational Research Journal.',
    'Kraft, M. A. & Papay, J. P. (2014). Can professional environments in schools promote teacher development?',
  ],
  related: ['teaching/case-studies/london-challenge', 'teaching/concepts/school-leadership', 'teaching/classroom-management/first-year', 'teaching/case-studies/finland'],
}

export default guide
