import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Intelligence is the most studied construct in psychology and the most misused in education. Teachers meet it as cognitive ability tests, as “he is bright but lazy”, as setting decisions and as a reason not to expect much of a child. The research supports some of that and contradicts most of it, and the distinctions matter for how a school treats its students.',
  nutshell: [
    '**g**, the positive manifold, is a robust statistical finding: performance on different cognitive tasks correlates.',
    '**CHC theory** is the standard modern model: g over broad abilities — fluid reasoning, comprehension-knowledge, working memory, processing speed and others.',
    'IQ **predicts** school attainment moderately well at group level, and predicts an individual’s ceiling badly.',
    'Scores are **not fixed**: the Flynn effect, schooling effects and intervention studies all show movement.',
    'The teaching implication is almost the opposite of the folk one: ability tests are useful for **spotting underperformance and specific difficulties**, not for setting expectations.',
  ],
  sections: [
    {
      id: 'what',
      title: 'What the construct is',
      blocks: [
        { t: 'p', text: 'Spearman noticed in 1904 that children good at one school subject tended to be good at others, and called the shared variance g. A century later the positive manifold is one of the most replicated findings in psychology. What g *is* — a single mental resource, an emergent property of many processes, or a statistical artefact of mutual development — remains genuinely open.' },
        {
          t: 'levels',
          caption: 'The Cattell–Horn–Carroll hierarchy, simplified.',
          items: [
            { name: 'Stratum III: g', body: 'General ability: the common variance across all cognitive tests.' },
            { name: 'Stratum II: broad abilities', body: 'Fluid reasoning (Gf), comprehension-knowledge (Gc), working memory, processing speed, visual and auditory processing, long-term retrieval, quantitative knowledge, reading and writing.' },
            { name: 'Stratum I: narrow abilities', body: 'Dozens of specific skills measured by individual subtests.' },
          ],
        },
        {
          t: 'terms',
          items: [
            { term: 'Fluid intelligence (Gf)', def: 'Reasoning with novel material. Peaks in early adulthood and declines; most affected by sleep, stress and illness.' },
            { term: 'Crystallised intelligence (Gc)', def: 'Accumulated knowledge and vocabulary. Grows throughout life and is the one schooling most directly builds.' },
            { term: 'Working memory', def: 'Holding and manipulating information now. Strongly related to classroom learning and the easiest to accommodate for.' },
            { term: 'Processing speed', def: 'How quickly simple cognitive operations run. Low speed looks like inattention and like “careless” work.' },
          ],
        },
      ],
    },
    {
      id: 'claims',
      title: 'What is true, contested and false',
      blocks: [
        {
          t: 'table',
          head: ['Claim', 'Status'],
          rows: [
            ['Cognitive test scores correlate with school attainment', 'True; correlations around 0.5 to 0.7 at group level, which leaves a great deal unexplained for any individual'],
            ['IQ is fixed from birth', 'False. An extra year of schooling is associated with gains of a few IQ points; scores rose substantially across the twentieth century (the Flynn effect)'],
            ['Heritability means unchangeable', 'False. Heritability describes variance in a population under current conditions; it says nothing about the malleability of an individual or about what a different environment would produce'],
            ['Intelligence is a single thing', 'Contested. g is real as a statistic; what underlies it is not settled'],
            ['There are multiple independent intelligences (Gardner)', 'Not supported as separate intelligences; the abilities exist and correlate, which is what the theory denies'],
            ['Brain training raises general intelligence', 'Not supported. Gains are specific to trained tasks, with little far transfer'],
            ['Tests are culturally neutral', 'False. Content, language and test-taking familiarity all matter, which is why score gaps between groups are not evidence about ability'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The prediction trap', text: 'A correlation of 0.6 between a cognitive test and later results means the test explains around a third of the variation. In a class of thirty, you will be wrong about several children, and the ones you are wrong about will know you were. Use the test to ask a question, never to make a prediction you then act on.' },
      ],
    },
    {
      id: 'useful',
      title: 'What ability data is actually good for',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Spotting underperformance', body: 'A student with strong reasoning and weak attainment is a question: what is in the way? Missed schooling, language, undiagnosed need, disengagement, health.' },
            { title: 'Finding specific difficulties', body: 'A profile with a sharp dip — weak verbal with strong non-verbal, or very low processing speed — points at something specific and actionable.' },
            { title: 'Identifying able children who are missed', body: 'Particularly those with poor literacy, English as an additional language, or behaviour that masks ability.' },
            { title: 'Not for setting', body: 'Grouping by a single ability number locks in a prediction and becomes self-fulfilling. See the streaming evidence.' },
            { title: 'Not for expectation', body: 'Teacher expectation effects are real and small; the damage comes from acting on a low prediction for years.' },
            { title: 'Not for reporting to parents as a ceiling', body: '“He is a 95 child” is both statistically illiterate and demotivating. Report what the child can do and what comes next.' },
          ],
        },
      ],
    },
    {
      id: 'heritability',
      title: 'Heritability, carefully',
      blocks: [
        { t: 'p', text: 'Twin and adoption studies estimate the heritability of cognitive ability at roughly 50 per cent in adolescence, rising with age. These numbers are regularly misread. Heritability is the proportion of *variance in a population* attributable to genetic variance under the conditions studied; it is not the proportion of an individual’s ability that is genetic, and it changes when environments change.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The classic illustration', body: 'Height is highly heritable and average height rose by many centimetres in a century through nutrition. High heritability and large environmental effects coexist comfortably.' },
            { title: 'Gene–environment correlation', body: 'Children partly select and evoke their environments, so “genetic” effects run partly through experience — including which books are in the house and which teacher takes an interest.' },
            { title: 'Restricted environments reduce heritability', body: 'In deprived conditions, environment accounts for much more of the variance. Heritability estimates come from relatively advantaged samples.' },
            { title: 'The teaching conclusion', body: 'Nothing in behaviour genetics tells a teacher to expect less of a particular child. Plomin and most behaviour geneticists say this explicitly; it is misquoted constantly.' },
          ],
        },
        { t: 'quote', text: 'Heritability is a statement about a population at a moment, not a prophecy about a person in front of you.', by: 'The sentence worth remembering' },
      ],
    },
  ],
  sources: [
    'Carroll, J. B. (1993). Human Cognitive Abilities. Cambridge University Press.',
    'Nisbett, R. E. et al. (2012). Intelligence: new findings and theoretical developments. American Psychologist.',
    'Ritchie, S. J. & Tucker-Drob, E. M. (2018). How much does education improve intelligence? A meta-analysis. Psychological Science.',
    'Plomin, R. & von Stumm, S. (2018). The new genetics of intelligence. Nature Reviews Genetics.',
  ],
  related: ['teaching/theories/myths', 'teaching/concepts/streaming-and-tracking', 'teaching/concepts/teacher-expectations', 'teaching/differentiation/advanced'],
}

export default guide
