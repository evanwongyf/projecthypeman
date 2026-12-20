// Models and data behind the memory-law labs. Every parameter here is either taken from a
// published paper (cited beside it) or is an explicit illustrative choice, marked as such.

// ── Jost's law ─────────────────────────────────────────────────────────────

/**
 * Power forgetting function, in the form Wixted (2004, p. 866) uses to illustrate Jost's law:
 * R(t) = N1 * t^(-k), where N1 is the number of items remembered after one unit of time and
 * k governs the proportional rate of decay.
 */
export function powerRetention(N1: number, k: number, t: number) {
  return N1 * Math.pow(Math.max(t, 1e-6), -k)
}

/** Exponential forgetting, R(t) = N0 * e^(-kt): the form Jost's law is incompatible with. */
export function expRetention(N0: number, k: number, t: number) {
  return N0 * Math.exp(-k * t)
}

/** Proportional loss over the next `dt`, as a percentage of present strength. */
export function proportionalLoss(f: (t: number) => number, t: number, dt: number) {
  const a = f(t)
  const b = f(t + dt)
  return a <= 0 ? 0 : ((a - b) / a) * 100
}

/**
 * Slamecka & McElree (1983), as reported by Wixted (2004, p. 866): over the first day the
 * low degree-of-learning function drops 51% and the high one 36%; after day 1 the daily
 * proportional rates are 13.8% and 11.5% respectively.
 */
export const SLAMECKA = {
  day1Drop: { low: 51, high: 36 },
  afterDay1PerDay: { low: 13.8, high: 11.5 },
} as const

// ── The fan effect: ACT-R ──────────────────────────────────────────────────

/**
 * Parameters of the best-fitting ACT-R model in Sohn, Anderson, Reder & Goode (2004),
 * Psychonomic Bulletin & Review 11(4), 729-734, Table 3. Latency T = F * e^(-A); activation
 * A_i = B_i + sum_j W_j S_ji, with S_ji = S - ln(n_j). Attentional weight totals 1 across
 * sources; .667 is shared between the person and location dimensions.
 */
export const ACTR = {
  F: 911, // scale factor, ms
  S: 1.25, // total associative strength
  Wf: 0.398, // attentional weight, focused dimension
  Wn: 0.269, // attentional weight, non-focused dimension
  Weq: 0.334, // equal-weight alternative, rejected by the fit
  intercept: { person: 689, location: 650 }, // ms, by condition
  chi2: { best: 38.78, bestDf: 31, equalW: 48.78, equalWDf: 32 },
} as const

/**
 * Predicted recognition latency in milliseconds for a probe whose focused dimension has
 * `fanF` associations and whose non-focused dimension has `fanN`.
 * Base-level activation is held at 0, which is what the published model does for these
 * equally practised facts; the intercept absorbs encoding and motor time.
 */
export function fanLatency(fanF: number, fanN: number, opts?: { Wf?: number; Wn?: number; intercept?: number; B?: number }) {
  const Wf = opts?.Wf ?? ACTR.Wf
  const Wn = opts?.Wn ?? ACTR.Wn
  const I = opts?.intercept ?? ACTR.intercept.person
  const B = opts?.B ?? 0
  const A = B + Wf * (ACTR.S - Math.log(fanF)) + Wn * (ACTR.S - Math.log(fanN))
  return { A, T: I + ACTR.F * Math.exp(-A) }
}

/**
 * Observed mean target latencies (ms) from Sohn et al. (2004), Table 1, person-focus
 * condition. Rows are the non-focused (location) fan, columns the focused (person) fan.
 */
export const SOHN_PERSON_TARGET: number[][] = [
  [1110, 1184, 1298],
  [1226, 1280, 1424],
  [1186, 1364, 1508],
]

/** The same, location-focus condition: rows non-focused (person) fan, columns focused fan. */
export const SOHN_LOCATION_TARGET: number[][] = [
  [1057, 1174, 1208],
  [1064, 1294, 1414],
  [1181, 1458, 1448],
]

/** Fan slopes in ms per added association, Sohn et al. (2004), Results. */
export const SOHN_SLOPES = {
  person: { focused: 98, nonfocused: 63, t: 2.59, df: 18 },
  location: { focused: 118, nonfocused: 73, t: 2.8, df: 16 },
} as const

// ── Retrieval-induced forgetting: the meta-analysis ────────────────────────

export type Moderator = {
  label: string
  k: number
  g: number
  lo: number
  hi: number
  note: string
}

/**
 * Murayama, Miyatsu, Buchli & Storm (2014), "Forgetting as a Consequence of Retrieval: A
 * Meta-Analytic Review of Retrieval-Induced Forgetting", Psychological Bulletin 140(5),
 * 1383-1409. Hedges's g with 95% confidence intervals, as reported in the text and tables.
 */
export const RIF_MODERATORS: Moderator[] = [
  { label: 'All samples', k: 512, g: 0.35, lo: 0.32, hi: 0.38, note: 'Q(511) = 1381.2, p < .01, I² = 63.0%. Fail-safe N = 56,111.' },
  { label: 'Retrieval practice only', k: 472, g: 0.35, lo: 0.32, hi: 0.38, note: 'Excluding studies where retrieval practice was replaced by restudy, generation or imagery.' },
  { label: 'Output interference NOT controlled', k: 256, g: 0.5, lo: 0.45, hi: 0.55, note: 'Rp+ items are recalled first at test and get in the way of Rp− items.' },
  { label: 'Output interference controlled', k: 280, g: 0.22, lo: 0.19, hi: 0.26, note: 'Q(1) = 77.0, p < .01 against the row above. Still highly robust: fail-safe N = 6,008.' },
  { label: 'Cue-independent paradigms', k: 67, g: 0.16, lo: 0.09, hi: 0.24, note: 'Cross-category and extra-list cuing. Significantly smaller than other paradigms, Q(1) = 18.1, p < .01.' },
  { label: 'Restudy instead of retrieval', k: 17, g: 0.07, lo: -0.03, hi: 0.17, note: 'Not significant. Q(16) = 8.9, ns, I² = 0.0%. This is the retrieval-specificity result.' },
  { label: 'Category retrieval', k: 7, g: 0.37, lo: 0.04, hi: 0.71, note: 'Retrieving the category from an exemplar. Highly heterogeneous, Q(6) = 23.0, p < .01, I² = 73.9%.' },
  { label: 'Impossible retrieval practice', k: 11, g: 0.28, lo: 0.15, hi: 0.4, note: 'Cues with no associated exemplars. Output interference controlled by design.' },
  { label: 'Feedback during practice', k: 43, g: 0.29, lo: 0.19, hi: 0.31, note: 'No evidence that feedback strengthens the effect, Q(1) = 1.36, ns.' },
  { label: 'Text, low integration', k: 7, g: 0.25, lo: 0.09, hi: 0.42, note: 'Output interference controlled. Q(6) = 5.95, ns, I² = 0%.' },
  { label: 'Text, high integration', k: 7, g: 0.01, lo: -0.15, hi: 0.17, note: 'Not significant. Difference from low integration: Q(1) = 4.71, p < .05.' },
  { label: 'Delay ≥ 24 h (all materials)', k: 38, g: 0.09, lo: -0.07, hi: 0.25, note: 'Not significant — but 45% of these samples used text materials.' },
  { label: 'Delay ≥ 24 h (text excluded)', k: 21, g: 0.4, lo: 0.2, hi: 0.61, note: 'As large as the no-delay effect, Q(1) = 0.01, ns. Delay does not kill the effect; text does.' },
]

/** Raw percentage-point differences between Nrp and Rp− recall (Murayama et al., 2014). */
export const RIF_RAW = {
  all: { k: 221, pct: 8.5, lo: 7.4, hi: 9.6 },
  uncontrolled: { k: 142, pct: 10.9, lo: 9.4, hi: 12.4 },
  controlled: { k: 90, pct: 4.5, lo: 3.3, hi: 5.6 },
} as const

/** Meta-regressions of RIF on the facilitation of Rp+ items (Murayama et al., 2014). */
export const RIF_STRENGTH = [
  { label: 'All samples', k: 173, B: 0.19, lo: 0.11, hi: 0.26 },
  { label: 'Output interference controlled', k: 52, B: 0.02, lo: -0.12, hi: 0.16 },
  { label: 'Output interference not controlled', k: 125, B: 0.16, lo: 0.06, hi: 0.25 },
] as const
