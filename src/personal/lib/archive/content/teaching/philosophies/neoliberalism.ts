import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Over roughly four decades, education systems across the world adopted a common set of instruments: published performance data, inspection, competition between providers, parental choice, standards and targets, and management practices imported from business. Supporters call it accountability and improvement; critics call it neoliberalism and the new public management. The instruments are real, their effects are measurable, and a teacher works inside them daily.',
  nutshell: [
    'The package: **marketisation, performance measurement, managerialism, decentralised operation with centralised targets**.',
    'It is **not a conspiracy and not nothing**: it produced genuine improvements in some systems and well-documented side effects everywhere.',
    '**Campbell’s law** is the core mechanism: the more a measure is used for decisions, the more it distorts what it measures.',
    'Documented side effects: **teaching to the test, gaming, curriculum narrowing, off-rolling, workload and teacher attrition**.',
    'The useful response is not to reject measurement but to understand **what each instrument does to behaviour** and design accordingly.',
  ],
  sections: [
    {
      id: 'instruments',
      title: 'The instruments, and what each one does',
      blocks: [
        {
          t: 'table',
          head: ['Instrument', 'Intended effect', 'Documented side effect'],
          rows: [
            ['Published league tables', 'Inform parents; pressure poor performers', 'Schools compete on intake; grade thresholds distort teaching effort towards borderline students'],
            ['Inspection', 'Assure quality; identify failure', 'Compliance work, pre-inspection panic, risk aversion; effects on attainment are small in evaluations'],
            ['Parental choice', 'Reward good schools', 'Sorting by social class where information and transport are unequal'],
            ['Targets and floor standards', 'Focus effort', 'Threshold effects: attention concentrated where it moves the measure'],
            ['Performance-related pay', 'Reward effective teaching', 'Weak or null effects on attainment in most trials; measurement disputes and collegiality costs'],
            ['Autonomy with accountability', 'Local responsiveness', 'Accountability travels faster than autonomy; schools conform to what is measured'],
            ['Privatisation and outsourcing', 'Efficiency and innovation', 'Mixed; evidence is design dependent, as in Chile and Sweden'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Campbell’s law', text: '“The more any quantitative social indicator is used for social decision-making, the more subject it will be to corruption pressures.” Not an argument against measurement — an argument for expecting distortion and designing against it.' },
      ],
    },
    {
      id: 'critique',
      title: 'The critical account',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Performativity (Ball)', body: 'Teachers come to work on their visible performance rather than on their judgement of what is worthwhile, and experience a split between the practice they believe in and the one that is recorded.' },
            { title: 'The audit society (Power)', body: 'Verification activity grows until it displaces the work being verified. Recognisable in data drops, evidence folders and triple-marking policies.' },
            { title: 'Datafication', body: 'Only what is counted is managed, so the curriculum narrows towards what is counted, and children become rows.' },
            { title: 'Teacher professionalism', body: 'Judgement replaced by prescription and compliance; one of the most commonly cited reasons for leaving in workforce surveys.' },
            { title: 'Education as a private good', body: 'Reframing schooling as an investment in individual earnings weakens the public case for subjects and for children who will not generate a return.' },
            { title: 'Who is accountable to whom', body: 'Vertical accountability to inspectors and government, rather than horizontal accountability to parents, students and colleagues.' },
          ],
        },
      ],
    },
    {
      id: 'defence',
      title: 'The case for the instruments',
      blocks: [
        { t: 'p', text: 'The critique is strong and incomplete. Before published data, schools serving poor communities could fail quietly for decades, and the children affected had no advocate with information. Several of the clearest improvement stories — the London Challenge, Ontario, Mississippi — used data heavily, and used it to direct support rather than only to punish.' },
        {
          t: 'dodont',
          do: [
            'Measure, and publish, so failure cannot be invisible.',
            'Use multiple indicators, including some that cannot be gamed cheaply.',
            'Attach support to poor results before sanctions.',
            'Measure intake-adjusted progress rather than raw attainment.',
            'Include a sample-based measure of curriculum quality that no school can prepare for individually.',
          ],
          dont: [
            'Make a single number consequential enough to be worth gaming.',
            'Judge teachers on small, noisy value-added estimates.',
            'Evaluate on thresholds, which guarantees borderline-focused teaching.',
            'Confuse the measurement system with the thing being measured.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'The honest position', text: 'Accountability is unavoidable where public money educates other people’s children. The arguments worth having are about which indicators, how consequential, and whether failure brings help or humiliation — not about whether anyone should look.' },
      ],
    },
    {
      id: 'teacher',
      title: 'Working inside it',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Know which numbers your school is actually judged on, and what each one rewards.',
            'Notice when a task exists for the audit rather than for a child, and say so in the right room.',
            'Protect the parts of the curriculum that are not measured, deliberately and in the plan.',
            'Resist threshold thinking: the student just below the boundary is not worth more than the one far below it.',
            'Keep your own evidence of what worked, so professional judgement has something to stand on.',
            'Separate the legitimate request for evidence of impact from the illegitimate request for evidence of compliance.',
          ],
        },
        { t: 'quote', text: 'Every measure of a teacher’s work is a proxy. The question is whether the system remembers that.', by: 'The practical version of the argument' },
      ],
    },
  ],
  sources: [
    'Ball, S. J. (2003). The teacher’s soul and the terrors of performativity. Journal of Education Policy, 18(2).',
    'Power, M. (1997). The Audit Society. Oxford University Press.',
    'Campbell, D. T. (1979). Assessing the impact of planned social change.',
    'Koretz, D. (2017). The Testing Charade. University of Chicago Press.',
  ],
  related: ['teaching/concepts/equity-and-meritocracy', 'teaching/case-studies/school-choice-markets', 'teaching/concepts/accountability', 'teaching/philosophies/overview'],
}

export default guide
