import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Few education ideas travelled as fast as growth mindset. Within a decade of Carol Dweck’s Mindset (2006) it was on classroom walls across the world. Then came the replication crisis in psychology, a set of large preregistered trials, and a far more modest picture. The case is worth studying not because the idea is worthless — it is not — but because it shows how an effect gets inflated between a laboratory and a staffroom.',
  nutshell: [
    'The claim: believing ability can grow leads to seeking challenge and persisting, which raises achievement.',
    'Early studies were **small and showed large effects**; later large trials show **small average effects**, concentrated in specific groups.',
    'The **National Study of Learning Mindsets** (about 12,000 US students) found roughly a **0.1 grade point** gain for lower-achieving students, and little for others.',
    'A large **English EEF trial** of a mindset intervention found **no significant effect** on attainment.',
    'The useful residue: **how feedback and praise are framed**, especially the shift from ability to strategy — which overlaps with attribution theory.',
  ],
  sections: [
    {
      id: 'claim',
      title: 'The original claim and the early evidence',
      blocks: [
        { t: 'p', text: 'Dweck and colleagues distinguished an entity theory of intelligence (ability is fixed) from an incremental theory (ability grows with effort and strategy). Early studies found that students holding incremental beliefs responded to failure by changing strategy rather than withdrawing, and that brief interventions teaching the incremental view could raise grades, sometimes substantially, for struggling students.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Blackwell, Trzesniewski & Dweck (2007)', body: 'Seventh graders taught that the brain grows with practice showed an improved maths trajectory relative to controls. Small sample, large reported effect.' },
            { title: 'Mueller & Dweck (1998)', body: 'Praising children for intelligence after success led to choosing easier tasks and worse performance after failure than praising effort. This praise finding has held up better than the broader claims.' },
            { title: 'Aronson, Fried & Good (2002)', body: 'A brief intervention with college students, particularly African American students, improved grades — the template for later “wise” interventions.' },
            { title: 'The scaling problem', body: 'These were small, intensively delivered studies by the people who invented the idea. Both features inflate effects.' },
          ],
        },
      ],
    },
    {
      id: 'replications',
      title: 'What the large trials found',
      blocks: [
        {
          t: 'bars',
          title: 'Approximate effects on attainment, by study type',
          unit: 'standard deviations',
          zero: true,
          refs: [{ at: 0.2, label: 'conventional small effect' }],
          items: [
            { label: 'Early small studies (various)', value: 0.3, lo: 0.1, hi: 0.6, note: 'Small samples, developer-led' },
            { label: 'National Study of Learning Mindsets, lower achievers', value: 0.11, lo: 0.04, hi: 0.18, note: 'Preregistered, ~12,000 students' },
            { label: 'National Study, all students', value: 0.03, lo: -0.01, hi: 0.07 },
            { label: 'EEF Changing Mindsets (England)', value: 0.0, lo: -0.08, hi: 0.08, note: 'No significant effect found' },
            { label: 'Sisk et al. meta-analysis, overall', value: 0.08, lo: 0.02, hi: 0.14, note: 'Larger for at-risk and low-income groups' },
          ],
          caption: 'Indicative values. The pattern — large early effects, small replicated effects, concentrated in disadvantaged or struggling groups — is the finding.',
        },
        { t: 'callout', tone: 'note', title: 'Small is not nothing', text: 'A 0.1 standard deviation effect from a two-session online intervention costing almost nothing is a reasonable return. The error was presenting it as a transformation of achievement, and as something a poster could deliver.' },
      ],
    },
    {
      id: 'why',
      title: 'Why the effect shrank',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Publication bias', body: 'Small studies with large effects get published; small studies with null results often do not. Meta-analyses that correct for this find smaller averages.' },
            { title: 'Developer effects', body: 'Interventions delivered or supervised by their inventors routinely outperform the same interventions delivered by others.' },
            { title: 'Dilution in scaling', body: 'A carefully worded two-session programme becomes an assembly, a poster and a phrase added to marking. The active ingredient is lost.' },
            { title: 'Context dependence', body: 'A mindset message only helps if the environment allows a student to act on it. Telling a child effort pays in a class where the work is impossible is a cruelty, not an intervention.' },
            { title: 'Teacher mindset matters too', body: 'Some studies find teacher beliefs about students’ fixed ability predict student outcomes more strongly than the students’ own beliefs.' },
            { title: 'Measurement', body: 'Mindset is usually measured with a few self-report items, which are weakly related to behaviour.' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'What to actually do',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Praise and critique strategy and process, specifically: “you changed method when the first one stalled”.',
            'Make the link between what a student did and what changed, with evidence they can see.',
            'Give work that is genuinely difficult and genuinely achievable, with the support that makes effort pay.',
            'Examine your own expectations: teacher beliefs may matter more than posters.',
            'Treat mindset messages as one small part of a system that includes good teaching and real feedback.',
          ],
          dont: [
            'Put up a “Power of Yet” display and consider the job done.',
            'Tell a student to believe harder when the barrier is a three-year gap in prerequisites.',
            'Use effort praise as consolation for failure — students read it as pity.',
            'Claim large achievement effects; the evidence does not support them.',
          ],
        },
        { t: 'quote', text: 'The question is not whether mindset is real. It is how much of the variance in a child’s results a brief belief intervention can move, and the honest answer is: a little, for some.', by: 'The state of the evidence' },
      ],
    },
  ],
  sources: [
    'Dweck, C. S. (2006). Mindset: The New Psychology of Success.',
    'Yeager, D. S. et al. (2019). A national experiment reveals where a growth mindset improves achievement. Nature, 573.',
    'Sisk, V. F. et al. (2018). To what extent and under which circumstances are growth mindsets important to academic achievement? Psychological Science, 29(4).',
    'Education Endowment Foundation (2019). Changing Mindsets: evaluation report.',
  ],
  related: ['teaching/theories/attribution-theory', 'teaching/motivation/motivation-frameworks', 'teaching/theories/myths', 'teaching/motivation/evidence-on-methods'],
}

export default guide
