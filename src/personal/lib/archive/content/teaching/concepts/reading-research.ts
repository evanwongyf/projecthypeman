import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Teachers are now expected to be evidence-informed, which in practice means being handed effect sizes, meta-analyses and confident claims by people selling things. The skills needed to evaluate those claims are learnable in an afternoon, and they are the difference between being informed by evidence and being pushed around by it.',
  nutshell: [
    '**Effect size** is a standardised difference; it is comparable only between similar studies with similar measures and populations.',
    'Watch for: **small samples, researcher-designed outcome measures, no control group, developer involvement, short follow-up**.',
    '**Meta-analysis** averages studies, including bad ones; check what was included and whether publication bias was examined.',
    'Hattie’s **Visible Learning** is a useful map and a poor ruler: it averages incommensurable studies, and its rankings should not be read as a league table.',
    'The question that resolves most arguments: **compared with what, measured how, for whom, and how long afterwards?**',
  ],
  sections: [
    {
      id: 'effect',
      title: 'Reading an effect size honestly',
      blocks: [
        { t: 'p', text: 'An effect size of 0.4 means the treated group scored 0.4 standard deviations higher than the comparison group on the outcome measure used. It does not mean the intervention adds four months of learning, it does not transfer across measures, and it is not comparable between a two-week laboratory study and a two-year trial in schools.' },
        {
          t: 'table',
          head: ['Factor', 'Inflates the effect size', 'Deflates it'],
          rows: [
            ['Sample size', 'Small studies produce larger and noisier estimates', 'Large trials regress towards the mean'],
            ['Outcome measure', 'Researcher-designed test aligned with the intervention', 'Independent standardised test'],
            ['Comparison group', 'Business as usual, or nothing', 'An active alternative intervention'],
            ['Who delivered it', 'The developer or a trained researcher', 'Ordinary teachers at scale'],
            ['Duration', 'Short, immediate post-test', 'Delayed follow-up'],
            ['Age', 'Younger children show larger standardised gains', 'Older students, where the measure spreads out'],
            ['Publication', 'Significant results are more likely to be published', 'Preregistered trials report null results'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'A rule of thumb that survives', text: 'A well-run randomised trial in real schools, with an independent measure, delivered by ordinary teachers, rarely produces more than 0.2 to 0.3. Anything above 0.5 at scale should prompt a check of the measure and the comparison group, not excitement.' },
      ],
    },
    {
      id: 'hattie',
      title: 'Visible Learning, used properly',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What it is', body: 'A synthesis of meta-analyses — a meta-meta-analysis — ranking hundreds of influences on attainment by average effect size, with 0.4 proposed as a “hinge point”.' },
            { title: 'Fair criticisms', body: 'Averaging studies with different measures, ages and designs; errors in some calculations; the hinge point has no strong statistical basis; the rankings invite exactly the misuse they receive.' },
            { title: 'What it is good for', body: 'A map of what has been studied and a prompt for conversation. It shows that almost everything has a positive average effect, which is itself the most useful finding.' },
            { title: 'What it is not good for', body: 'Choosing between two specific interventions for your school, or justifying a policy by citing a rank.' },
            { title: 'Better tools for decisions', body: 'The EEF Toolkit, which reports cost, evidence strength and months of progress; What Works Clearinghouse; individual well-designed trials in similar contexts.' },
            { title: 'Hattie’s own position', body: 'He has repeatedly said the rankings are not a shopping list and that the underlying story — feedback, clarity, teacher expertise, student self-monitoring — matters more than the numbers.' },
          ],
        },
      ],
    },
    {
      id: 'questions',
      title: 'Six questions for any claim',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Compared with what?', body: 'Against nothing, against normal teaching, or against a credible alternative? Most impressive claims compare with nothing.' },
            { title: '2. Measured how?', body: 'Who wrote the test, and would the control group have had a fair chance on it?' },
            { title: '3. For whom?', body: 'Which age, which prior attainment, which country? Effects for Year 1 reading rarely transfer to Year 10 science.' },
            { title: '4. How many, and how allocated?', body: 'Randomised, matched, or self-selected? Self-selection explains a great deal of apparent effectiveness.' },
            { title: '5. Who ran it, and who paid?', body: 'Developer-led evaluations are systematically more positive. This is not an accusation; it is a documented pattern.' },
            { title: '6. How long afterwards?', body: 'An effect at the end of the intervention is a performance measure. The one that matters is months later.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Prefer replicated findings over striking single studies.',
            'Check whether a meta-analysis tested for publication bias.',
            'Read the limitations section first; it is where the authors are most honest.',
            'Treat mechanism as evidence too: does the explanation make sense given what else is known about learning?',
          ],
          dont: [
            'Compare effect sizes across different outcome measures.',
            'Convert effect sizes to “months of progress” without noticing that the conversion is an approximation.',
            'Accept “research shows” without a citation you could check.',
            'Assume that because something is unevidenced it does not work — much of teaching is simply unstudied.',
          ],
        },
      ],
    },
    {
      id: 'sources',
      title: 'Where to look',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'EEF Teaching and Learning Toolkit', body: 'Months of progress, cost and evidence security, with the underlying trials linked. The most usable source for a school.' },
            { title: 'What Works Clearinghouse', body: 'US Department of Education reviews with explicit standards for study design.' },
            { title: 'Cochrane and Campbell Collaborations', body: 'Systematic reviews with strict protocols; fewer education topics but higher standards.' },
            { title: 'Preprints and registered reports', body: 'Increasingly where replication work appears before journals catch up.' },
            { title: 'Practice guides', body: 'IES practice guides and EEF guidance reports translate evidence into recommendations with strength ratings attached.' },
            { title: 'Your own data', body: 'A simple before-and-after with a comparison group in your own school answers the question that matters most: does it work here?' },
          ],
        },
        { t: 'quote', text: 'Evidence-informed does not mean doing what the research says. It means knowing what the research can and cannot tell you, and being honest about the gap.', by: 'The working definition' },
      ],
    },
  ],
  sources: [
    'Hattie, J. (2009). Visible Learning; and the critiques by Bergeron, Simpson and Wiliam.',
    'Simpson, A. (2017). The misdirection of public policy: comparing and combining standardised effect sizes. Journal of Education Policy.',
    'Goldacre, B. (2013). Building Evidence into Education. Department for Education (England).',
    'Education Endowment Foundation. Teaching and Learning Toolkit and its technical appendices.',
  ],
  related: ['teaching/motivation/evidence-on-methods', 'teaching/concepts/implementation', 'teaching/case-studies/growth-mindset-replication', 'teaching/guides/growth/research'],
}

export default guide
