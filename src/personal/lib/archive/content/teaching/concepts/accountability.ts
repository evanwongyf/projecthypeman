import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Every system that educates other people’s children with public money builds some way of checking that it is working. The instruments differ enormously — inspection, test-based accountability, value-added measures, professional self-regulation — and each produces a characteristic pattern of improvement and of distortion. Knowing which pattern you are inside explains a great deal of what a school asks of its teachers.',
  nutshell: [
    'Four families: **inspection**, **test-based accountability**, **market accountability**, and **professional accountability**. Most systems mix them.',
    '**Raw attainment** measures intake. **Value-added and progress measures** are fairer and noisier, especially for small cohorts.',
    'Documented distortions: **teaching to the test, threshold focus, curriculum narrowing, exclusion and off-rolling, and data gaming**.',
    'Accountability works best when it **triggers support** and worst when it only triggers consequences.',
    'The design questions: **what is measured, how consequential, at what level of aggregation, and what happens next**.',
  ],
  sections: [
    {
      id: 'families',
      title: 'The four families',
      blocks: [
        {
          t: 'table',
          head: ['Type', 'Mechanism', 'Strength', 'Characteristic failure'],
          rows: [
            ['Inspection', 'Expert judgement on site against a framework', 'Can see curriculum, safeguarding and culture that data cannot', 'High stakes on a short visit; compliance work; inconsistency between inspectors'],
            ['Test-based', 'Published results and targets', 'Comparable, cheap, hard to hide from', 'Campbell’s law: the measure distorts the behaviour'],
            ['Market', 'Parental choice with funding attached', 'Direct feedback from users', 'Sorting by intake; information asymmetry; thin markets outside cities'],
            ['Professional', 'Peer review, standards, self-evaluation, local moderation', 'Owns the improvement; least distorting', 'Can be captured; weakest at detecting serious failure'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'Finland is the standard counterexample', text: 'High performance with no inspectorate, no league tables and sample-based national testing. The usual caveat applies: the model rests on a highly selective, well-trained and trusted profession, which is the part other systems cannot import quickly.' },
      ],
    },
    {
      id: 'measures',
      title: 'What the measures actually measure',
      blocks: [
        {
          t: 'levels',
          caption: 'Roughly from the least to the most informative about what a school contributed.',
          items: [
            { name: 'Raw attainment', body: 'Average grades. Overwhelmingly predicted by intake. Useful to parents as a description, useless as a judgement of the school.' },
            { name: 'Threshold measures', body: 'Percentage over a grade boundary. Creates the borderline-student effect: effort concentrates where it changes the number.' },
            { name: 'Value-added / progress', body: 'Outcomes relative to prior attainment. Much fairer, and statistically noisy — small cohorts produce estimates that swing wildly year to year.' },
            { name: 'Contextual value-added', body: 'Adjusts for disadvantage as well. Fairer still, and politically contentious because it can look like lower expectations for poorer children.' },
            { name: 'Multiple indicators', body: 'Attainment, progress, attendance, destinations, curriculum breadth, staff retention, pupil and parent survey. Harder to game and harder to summarise.' },
            { name: 'Sample-based system monitoring', body: 'A national sample sat by some students, as in NAEP or Finland. Tells the system how it is doing without putting any school at stake.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Noise in value-added', text: 'Year-to-year correlations of school or teacher value-added estimates are typically moderate, which means a sizeable share of apparent movement is statistical noise. Ranking schools or paying teachers on a single year’s estimate is measurement malpractice.' },
      ],
    },
    {
      id: 'distortions',
      title: 'The documented distortions',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Teaching to the test', body: 'Rational under the incentives. Harmless when the test samples the domain well; damaging when it is predictable enough to coach narrowly.' },
            { title: 'Threshold focus', body: 'Borderline students receive intensive help; those far below and far above receive less. Measured repeatedly in English and US data.' },
            { title: 'Curriculum narrowing', body: 'Time shifts to tested subjects and tested formats; arts, practical subjects and untested content shrink.' },
            { title: 'Off-rolling and exclusion', body: 'Removing students who would lower the average, by exclusion, managed moves or pressure to home educate.' },
            { title: 'Entry gaming', body: 'Choosing qualifications and tiers for their effect on the measure rather than on the student.' },
            { title: 'Inspection theatre', body: 'Work produced for evidence folders, mock inspections, and practices adopted because they are thought to be wanted.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The counter-design rules', text: 'Make the measure broad, sample unpredictably, aggregate over several years, attach support before sanction, and audit for the behaviours you fear — exclusions, entry patterns, curriculum time — rather than hoping they are not happening.' },
      ],
    },
    {
      id: 'school',
      title: 'What a school and a teacher can control',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Know exactly which measures your school is held to, and say so openly to staff.',
            'Do not hold individual teachers to small-sample value-added estimates.',
            'Separate accountability data collection from improvement conversations; combining them makes honest conversation impossible.',
            'Protect untested curriculum time in writing.',
            'Monitor your own exclusion and entry patterns as an equity check.',
            'Keep internal assessment honest, even when optimistic predictions are easier.',
            'Ask of every data request: who uses this, for what decision, and what happens if we do not collect it?',
          ],
        },
        { t: 'quote', text: 'Accountability answers the question “is this school failing children?”. It does not answer “how should this lesson be taught?”, and most of the damage comes from systems that confuse the two.', by: 'The boundary worth defending' },
      ],
    },
  ],
  sources: [
    'Koretz, D. (2017). The Testing Charade: Pretending to Make Schools Better.',
    'Figlio, D. & Loeb, S. (2011). School accountability. In Handbook of the Economics of Education.',
    'Education Policy Institute and FFT Education Datalab analyses of off-rolling and progress measures (England).',
    'OECD (2013). Synergies for Better Learning: an international perspective on evaluation and assessment.',
  ],
  related: ['teaching/philosophies/neoliberalism', 'teaching/concepts/school-leadership', 'teaching/assessment/grading', 'teaching/case-studies/system-improvers'],
}

export default guide
