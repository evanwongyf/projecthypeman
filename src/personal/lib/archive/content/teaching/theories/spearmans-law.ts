import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Spearman built the whole idea of general intelligence on one observation: every mental test correlates positively with every other. Then, in 1927, he added a qualification that has been argued about ever since — the correlations are weaker among able people. If that is true, a single general score describes a struggling pupil far better than it describes a strong one, and the higher you look up the attainment range the less a league table means.',
  nutshell: [
    'The **positive manifold** is the finding that all cognitive tests correlate positively. It is what *g* is extracted from.',
    'Spearman\u2019s law of diminishing returns (**SLODR**, also called the **differentiation hypothesis**) says that manifold is weaker in higher-ability groups.',
    'If it holds, *g* explains **less** variance the further up you go, and able pupils have profiles rather than levels.',
    'Blum and Holling\u2019s meta-analysis in **Intelligence** (2017) supports the differentiation hypothesis.',
    'Austrian standardisation data (n = 1,392, 2005–2018) show the manifold weakening — R² from **.908 to .892** — but the change was **not statistically significant**.',
    'Sorjonen and colleagues argue the statistical dependencies in the usual analyses can produce the pattern on their own, so part of the support may be artefact.',
    'For teaching, the practical claim survives the statistical fight: **the stronger the pupil, the less one number tells you**.',
  ],
  sections: [
    {
      id: 'history',
      title: 'A hundred years of a footnote',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: '1904 — Spearman finds the positive manifold',
              body: 'Correlating schoolchildren\u2019s marks across unrelated subjects and sensory tests, Spearman found every correlation positive. He proposed a single general factor, *g*, plus a specific factor for each test. This is the origin of factor analysis as well as of IQ theory.',
            },
            {
              title: '1927 — the qualification',
              body: 'In **The Abilities of Man** Spearman noted that the correlations among tests were not constant across the range: they were smaller in more able groups. He described *g* as behaving like an energy that matters less once there is plenty of it. The law of diminishing returns was a side remark in a book about something else.',
            },
            {
              title: '1989 — Detterman and Daniel revive it',
              body: 'They split standardisation samples by IQ and reported substantially higher inter-subtest correlations in the lowest groups than in the highest. This is the paper that turned the footnote into a research programme.',
            },
            {
              title: '1996 onwards — the method wars',
              body: 'Deary and colleagues showed how sensitive the result is to how you form the groups. Splitting a sample on a variable related to the correlations you then measure is exactly the kind of move that manufactures effects. Later work turned to factor mixture models and local structural equation modelling to avoid the split.',
            },
            {
              title: '2017 — the meta-analysis',
              body: 'Blum and Holling pooled the literature in **Intelligence** (65, 60–66) and concluded that the evidence supports the differentiation hypothesis. This is currently the best single summary.',
            },
            {
              title: '2021 onwards — the artefact objection returns',
              body: 'Sorjonen, Madison and Melin argue that statistical dependencies built into how the data are formed can generate a SLODR-shaped result without any real differentiation. The question is not settled.',
            },
          ],
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'What the claim actually is',
      blocks: [
        {
          t: 'p',
          text: 'The law is a claim about **correlations**, not about scores. Nobody disputes that able pupils score higher. The claim is that their scores on different things are less tied together.',
        },
        { t: 'law-lab', viz: 'slodr-scatter' },
        {
          t: 'terms',
          items: [
            { term: 'Positive manifold', def: 'Every cognitive test correlates positively with every other. The empirical fact behind g.' },
            { term: 'g', def: 'The first factor extracted from that manifold. A statistical summary, not an organ.' },
            { term: 'Differentiation', def: 'The abilities becoming more separable — less dominated by one shared factor — as ability rises.' },
            { term: 'Ability differentiation', def: 'Differentiation across the ability range at a fixed age. This is SLODR proper.' },
            { term: 'Age differentiation', def: 'Differentiation across development. A separate hypothesis that is often confused with SLODR; Bardach and colleagues (2025) argue they are conceptually distinct.' },
            { term: 'Local structural equation modelling', def: 'Estimating the factor structure continuously along the ability range instead of chopping the sample into groups, which avoids the selection problem.' },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The simple version',
          text: 'Imagine measuring height, reach and jump in a group of eight-year-olds and again in a group of professional athletes. Among the children the three go together: the bigger ones are better at everything. Among the athletes they come apart completely, because everyone has enough of the general thing and what is left is specialisation. That is the claim, moved to the mind.',
        },
        {
          t: 'math',
          tex: '\\rho_{xy} = \\lambda_x \\lambda_y',
          caption: 'In a single-factor model, the correlation between two tests is the product of their loadings on g.',
          plain:
            'Two tests correlate with each other only because they both correlate with the same general thing. Multiply how much each one depends on g, and that is how much they will move together. If g matters less to a group, both loadings shrink — and because they are multiplied, the correlation shrinks much faster than either one does.',
          where: [
            { sym: '\\rho_{xy}', def: 'the correlation between test x and test y' },
            { sym: '\\lambda_x', def: 'the loading of test x on g — how strongly that test reflects the general factor' },
            { sym: '\\lambda_y', def: 'the same for test y' },
          ],
          syntax: [
            { sym: '\\rho', say: 'say "rho" — the Greek letter used for a correlation in the population' },
            { sym: '\\lambda', say: 'say "lambda" — the standard symbol for a factor loading' },
            { sym: 'xy', say: 'a subscript: "between x and y"' },
          ],
          worked: {
            title: 'Why a modest drop in loadings is a large drop in correlation',
            steps: [
              'Lower-ability group: both loadings are \\(0.75\\), so \\(\\rho = 0.75 \\times 0.75\\).',
              'That gives \\(\\rho = 0.56\\).',
              'Higher-ability group: suppose each loading falls to \\(0.55\\).',
              'Now \\(\\rho = 0.55 \\times 0.55 = 0.30\\).',
            ],
            why: [
              'the one-factor model: the only shared cause is g',
              'the two tests share 31% of their variance',
              'a drop of 0.20 in each loading — not dramatic on its own',
              'the correlation has nearly halved, and shared variance has fallen from 31% to 9%',
            ],
            answer: 'A modest weakening of g produces a dramatic loosening of the relationship between subjects — which is why differentiation is visible in correlations long before it is visible in scores.',
          },
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The evidence, and why it is hard to get',
      blocks: [
        {
          t: 'table',
          head: ['Study', 'What it did', 'What it found'],
          rows: [
            ['Spearman (1927)', 'Observation across his own correlational studies', 'Correlations smaller among the more able; stated as a law'],
            ['Detterman & Daniel (1989)', 'Split standardisation samples by IQ', 'Markedly higher inter-subtest correlations in the lowest groups'],
            ['Blum & Holling (2017), Intelligence 65, 60–66', 'Meta-analysis of the SLODR literature', 'Support for the differentiation hypothesis'],
            ['Andrzejewski, Oberleiter, Vetter et al. (2024)', 'Austrian IQ standardisation data, n = 1,392, 2005–2018', 'Flynn-effect gains in every domain (d = 0.21 to 0.91) alongside a weakening manifold, R² .908 → .892 — not statistically significant'],
            ['Bardach, Kalinowski, Bailey et al. (2025)', 'Longitudinal, n = 17,979 US children across maths, reading, science, working memory and cognitive flexibility', 'Loadings on general intelligence stayed similar; most domain-specific loadings rose over time. Age and ability differentiation are distinct'],
            ['Sorjonen, Madison & Melin (2021)', 'Reanalysis', 'Statistical dependencies in the usual designs can produce SLODR-shaped results without real differentiation'],
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The methodological trap at the centre of this literature',
          text: 'To test whether correlations differ by ability you have to form ability groups — and you usually form them from the very scores whose correlations you are about to measure. Restricting range always lowers a correlation. Much of the work since 1996 is an attempt to get the answer without making that mistake, which is why the modern papers use mixture models and continuous methods rather than quartile splits.',
        },
        {
          t: 'quote',
          text: 'Our results encourage a nuanced understanding of children\u2019s cognitive development.',
          by: 'Bardach, Kalinowski, Bailey et al. (2025), on finding that specific abilities differentiate while g-loadings hold steady',
        },
      ],
    },
    {
      id: 'critique',
      title: 'What critics say',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Range restriction', body: 'The oldest and strongest objection. Any group formed by cutting a distribution has a narrower spread, and narrower spread mechanically lowers correlations.', tag: 'method' },
            { title: 'Scaling artefacts', body: 'A test that is easy for an able group has a ceiling. Compressed scores near a ceiling cannot correlate well with anything, differentiation or not.', tag: 'method' },
            { title: 'Dependency artefacts', body: 'Sorjonen and colleagues argue that the way SLODR analyses are set up builds in the relationship they then detect.', tag: 'method' },
            { title: 'Small effects', body: 'Even in the supportive data the change is modest. The Austrian manifold moved from R² .908 to .892 and did not reach significance. This is not a dramatic phenomenon.', tag: 'size' },
            { title: 'g is a summary, not a thing', body: 'Describing differentiation as g "mattering less" imports a mental-energy picture Spearman himself used and that most modern theorists reject. Mutualism models get the same positive manifold without any general cause at all.', tag: 'theory' },
            { title: 'Wrong grain for a teacher', body: 'None of this licenses a judgement about an individual child. These are population correlations; the variance within any one pupil\u2019s profile is far larger.', tag: 'use' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'What follows for teaching',
      blocks: [
        {
          t: 'p',
          text: 'Strip the statistics away and one claim survives every version of the argument: a single general number carries less information about a strong pupil than about a weak one. Everything useful follows from that.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Setting by one score hurts most at the top', body: 'A banding built on a general measure is roughly right for the lowest band, where abilities genuinely hang together, and roughly meaningless at the top, where they do not. The able class is the one most likely to be wrongly composed.', tag: 'grouping' },
            { title: 'Stretch should be specific', body: 'There is no single "more able" to extend. The pupil who is three years ahead in number sense may be ordinary in extended writing. Enrichment aimed at a general level misses most of them.', tag: 'challenge' },
            { title: 'Catch-up can be general', body: 'The same logic in reverse: for pupils low in the range the abilities do move together, which is part of why broad interventions — vocabulary, reading fluency, working-memory support — generalise better at the bottom than at the top.', tag: 'intervention' },
            { title: 'Report profiles, not levels', body: 'For your strongest pupils, a profile across strands tells a parent something; a single grade tells them almost nothing they did not already know.', tag: 'reporting' },
          ],
        },
        {
          t: 'example',
          title: 'Two pupils, the same composite score',
          lines: [
            { label: 'The composite', text: 'Both pupils have a standardised score of 128.' },
            { label: 'Pupil A, strands', text: 'Verbal 127, non-verbal 129, quantitative 128. Flat. The general number is an honest summary.' },
            { label: 'Pupil B, strands', text: 'Verbal 141, non-verbal 112, quantitative 131. The single number of 128 describes nobody — least of all this pupil.' },
            { label: 'What SLODR predicts', text: 'Profiles like B get more common the further up the range you go, because that is what weaker correlations between strands mean when you look at individuals.' },
            { label: 'What you do', text: 'Teach the strands. Set B essays that stretch and scaffolds for the spatial work, and stop treating the 128 as a fact about the person.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Look at the strands before the composite, always, and especially for your highest scorers.',
            'Expect able pupils to be uneven, and plan for the unevenness rather than treating it as underachievement.',
            'Use the general picture where it is strongest — in deciding who needs broad support early.',
            'Say "strong in X" rather than "a strong pupil".',
          ],
          dont: [
            'Build a top set from one number and assume it is a coherent group.',
            'Quote SLODR as settled science; the statistical objections are live.',
            'Read a weak correlation between two subjects in your able class as evidence that one of them is badly taught.',
            'Use any of this to lower expectations of a pupil whose composite is low — the law says nothing about ceilings.',
          ],
        },
      ],
    },
  ],
  sources: [
    'Spearman, C. (1904). "General intelligence," objectively determined and measured. American Journal of Psychology, 15, 201–292.',
    'Spearman, C. (1927). The Abilities of Man. London: Macmillan.',
    'Detterman, D. K., & Daniel, M. H. (1989). Correlations of mental tests with each other and with cognitive variables are highest for low-IQ groups. Intelligence, 13, 349–359.',
    'Blum, D., & Holling, H. (2017). Spearman\u2019s law of diminishing returns. A meta-analysis. Intelligence, 65, 60–66.',
    'Andrzejewski, D., Oberleiter, S., Vetter, M., et al. (2024). Increasing IQ test scores and decreasing g: the Flynn effect and decreasing positive manifold strengths in Austria (2005–2018). Read in full for this page.',
    'Bardach, L., Kalinowski, S. J., Bailey, D. H., et al. (2025). Differentiation in cognitive abilities beyond g: the emergence of domain-specific variance in childhood. Read in full for this page.',
    'Sorjonen, K., Madison, G., & Melin, B. (2021). On the possibility that statistical dependencies produce SLODR-like results.',
  ],
  related: ['teaching/theories/intelligence', 'teaching/theories/flynn-effect', 'teaching/approaches/differentiation'],
}

export default guide
