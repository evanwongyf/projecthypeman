// Published figures for six teaching laws and effects. Every number here was read from the
// paper named beside it. Where a figure could not be obtained from the primary source it is
// absent rather than estimated, and the component that would have drawn it says so.

// ── Kruger & Dunning (1999), Journal of Personality and Social Psychology 77(6), 1121–1134 ──
// "Unskilled and unaware of it: how difficulties in recognizing one's own incompetence lead
// to inflated self-assessments." Percentile figures are from the Results sections of each
// study; the bottom- and top-quartile values are the ones the authors report in the text.

export type DkStudy = {
  id: string
  label: string
  domain: string
  n: number
  // Means for the whole sample.
  overallAbility: number
  overallTest: number | null
  // Bottom quartile: actual percentile, and what they thought.
  bottomN: number
  bottomActual: number
  bottomAbility: number
  bottomTest: number | null
  // Top quartile.
  topN: number | null
  topActual: number | null
  topAbility: number | null
  topTest: number | null
  // Raw score, perceived vs actual, where the paper gives it.
  raw?: { perceived: number; actual: number; outOf: number }
  note: string
}

export const DK_STUDIES: DkStudy[] = [
  {
    id: 'humour',
    label: 'Study 1 — humour',
    domain: 'Rating which jokes are funny, scored against a panel of professional comedians',
    n: 65,
    overallAbility: 66,
    overallTest: null,
    bottomN: 16,
    bottomActual: 12,
    bottomAbility: 58,
    bottomTest: null,
    topN: null,
    topActual: null,
    topAbility: null,
    topTest: null,
    note: 'Self-rated ability did correlate with actual ability, r(63) = .39, p < .001 — the bottom quartile had an inkling, just not the size of it.',
  },
  {
    id: 'logic',
    label: 'Study 2 — logical reasoning',
    domain: '20 items from a Law School Admission Test preparation guide',
    n: 45,
    overallAbility: 66,
    overallTest: 61,
    bottomN: 11,
    bottomActual: 12,
    bottomAbility: 68,
    bottomTest: 62,
    topN: 13,
    topActual: 86,
    topAbility: 74,
    topTest: 68,
    raw: { perceived: 14.2, actual: 9.6, outOf: 20 },
    note: 'Correlations between actual ability and the three self-ratings ran .05 to .19, all non-significant.',
  },
  {
    id: 'grammar',
    label: 'Study 3 — grammar',
    domain: '20 items on American Standard Written English',
    n: 84,
    overallAbility: 71,
    overallTest: 68,
    bottomN: 17,
    bottomActual: 10,
    bottomAbility: 67,
    bottomTest: 61,
    topN: 19,
    topActual: 89,
    topAbility: 72,
    topTest: 70,
    raw: { perceived: 12.9, actual: 9.2, outOf: 20 },
    note: 'Perceived general grammar ability was uncorrelated with the actual score, r(82) = .14, ns.',
  },
  {
    id: 'wason',
    label: 'Study 4 — logic, before training',
    domain: '10 Wason selection-task problems',
    n: 140,
    overallAbility: 64,
    overallTest: 61,
    bottomN: 37,
    bottomActual: 13,
    bottomAbility: 55,
    bottomTest: 53,
    topN: 28,
    topActual: 90,
    topAbility: 76,
    topTest: 79,
    raw: { perceived: 5.5, actual: 0.3, outOf: 10 },
    note: 'The bottom quartile answered 0.3 of 10 problems correctly and thought they had answered 5.5.',
  },
]

// Study 3, phase 2: can poor performers recognise competence in other people?
export const DK_GRADING = {
  bottomR: 0.37,
  topR: 0.66,
  tGrading: 2.09,
  bottomAbsMiscalibration: 17.4,
  topAbsMiscalibration: 9.2,
  tAbs: 2.49,
}

// Study 4: the training manipulation. Metacognitive accuracy is the number of the 10 items a
// participant correctly identified as right or wrong.
export const DK_TRAINING = {
  metaTrained: 9.3,
  metaUntrained: 6.3,
  metaBottomTrained: 9.3,
  metaBottomUntrained: 3.5,
  metaTopTrained: 9.9,
  nTrainedBottom: 19,
  pre: { ability: 55, test: 51, raw: 5.3 },
  post: { ability: 44, test: 32, raw: 1.0 },
}

// The authors' own accounting, from Limitations of the Present Analysis.
export const DK_AUTHORS_CAVEAT = {
  bottomOverestimateBy: 50,
  otherQuartilesOverestimateBy: 6,
}

// ── Campbell's law, Goodhart's law ───────────────────────────────────────────
// Jacob & Levitt (2003), "Rotten apples: an investigation of the prevalence and predictors of
// teacher cheating", Quarterly Journal of Economics 118(3). Chicago public schools, over
// 35,000 classrooms, grades 3–7, 1993–1999.

export const ROTTEN = {
  prevalenceLo: 4,
  prevalenceHi: 5,
  strictBaseline: 1.1,
  anySubjectLo: 3.4,
  anySubjectHi: 5.6,
  probationEffectPp: 0.43,
  socialPromotionEffectPp: 0.65,
  probationThreshold: 15,
  retested: 100,
}

// Atlanta Public Schools, 2009 CRCT. Figures from the Georgia Bureau of Investigation report
// of July 2011 and the 2014–15 trial.
export const ATLANTA = {
  year: 2009,
  schoolsCheating: 44,
  schoolsInvestigated: 56,
  educatorsImplicated: 178,
  indicted: 35,
  convicted: 11,
  triedCount: 12,
  naepGain: 14,
  naepFrom: 2002,
  naepTo: 2009,
  verdict: 'April 2015',
}

// ── Spearman's law of diminishing returns ────────────────────────────────────
// Andrzejewski, Oberleiter, Vetter et al. (2024), "Increasing IQ test scores and decreasing g:
// the Flynn effect and decreasing positive manifold strengths in Austria (2005–2018)".
export const AUSTRIA = {
  n: 1392,
  from: 2005,
  to: 2018,
  dLo: 0.21,
  dHi: 0.91,
  manifoldFrom: 0.908,
  manifoldTo: 0.892,
  significant: false,
}

// Bardach, Kalinowski, Bailey et al. (2025), "Differentiation in cognitive abilities beyond g".
export const BARDACH = {
  n: 17979,
  domains: ['mathematics', 'reading', 'science', 'working memory', 'cognitive flexibility'],
}

// ── The Flynn effect ─────────────────────────────────────────────────────────
// Winter, Trudel & Kaufman (2024), "Wait, where's the Flynn effect on the WAIS-5?"
export const WAIS5 = {
  expectedPerDecade: 3,
  observed: 1.2,
  nAdults: 186,
  ageLo: 16,
  ageHi: 90,
  meanAge: 47.8,
  nSixteens: 98,
}

// Bratsberg & Rogeberg (2018), PNAS 115(26), 6674–6678.
export const NORWAY = {
  cohortFrom: 1962,
  cohortTo: 1991,
}

// Giangrande, Womack, Finkel et al. (2026), subtest-level Flynn effect, ages 7–15.
export const GIANGRANDE = {
  n: 1187,
  from: 1957,
  to: 1999,
}

// ── The illusion of explanatory depth ────────────────────────────────────────
// Rozenblit & Keil (2002), Cognitive Science 26(5), 521–562. The paper reports 12 studies;
// the five rating phases below are its Study 1 procedure. The paper's own mean ratings on
// the 1–7 scale are NOT reproduced here, because they could not be read from the primary
// source — the component that shows the phases says so on its face.
export const IOED_PHASES = [
  { id: 'T1', name: 'Rate your understanding', body: 'Rate how well you understand how the device works, 1 to 7, before doing anything else.' },
  { id: 'T2', name: 'Write the explanation', body: 'Write out, step by step, how the device actually works. Then re-rate.' },
  { id: 'T3', name: 'Answer a diagnostic question', body: 'Answer one specific question about the mechanism — the kind an expert would ask. Then re-rate.' },
  { id: 'T4', name: 'Read the expert account', body: 'Read a short, correct explanation written by someone who knows. Then re-rate your ORIGINAL understanding.' },
  { id: 'T5', name: 'Rate what you know now', body: 'Rate your understanding as it stands after reading the account.' },
]

export const IOED_DEVICES = ['a zip', 'a flush toilet', 'a cylinder lock', 'a helicopter', 'a sewing machine', 'a car speedometer', 'a piano key', 'a crossbow']

// The domains Studies 7–10 compared. The paper's conclusion is that the illusion is markedly
// larger for explanatory knowledge than for the other four kinds.
export const IOED_DOMAINS = [
  { name: 'Devices', kind: 'How a mechanism works', illusion: 'large' },
  { name: 'Natural phenomena', kind: 'Why something in nature happens', illusion: 'large' },
  { name: 'Procedures', kind: 'How to do something', illusion: 'small' },
  { name: 'Narratives', kind: 'What happened in a story', illusion: 'small' },
  { name: 'Facts', kind: 'A single piece of information', illusion: 'small' },
]

// ── The hypercorrection effect ───────────────────────────────────────────────
// Butterfield & Metcalfe (2001), JEP:LMC 27(6), 1491–1494, named the effect. The three
// mechanism studies below were read in full.
export const HYPER_SOURCES = [
  {
    cite: 'Kulhavy (1977)',
    what: 'Noticed first, in a review of written feedback: students who answered confidently and wrongly were the most likely to remember the correction.',
  },
  {
    cite: 'Butterfield & Metcalfe (2001)',
    what: 'Named it. General-knowledge questions, a confidence rating on each answer, corrective feedback, then a retest of the items got wrong. High-confidence errors were corrected more often than low-confidence ones.',
  },
  {
    cite: 'Fazio & Marsh (2009)',
    what: 'Surprise. Participants remembered the surface appearance of feedback better when it did not match expectations, and remembered its content better too.',
  },
  {
    cite: 'Metcalfe & Finn (2011)',
    what: 'Partial knowledge. After a high-confidence error, people were more likely to pick the right answer on a second guess, to generate it when told to try again, to produce it from a two-letter cue, and needed fewer letter prompts. When they said they knew it all along, they were right.',
  },
  {
    cite: 'Eich, Stern & Metcalfe (2012)',
    what: 'Older adults, despite higher overall accuracy and good basic metacognition, showed a diminished effect — the link between confidence in an error and the chance of correcting it was not significantly above zero.',
  },
]
