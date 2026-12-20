// Figures for seven teaching theories: contextual interference, the Zeigarnik effect, cognitive
// dissonance, Bernstein's classification and framing, semantic waves, Boudon's primary and
// secondary effects, and the 4C/ID model.
//
// Every number below was read off the primary source named beside it. Where a figure could not
// be obtained from the primary source it is absent rather than estimated, and the guide says so.

// ── Contextual interference ──────────────────────────────────────────────────
// Shea, J. B., & Morgan, R. L. (1979). Contextual interference effects on the acquisition,
// retention, and transfer of a motor skill. Journal of Experimental Psychology: Human Learning
// and Memory, 5(2), 179-187. Read in full. 72 right-handed students (36 male, 36 female) at the
// University of Colorado; a barrier knock-down task; 54 acquisition trials in three sets of 18.
// Group means in seconds, collapsed over sex and task.

export const SHEA = {
  n: 72,
  acquisitionTrials: 54,
  retentionTrials: 18,
  acquisition: { blocked: 1.32, random: 1.69, f: 45.61, df: '1, 68' },
  acquisitionRt: { blocked: 0.19, random: 0.38, f: 89.81 },
  acquisitionMt: { blocked: 1.13, random: 1.31, f: 13.37 },
  acquisitionErrors: { blocked: 4.42, random: 9.13, f: 23.75 },
  retention: { blocked: 1.73, random: 1.31, f: 49.97, df: '1, 64' },
  retentionRt: { blocked: 0.41, random: 0.23, f: 26.91 },
  retentionMt: { blocked: 1.32, random: 1.07, f: 39.16 },
  retentionErrors: { blocked: 4.33, random: 2.1, f: 12.85 },
  sequenceMainEffect: 103.43,
  interaction: 33.8,
  transfer: {
    blocked: { same: 1.42, complex: 2.04, mean: 1.73 },
    random: { same: 1.33, complex: 1.84, mean: 1.58 },
    groupF: 6.93,
    taskF: 395.43,
    interactionF: 3.98,
    interactionRtF: 4.26,
  },
} as const

// Brady, F. (2004). Contextual interference: a meta-analytic study. Perceptual and Motor Skills,
// 99(1), 116-126. Read in full. Cohen's d. Note the paper's own inconsistency: the summary says
// 61 studies, the Results section says 63 met the criteria. 139 effect sizes were computed, two
// were dropped as more than three SDs from the mean, and 137 were analysed.

export const BRADY = {
  effectSizes: 139,
  analysed: 137,
  studiesSummary: 61,
  studiesResults: 63,
  overall: { d: 0.38, sd: 0.52 },
  q: { value: 104.6, df: 136 },
  basic: { d: 0.57, sd: 0.4 },
  applied: { d: 0.19, sd: 0.57 },
  settingF: 24.57,
  adults: { d: 0.5, sd: 0.45 },
  highSchool: { d: 0.1, sd: 0.12 },
  children: { d: 0.09, sd: 0.52 },
  ageF: 14.3,
  fieldAdults: { d: 0.35, sd: 0.46 },
  fieldAgeF: 3.24,
  retention: { d: 0.4, sd: 0.51 },
  transfer: { d: 0.31, sd: 0.5 },
  retentionVsTransferF: 1.11,
  highCi: { d: 0.45, sd: 0.44 },
  mixedCi: { d: 0.23, sd: 0.25 },
  ciAmountF: 19.36,
  meanPower: 0.43,
  failSafeN: 204,
} as const

// Czyż, S. H., Wójcik, A. M., & Solarská, P. (2024). The effect of contextual interference on
// transfer in motor learning. Frontiers in Psychology, 15, 1377122 (PMC11349744). And
// Czyż, S. H., et al. (2024). High contextual interference improves retention in motor learning.
// Scientific Reports, 14, 65753 (PMC11237090). Both read in full. Hedges' g, three-level mixed
// model. "sens" is the pooled value after Cook's D outliers were removed.
//
// One internal inconsistency worth knowing: the transfer paper's abstract gives the applied
// subgroup as SMD = 0.34, its Results section as SMD = 0.37. The Results value is used here.

export type CiRow = {
  label: string
  g: number
  lo: number
  hi: number
  p: string
  sens: number | null
  sensLo?: number
  sensHi?: number
  outcome: 'retention' | 'transfer'
  note?: string
}

export const CI_ROWS: CiRow[] = [
  { label: 'All studies', g: 0.63, lo: 0.33, hi: 0.93, p: '< 0.001', sens: 0.43, sensLo: 0.19, sensHi: 0.67, outcome: 'retention' },
  { label: 'Laboratory', g: 0.92, lo: 0.48, hi: 1.36, p: '< 0.001', sens: 0.93, sensLo: 0.59, sensHi: 1.23, outcome: 'retention' },
  { label: 'Applied / field', g: 0.23, lo: -0.16, hi: 0.62, p: '0.24', sens: -0.01, sensLo: -0.35, sensHi: 0.32, outcome: 'retention', note: 'reverses to favour blocked' },
  { label: 'Under 18', g: 0.02, lo: -0.9, hi: 0.94, p: '0.97', sens: -0.39, sensLo: -1.3, sensHi: 0.51, outcome: 'retention' },
  { label: 'Adults 18-59', g: 0.63, lo: 0.33, hi: 0.93, p: '< 0.001', sens: 0.45, sensLo: 0.24, sensHi: 0.66, outcome: 'retention' },
  { label: 'Adults 60+', g: 1.45, lo: 0.55, hi: 2.35, p: '0.003', sens: 1.64, sensLo: 0.53, sensHi: 2.75, outcome: 'retention' },
  { label: 'All studies', g: 0.55, lo: 0.25, hi: 0.86, p: '< 0.001', sens: 0.4, sensLo: 0.18, sensHi: 0.62, outcome: 'transfer' },
  { label: 'Laboratory', g: 0.75, lo: 0.26, hi: 1.25, p: '0.004', sens: 0.62, sensLo: 0.24, sensHi: 1.01, outcome: 'transfer' },
  { label: 'Applied / field', g: 0.37, lo: -0.02, hi: 0.69, p: '0.06', sens: 0.11, sensLo: -0.13, sensHi: 0.34, outcome: 'transfer' },
  { label: 'Under 18', g: 0.12, lo: -0.28, hi: 0.53, p: '0.54', sens: null, outcome: 'transfer' },
  { label: 'Adults 18-59', g: 0.54, lo: 0.16, hi: 0.92, p: '< 0.001', sens: 0.38, sensLo: 0.13, sensHi: 0.62, outcome: 'transfer' },
  { label: 'Adults 60+', g: 1.28, lo: -0.34, hi: 2.9, p: '0.10', sens: null, outcome: 'transfer' },
]

export const CI_META = {
  transferStudies: 34,
  transferEffects: 86,
  transferParticipants: 1421,
  retentionStudies: 54,
  transferI2: 86,
  retentionI2: 90,
  qualityStrong: 0,
  qualityModerate: 2,
  weakSelectionBias: 26,
  weakWithdrawals: 30,
  ammar: 0.243,
} as const

// ── The Zeigarnik effect ─────────────────────────────────────────────────────
// Ghibellini, R., & Meier, B. (2025). Interruption, recall and resumption: a meta-analysis of
// the Zeigarnik and Ovsiankina effects. Humanities and Social Sciences Communications.
// Read in full. Three different ways of expressing the same thing give three different answers;
// that is the whole point of the paper.

export const ZEIGARNIK_MEASURES = [
  {
    key: 'meanRatio',
    name: 'mean of the ratios',
    formula: 'mean(IR / CR)',
    withOriginal: 1.13,
    withoutOriginal: 1.09,
    nWith: 7,
    nWithout: 6,
    reading: 'Interrupted tasks recalled 13% better (9% with Zeigarnik’s own study removed).',
    verdict: 'The measure Zeigarnik used in 1927. The authors judge it inflated and especially sensitive to extreme values.',
  },
  {
    key: 'ratioOfMeans',
    name: 'ratio of the means',
    formula: 'mean(IR) / mean(CR)',
    withOriginal: 0.99,
    withoutOriginal: 0.99,
    nWith: 38,
    nWithout: 37,
    reading: 'Interrupted and finished tasks recalled about equally.',
    verdict: 'The most commonly used measure. The authors note it still tilts in favour of interrupted tasks.',
  },
  {
    key: 'proportion',
    name: 'proportion of all recall',
    formula: 'IR / TR',
    withOriginal: 49.43,
    withoutOriginal: 49.16,
    nWith: 14,
    nWithout: 13,
    reading: 'Interrupted tasks are 49% of everything recalled — slightly fewer than half.',
    verdict: 'Introduced by Marrow (1938). The measure the authors recommend: it reports finished tasks too.',
  },
] as const

export const ZEIGARNIK = {
  dz: 0.15,
  dzN: 8,
  conditions: [
    { name: 'Relaxed', ratio: 1.07, body: 'An informal atmosphere; the task is framed as helping the experimenter test the materials.' },
    { name: 'Neutral', ratio: 0.96, body: 'A sober, task-focused description with no attempt to create an atmosphere.' },
    { name: 'Achievement', ratio: 0.88, body: 'A formal, demanding framing: the tasks are presented as a measure of intellect.' },
  ],
  conditionsN: 16,
  motivation: [
    { name: 'High', ratio: 1.0 },
    { name: 'Moderate', ratio: 0.92 },
    { name: 'Low', ratio: 0.96 },
  ],
  motivationN: 7,
  ovsiankina: { withOriginal: 67.0, withoutOriginal: 66.79, nWith: 21, nWithout: 20, chance: 50 },
} as const

// ── Cognitive dissonance ─────────────────────────────────────────────────────
// Festinger, L., & Carlsmith, J. M. (1959). Cognitive consequences of forced compliance.
// Journal of Abnormal and Social Psychology, 58(2), 203-210. Read in full from the York
// University transcription. 71 male Stanford students; 11 discarded, leaving 20 per condition.
// Interview ratings on a -5 to +5 scale. All tests two-tailed.

export const FESTINGER = {
  recruited: 71,
  discarded: 11,
  perCondition: 20,
  discardReasons: [
    'Five were suspicious that being paid to talk to the girl was the real purpose (three $1, two $20).',
    'Two told the girl they had been hired and that the experiment was really boring (both $1).',
    'Three refused the money and refused to be hired (one $1, two $20).',
    'One demanded the girl’s phone number so he could call and explain (in the $1 condition).',
  ],
  questions: [
    {
      key: 'enjoyable',
      label: 'How enjoyable the tasks were',
      control: -0.45,
      one: 1.35,
      twenty: -0.05,
      tests: [
        { pair: '$1 vs control', t: 2.48, p: '.02' },
        { pair: '$1 vs $20', t: 2.22, p: '.03' },
      ],
      note: 'The result the experiment was built to produce.',
    },
    {
      key: 'again',
      label: 'Desire to take part in a similar experiment',
      control: -0.62,
      one: 1.2,
      twenty: -0.25,
      tests: [
        { pair: '$1 vs control', t: 1.78, p: '.08' },
        { pair: '$1 vs $20', t: 1.46, p: '.15' },
      ],
      note: 'Same direction, same size, more variance — so it falls short of significance.',
    },
    {
      key: 'important',
      label: 'Scientific importance of the experiment',
      control: null,
      one: null,
      twenty: null,
      tests: [
        { pair: '$1 vs $20', t: 1.79, p: '.08' },
        { pair: '$1 vs control', t: 1.21, p: 'ns' },
      ],
      note: 'A second route out of dissonance: inflate the value of the reason you were given. Weakly present.',
    },
    {
      key: 'learned',
      label: 'How much they learned',
      control: null,
      one: null,
      twenty: null,
      tests: [{ pair: 'largest of any pair', t: 0.48, p: 'ns' }],
      note: 'Included as a control. Dissonance cannot be reduced here, and nothing moved.',
    },
  ],
  raterReliability: { lo: 0.61, hi: 0.88, mean: 0.71 },
} as const

// ── Bernstein: classification and framing ────────────────────────────────────
// Case study: Diehl, M., Lindgren, J., & Leffler, E. (2015). The impact of classification and
// framing in entrepreneurial education: field observations in two lower secondary schools.
// Universal Journal of Educational Research, 3(8), 489-501. Read in full (open access).

export const BERNSTEIN_CASE = {
  school1Observations: 21,
  school2Observations: 31,
  total: 52,
  subjects: ['social science', 'science', 'mathematics'],
  findings: [
    'Classification was strong in both schools: teachers planned and taught their own lessons, and related to each other through their subjects rather than as teachers.',
    'Framing was stronger at school 2 on all four dimensions — who rules communication, criteria, time and pace, and order (p < 0.05).',
    'Both schools therefore ran on a collection code, but the code was more pronounced at school 2.',
    'Within schools, framing varied more by individual teacher than by subject: in social science it alternated between strong and weak depending on who was teaching.',
    'Weak framing produced "time-consuming uncertainty and confusion" — but also forced pupils to solve problems themselves.',
    'A whole-school theme week temporarily weakened classification without changing everyday practice.',
  ],
} as const

export const BERNSTEIN_QUOTES = [
  {
    text: 'Thus, in the case of strong classification, we have strong insulation between the categories and each category has a unique identity, its unique voice, its own specialized rules of internal relations. In the case of weak classification, we have less specialized discourses, less specialized identities, less specialized voices. But classifications, strong or weak, always carry power relations.',
    by: 'Bernstein, Pedagogy, Symbolic Control and Identity (2000), p. 21',
  },
  {
    text: 'Classification refers to what, and framing is concerned with how meanings are to be put together, the forms by which they are to be made public and the nature of the social relationship that go with it.',
    by: 'Bernstein, as quoted in Diehl, Lindgren & Leffler (2015), p. 27',
  },
]

// ── Semantic waves ───────────────────────────────────────────────────────────
// Maton, K. (2013). Making semantic waves: a key to cumulative knowledge-building. Linguistics
// and Education, 24(1), 8-22. And Macnaught, L., Maton, K., Martin, J. R., & Matruglio, E.
// (2013). Jointly constructing semantic waves: implications for teacher training. Linguistics
// and Education, 24(1), 50-63. The full texts of both are behind paywalls or dead repository
// links; the account here rests on the published abstracts and on the descriptions in the
// companion papers. No numeric profile data is reproduced, because none was obtainable.

export const SEMANTIC_PROFILES = [
  {
    key: 'highFlatline',
    name: 'High semantic flatline',
    body: 'The lesson stays abstract and condensed throughout. Definitions, technical terms, a textbook register. Nothing is ever brought down to a case.',
    cost: 'Pupils who already hold the concept follow it. Pupils who do not have nothing to attach it to.',
    points: [78, 76, 80, 77, 79, 76, 78],
  },
  {
    key: 'lowFlatline',
    name: 'Low semantic flatline',
    body: 'The lesson stays concrete throughout. Stories, examples, the teacher’s own anecdotes, the practical activity. Nothing is ever packed back up.',
    cost: 'Pupils enjoy it and can recount the examples. They cannot apply the idea to a case they have not met.',
    points: [22, 24, 20, 23, 21, 24, 22],
  },
  {
    key: 'wave',
    name: 'Semantic wave',
    body: 'The concept is unpacked into a concrete case, then deliberately repacked into the technical term, more than once.',
    cost: 'Costs time, and the repacking is the half teachers skip. Maton argues it is what makes learning cumulative rather than segmented.',
    points: [80, 42, 22, 48, 82, 30, 78],
  },
] as const

export const SEMANTIC_DIMENSIONS = [
  {
    term: 'Semantic gravity (SG)',
    def: 'How far a meaning depends on its context. Stronger gravity (SG+) means more tied to a particular case; weaker gravity (SG−) means more decontextualised. "This beaker got hotter" is SG+; "exothermic" is SG−.',
  },
  {
    term: 'Semantic density (SD)',
    def: 'How much meaning is condensed into a word or practice. Stronger density (SD+) packs more in; weaker density (SD−) spreads it out. "Oxidation" is SD+; "the thing that happens when iron goes rusty" is SD−.',
  },
  {
    term: 'Semantic profile',
    def: 'The path a lesson, a text or a unit traces through those two strengths over time, plotted as a line.',
  },
  {
    term: 'Semantic wave',
    def: 'A profile with recurrent movement up and down the range: unpacking and then repacking. The claim is that cumulative knowledge-building requires waves, not flat lines.',
  },
  {
    term: 'Semantic flatline',
    def: 'A profile that stays at one strength. High flatlines keep everything abstract; low flatlines keep everything concrete. Both produce segmented knowledge.',
  },
]

// ── Boudon: primary and secondary effects ────────────────────────────────────
// Boudon, R. (1974). Education, Opportunity, and Social Inequality. The two headline estimates
// below come from the authors' own abstracts, both read directly:
//   Erikson, R., Goldthorpe, J. H., Jackson, M., Yaish, M., & Cox, D. R. (2005). On class
//   differentials in educational attainment. PNAS, 102(27), 9730-9733 (PMC1172254).
//   Jackson, M., Erikson, R., Goldthorpe, J. H., & Yaish, M. (2007). Primary and secondary
//   effects in class differentials in educational attainment: the transition to A-level courses
//   in England and Wales. Acta Sociologica, 50(3).
// The theoretical account and the critique follow Thompson, R., Explaining inequality?
// (University of Huddersfield repository, accepted version), read in full.

export const BOUDON = {
  erikson2005: {
    where: 'England and Wales, progression to higher secondary education at 16',
    finding: 'Primary effects were roughly three times the size of secondary effects.',
    ratio: 3,
  },
  jackson2007: {
    where: 'England and Wales, the transition to A-level courses',
    finding: 'Secondary effects accounted for at least a quarter, and possibly up to half, of class differentials measured by odds ratios.',
    lo: 25,
    hi: 50,
  },
  boudonQuote: {
    text: 'IEO is generated by a two-component process. One component is related mainly to the cultural effects of the stratification system. The other introduces the assumption that even with other factors being equal, people will make different choices according to their position in the stratification system. In other words, it is assumed (1) that people behave rationally in the economic sense … but that (2) they also behave within decision fields whose parameters are a function of their position in the stratification system.',
    by: 'Boudon (1974), p. 36',
  },
  persistQuote: {
    text: 'assert themselves repeatedly throughout the life of a cohort',
    by: 'Boudon (1974), p. 86, on secondary effects — whereas primary effects tend to die away higher up the system',
  },
  mechanisms: [
    {
      name: 'Relative risk aversion',
      body: 'Families in every class want to avoid downward mobility for their children. A middle-class child who settles for a modest qualification risks falling below their parents; a working-class child with the same qualification does not. The same qualification therefore carries a different risk, so the same choice looks rational to one family and not the other.',
    },
    {
      name: 'Subjective probability of success',
      body: 'Classes differ in how likely they think the next stage is to work out — partly because they really do differ, and partly because a working-class child may need a higher expected chance before committing.',
    },
    {
      name: 'Resources against cost',
      body: 'Even where tuition is free, forgone earnings weigh more heavily on a poorer family. Strategic knowledge of how the system works is a resource too.',
    },
  ],
  critiques: [
    {
      title: 'The decomposition assumes a causal model',
      body: 'Reading the split as "performance versus choice" assumes nothing unobserved sits between class, performance and attainment. An unmeasured variable affecting both can push the estimate of secondary effects either way.',
    },
    {
      title: 'Anticipatory decisions hide inside primary effects',
      body: 'Erikson et al. note that a pupil who has already decided not to continue may stop trying, so their lower performance is itself a consequence of the choice. That makes secondary effects look smaller than they are.',
    },
    {
      title: 'Performance measures can inflate the split',
      body: 'The size of the secondary share depends on how well performance is measured. A coarse measure leaves more variance to be attributed to "choice".',
    },
    {
      title: 'Choice may not be free enough to be called choice',
      body: 'Cultural-reproduction accounts — Bourdieu above all — reject the framing. For Bourdieu inequality is one process in which habitus and field condition the whole experience of education, not two components, one cultural and one rational.',
    },
  ],
} as const

// ── 4C/ID ────────────────────────────────────────────────────────────────────
// Van Merriënboer, J. J. G., Clark, R. E., & de Croock, M. B. M. (2002). Blueprints for complex
// learning: the 4C/ID-model. Educational Technology Research and Development, 50(2), 39-64.
// Meta-analysis: Costa, J. M., Miranda, G. L., & Melo, M. (2022). Four-component instructional
// design (4C/ID) model: a meta-analysis on use and effect. Learning Environments Research,
// 25, 445-463. Abstract read directly at the publisher; the full text is paywalled, so only the
// figures the abstract states are given here.

export const FOURCID = {
  metaD: 0.79,
  metaModerator: 'The level of study was a significant moderator: the effect was larger in higher education.',
  components: [
    {
      name: 'Learning tasks',
      tag: 'whole, concrete, authentic',
      body: 'The backbone. Whole tasks that call on all the constituent skills at once, ordered in task classes from simple to complex, with support fading to zero inside each class.',
      detail: 'A task class is a set of tasks of equivalent difficulty. Within a class the first task is a worked example, the last is unsupported; then the next class raises the difficulty and support returns.',
    },
    {
      name: 'Supportive information',
      tag: 'the theory, available throughout',
      body: 'What learners need for the non-recurrent, reasoning parts of the task: mental models of how the domain is organised and cognitive strategies for approaching problems.',
      detail: 'Presented per task class, before the class begins, and left available. It is studied, not drilled: it has to be elaborated into what the learner already knows.',
    },
    {
      name: 'Procedural information',
      tag: 'just in time, then faded',
      body: 'The step-by-step how-to for the recurrent, routine parts: the rules that should end up automated. Given exactly when first needed, in the middle of the task.',
      detail: 'Delivered as instance-level instruction and corrective feedback, then faded quickly as the routine is mastered. Keeping it visible after that is redundancy, which costs working memory.',
    },
    {
      name: 'Part-task practice',
      tag: 'only for the routines that must be automatic',
      body: 'Additional repetitive drill on a single routine, added only when whole-task practice cannot supply enough repetitions for the automaticity the whole skill needs.',
      detail: 'It starts after the routine has been met in a whole task, so the drill has something to attach to. This is the one place 4C/ID endorses isolated drill.',
    },
  ],
  steps: [
    'Design learning tasks',
    'Sequence task classes',
    'Set performance objectives',
    'Design supportive information',
    'Analyse cognitive strategies',
    'Analyse mental models',
    'Design procedural information',
    'Analyse cognitive rules',
    'Analyse prerequisite knowledge',
    'Design part-task practice',
  ],
  supportLevels: [
    { name: 'Worked example', learner: 0, body: 'The learner studies a complete solution with every step given.' },
    { name: 'Completion task', learner: 35, body: 'Part of the solution is given; the learner finishes it.' },
    { name: 'Reverse completion', learner: 65, body: 'The learner does the early steps; the end is given.' },
    { name: 'Conventional task', learner: 100, body: 'The whole task, unsupported. The last task in the class.' },
  ],
} as const
