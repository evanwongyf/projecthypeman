import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Through most of the twentieth century, people got better at IQ tests at a rate of roughly three points a decade — fast enough that an average person today would have scored as gifted against their great-grandparents\u2019 norms. Nobody noticed for eighty years, because every test was quietly renormed as it went. Then, in several countries, the gains stopped and went into reverse. Both halves of that story are evidence about schooling, and the second half contains one of the cleanest natural experiments in the whole of differential psychology.',
  nutshell: [
    'Scores on a **fixed** test rose about **3 points a decade** for most of the twentieth century. James Flynn documented it across nations from 1984.',
    'Gains were **largest on abstract, fluid tests** and smallest on vocabulary and general knowledge — the reverse of what a simple "better schooling" story predicts.',
    'The effect has **stalled or reversed** since roughly the 1990s in several countries.',
    'Bratsberg and Rogeberg (2018, PNAS) recovered the rise, the turning point and the decline **from variation between brothers** in Norwegian conscripts born 1962–1991.',
    'Because it shows up within families, the decline **cannot** be caused by changing fertility patterns, immigration, or the education of parents.',
    'The WAIS-5 standardisation found a gain of **1.2 points** where 3 were expected — which matters because a 3-point adjustment is written into diagnostic criteria for intellectual disability and into capital cases in the United States.',
  ],
  sections: [
    {
      id: 'history',
      title: 'How a century-long trend stayed invisible',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: 'The design that hid it',
              body: 'An IQ test is normed so that the mean of the standardisation sample is 100. Every time a test is restandardised, the average is reset to 100 by construction. A population getting steadily better at the test therefore produces no visible change at all — the ruler is rebuilt around the new average each time.',
            },
            {
              title: '1984 and 1987 — Flynn finds it',
              body: 'James Flynn compared results where the **same** people or cohorts had taken both an old and a new test, which is the only way to see through the renorming. He found consistent gains across 14 nations and argued they were too large and too fast to be genuine increases in general intelligence.',
            },
            {
              title: 'The pattern inside the gains',
              body: 'Gains were concentrated in the abstract, on-the-spot reasoning tests — matrices, similarities — and were much smaller for arithmetic, vocabulary and general knowledge. Flynn\u2019s own explanation was that modern life and modern schooling train people to think in abstract categories and hypotheticals, which is exactly what those subtests reward.',
            },
            {
              title: '2004 onwards — the turn',
              body: 'Scandinavian conscription data, which are complete and comparable over decades, began showing a flattening and then a decline for cohorts born after the mid-1970s. Similar signs appeared elsewhere.',
            },
            {
              title: '2018 — the decisive design',
              body: 'Bratsberg and Rogeberg used Norwegian administrative registers to link conscripts to their families. Comparing brothers removes everything families differ on. The rise, the turning point and the decline were all still there.',
            },
          ],
        },
        { t: 'law-lab', viz: 'flynn-timeline' },
      ],
    },
    {
      id: 'mechanism',
      title: 'What could possibly cause it — and what the brother comparison kills',
      blocks: [
        {
          t: 'p',
          text: 'The Norwegian design is worth understanding properly, because it is the thing that converts a messy debate into a short list. Explanations for a population trend divide cleanly into two kinds.',
        },
        {
          t: 'diagram',
          title: 'Why comparing brothers settles so much',
          nodes: [
            { id: 'q', label: 'Average scores rise, then fall', sub: 'Norwegian conscripts, born 1962–1991', col: 0, row: 1, shape: 'pill', tone: 'ink' },
            { id: 'b', label: 'Between-family', col: 1, row: 0, shape: 'diamond', tone: 'orange' },
            { id: 'w', label: 'Within-family', col: 1, row: 2, shape: 'diamond', tone: 'teal' },
            { id: 'b1', label: 'Dysgenic fertility', sub: 'lower-scoring parents having more children', col: 2, row: 0, tone: 'orange' },
            { id: 'b2', label: 'Immigration and composition', sub: 'the population itself changing', col: 2, row: 1, tone: 'orange' },
            { id: 'w1', label: 'Schooling, media, nutrition, family size, test-taking culture', sub: 'shared by brothers born years apart? No — they differ by birth year', col: 2, row: 2, tone: 'teal' },
            { id: 'r', label: 'The trend survives between brothers', sub: 'so the between-family explanations are ruled out', col: 3, row: 1, shape: 'pill', tone: 'mint' },
          ],
          edges: [
            { from: 'q', to: 'b' },
            { from: 'q', to: 'w' },
            { from: 'b', to: 'b1' },
            { from: 'b', to: 'b2' },
            { from: 'w', to: 'w1' },
            { from: 'b1', to: 'r', label: 'excluded', dashed: true },
            { from: 'b2', to: 'r', label: 'excluded', dashed: true },
            { from: 'w1', to: 'r', label: 'survives' },
          ],
          caption: 'Between-family causes are about WHO is having children; within-family causes are about something that changed over time for everyone. Two brothers share their parents, their genes on average, their household and their family\u2019s education. What they do not share is the year they were born into. If the trend is still visible between them, it must come from something that changed over time for everyone.',
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The finding in one sentence',
          text: 'Bratsberg and Rogeberg showed that the observed Flynn effect, its turning point and its subsequent decline can all be fully recovered from within-family variation — which, as they put it, establishes that the changes reflect environmental factors and not the changing composition of parents.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Still standing: schooling', body: 'More years of it, and a curriculum that drifted towards abstraction and reasoning. Fits the subtest pattern well.', tag: 'rise' },
            { title: 'Still standing: nutrition and health', body: 'Strong for the early part of the century, weak for the late part in rich countries.', tag: 'rise' },
            { title: 'Still standing: smaller families, more adult attention', body: 'A within-family mechanism if family size changed across siblings\u2019 childhoods.', tag: 'rise' },
            { title: 'Still standing: test familiarity', body: 'Modern childhoods are saturated in puzzle-shaped tasks. This makes the gains partly about the measure rather than the mind.', tag: 'rise' },
            { title: 'Candidates for the reversal', body: 'Changes in what schooling emphasises, in reading habits, in screen use, in test-taking motivation. All are within-family-compatible; none is established.', tag: 'fall' },
            { title: 'Ruled out for the reversal', body: 'Dysgenic fertility and immigration. Both work between families, and the trend is there within them.', tag: 'fall' },
          ],
        },
      ],
    },
    {
      id: 'formula',
      title: 'The arithmetic, and why it bites',
      blocks: [
        {
          t: 'math',
          tex: 'IQ_{\\text{old norms}} \\approx IQ_{\\text{current}} + r \\cdot \\frac{\\Delta y}{10}',
          caption: 'A score measured against out-of-date norms is inflated by the gain accumulated since those norms were set.',
          plain:
            'If a test was last normed some years ago, and people have been getting a bit better at it every year since, then the test will hand out scores that are too high. Work out how many decades have passed, multiply by the gain per decade, and that is roughly how many points of the score are not real.',
          where: [
            { sym: 'r', def: 'the gain rate in IQ points per decade — conventionally taken as 3 in the United States' },
            { sym: '\\Delta y', def: 'years elapsed since the test was standardised' },
            { sym: 'IQ_{\\text{current}}', def: 'the score the person would get on a freshly normed test' },
          ],
          syntax: [
            { sym: '\\approx', say: 'say "is approximately" — this is a correction, not an identity' },
            { sym: '\\Delta', say: 'say "delta" — a change in, here a number of years' },
            { sym: '\\frac{\\Delta y}{10}', say: 'say "delta y over ten" — the number of decades' },
          ],
          worked: {
            title: 'A test last normed fifteen years ago',
            steps: [
              '\\(\\Delta y = 15\\), so \\(\\Delta y / 10 = 1.5\\) decades.',
              'At \\(r = 3\\), the inflation is \\(3 \\times 1.5 = 4.5\\) points.',
              'A reported score of 72 corresponds to about 67.5 on current norms.',
              'But the WAIS-5 studies found \\(r\\) nearer 1.2, giving \\(1.2 \\times 1.5 = 1.8\\) points.',
            ],
            why: [
              'convert elapsed years to decades',
              'the standard adjustment used in practice',
              'this is the difference between above and below a diagnostic cut score of 70',
              'the correction depends entirely on a rate that may no longer hold',
            ],
            answer: 'Whether the adjustment is 4.5 points or 1.8 points can decide a diagnosis — and in capital cases in the United States, where intellectual disability bars execution, it has decided more than that.',
          },
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'This is not an academic worry',
          text: 'The three-point-per-decade correction is written into the diagnostic framework of the American Association on Intellectual and Developmental Disabilities and acknowledged in DSM-5-TR, and it is argued over in capital-punishment litigation. The WAIS-5 technical manual reports two counterbalanced validity studies — 186 people aged 16 to 90, and 98 sixteen-year-olds — which together found a gain of 1.2 points rather than 3. Winter, Trudel and Kaufman (2024) ask directly whether the three-point adjustment should continue.',
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The current state of the evidence',
      blocks: [
        {
          t: 'table',
          head: ['Study', 'Data', 'Finding'],
          rows: [
            ['Bratsberg & Rogeberg (2018), PNAS 115(26)', 'Norwegian conscripts, birth cohorts 1962–1991, linked to family registers', 'The rise, turning point and decline are all recoverable from within-family variation'],
            ['Winter, Trudel & Kaufman (2024)', 'WAIS-5 standardisation: n = 186 aged 16–90, and n = 98 aged 16', 'Gain of 1.2 points against an expected 3; authors question the standard adjustment'],
            ['Andrzejewski, Oberleiter, Vetter et al. (2024)', 'Austrian standardisation, n = 1,392, 2005–2018', 'Positive gains in every domain, d = 0.21 to 0.91, alongside a weakening positive manifold'],
            ['Giangrande, Womack, Finkel et al. (2026)', 'Longitudinal WISC data, n = 1,187, ages 7–15, collected 1957–1999', 'Flynn-effect size differs across subtests and is not proportional to each subtest\u2019s g-loading'],
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'The "hollow with respect to g" argument',
          text: 'If the gains were increases in general intelligence, the subtests that load most heavily on g should have gained the most. Giangrande and colleagues found they did not: performance subtests gained more than their g-loadings predict and verbal subtests less. That is the central reason most researchers, Flynn included, stopped describing the effect as a rise in intelligence and started describing it as a rise in a particular style of thinking.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'What the effect does not show',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Not "we are cleverer than our grandparents"', body: 'Taken literally, the gains imply average scores around 70 two generations back, which would mean most of the population was intellectually disabled. Flynn himself used this reductio to argue the gains are not gains in g.', tag: 'myth' },
            { title: 'Not a verdict on schools', body: 'The subtests that rose most are the ones school touches least directly. Attributing the rise, or the reversal, to any one policy is unsupported.', tag: 'caution' },
            { title: 'Not uniform', body: 'Different countries, cohorts and subtests show different magnitudes and different turning points. "The" Flynn effect is a family of trends.', tag: 'caution' },
            { title: 'Reversal evidence is thinner than the rise', body: 'The Norwegian design is strong, but it is one country with one unusually complete dataset. Other national findings are mixed and some are contested.', tag: 'caution' },
            { title: 'Motivation is a live confound', body: 'A low-stakes conscription or standardisation test measures effort as well as ability, and nothing guarantees effort has been constant across sixty years.', tag: 'measurement' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'What a teacher should take from it',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Check the standardisation date of any cognitive-ability test before you read a score from it, and treat an old test as generous.',
            'Treat ability scores as describing performance on a particular task at a particular time, not a fixed property of a child.',
            'Use the effect as the clearest existing evidence that environments move measured ability substantially, across whole populations, within living memory.',
            'Be careful with cut scores. Diagnostic thresholds assume the norms are current; when they are not, the threshold moves.',
          ],
          dont: [
            'Compare a score from a test normed in 2004 with one normed in 2022 as if they were the same scale.',
            'Repeat the claim that intelligence has been rising — the subtest pattern does not support it.',
            'Use the reversal to make a point about phones, exams or any other favourite cause; the causes are not identified.',
            'Conclude that because population scores move, an individual pupil\u2019s score will move the same way.',
          ],
        },
        {
          t: 'quote',
          text: 'Population intelligence quotients increased throughout the 20th century … we show that the observed Flynn effect, its turning point, and subsequent decline can all be fully recovered from within-family variation.',
          by: 'Bratsberg & Rogeberg (2018), PNAS 115(26), 6674–6678',
        },
      ],
    },
  ],
  sources: [
    'Flynn, J. R. (1984). The mean IQ of Americans: massive gains 1932 to 1978. Psychological Bulletin, 95, 29–51.',
    'Flynn, J. R. (1987). Massive IQ gains in 14 nations: what IQ tests really measure. Psychological Bulletin, 101, 171–191.',
    'Bratsberg, B., & Rogeberg, O. (2018). Flynn effect and its reversal are both environmentally caused. PNAS, 115(26), 6674–6678.',
    'Winter, A., Trudel, S. M., & Kaufman, A. S. (2024). Wait, where\u2019s the Flynn effect on the WAIS-5? Read in full for this page.',
    'Andrzejewski, D., Oberleiter, S., Vetter, M., et al. (2024). Increasing IQ test scores and decreasing g. Read in full for this page.',
    'Giangrande, E. J., Womack, S. R., Finkel, D., et al. (2026). To g or not to g? A cross-domain, subtest-level investigation of the Flynn effect across ages 7–15 years. Read in full for this page.',
  ],
  related: ['teaching/theories/intelligence', 'teaching/theories/spearmans-law', 'teaching/assessment/validity-and-reliability'],
}

export default guide
