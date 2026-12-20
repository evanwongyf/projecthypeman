// Figures for the eleven classroom-practice guides. Every number here was read off the source
// named beside it. Where only an abstract could be obtained, that is said so in the comment and
// repeated on the page itself.

// ── Butler on grades and comments ────────────────────────────────────────────
// Butler, R. (1988). Enhancing and undermining intrinsic motivation: the effects of task-involving
// and ego-involving evaluation on interest and performance. British Journal of Educational
// Psychology, 58, 1-14. Read in full.
// Butler, R. (1987). Task-involving and ego-involving properties of evaluation. Journal of
// Educational Psychology, 79(4), 474-482. Read in full.
// Guskey, T. R. (2019). Grades versus comments: research on student feedback. Phi Delta Kappan,
// 101(3), 42-47. Read in full.

export const BUTLER88 = {
  n: 132,
  analysed: 132, // 44 per condition: 22 high and 22 low achievers
  perCondition: 44,
  classes: 12,
  schools: 4,
  grades: '5th and 6th grade, Israeli, mean age 11.1',
  sessions: 3,
  conditions: ['Comments', 'Grades', 'Grades + Comments'] as const,
  // Task A = convergent (word construction), Task B = divergent (Torrance uses/circles)
  taskA: {
    name: 'Task A — convergent (building words from letters)',
    rows: [
      { session: 'Session 1 (pre-test)', comHigh: 18.77, comLow: 10.14, graHigh: 19.64, graLow: 9.86, bothHigh: 19.6, bothLow: 9.64 },
      { session: 'Session 2 (feedback expected)', comHigh: 25.36, comLow: 17.86, graHigh: 24.95, graLow: 12.5, bothHigh: 16.77, bothLow: 6.55 },
      { session: 'Session 3 (no feedback expected)', comHigh: 24.27, comLow: 13.5, graHigh: 16.45, graLow: 8.59, bothHigh: 11.82, bothLow: 5.82 },
    ],
  },
  taskB: {
    name: 'Task B — divergent (uses / circles)',
    rows: [
      { session: 'Session 1 (pre-test)', comHigh: 19.36, comLow: 10.27, graHigh: 19.68, graLow: 10.32, bothHigh: 18.68, bothLow: 10.12 },
      { session: 'Session 2 (feedback expected)', comHigh: 25.59, comLow: 17.64, graHigh: 16.09, graLow: 12.59, bothHigh: 14.36, bothLow: 11.95 },
      { session: 'Session 3 (no feedback expected)', comHigh: 24.95, comLow: 14.27, graHigh: 14.91, graLow: 8.5, bothHigh: 14.95, bothLow: 9.18 },
    ],
  },
  interest: [
    { session: 'Session 1', comHigh: 6.0, comLow: 6.05, graHigh: 6.35, graLow: 6.27, bothHigh: 6.42, bothLow: 6.27 },
    { session: 'Session 2', comHigh: 6.33, comLow: 6.23, graHigh: 5.62, graLow: 3.52, bothHigh: 5.71, bothLow: 4.03 },
    { session: 'Session 3', comHigh: 6.61, comLow: 6.45, graHigh: 4.47, graLow: 4.39, bothHigh: 4.95, bothLow: 4.85 },
  ],
  stats: [
    'Session 2, Task A: low achievers, comments vs the other two, F(1,125) = 14.54, P < 0.001; grades vs grades+comments, F(1,125) = 5.84, P < 0.05. High achievers, grades vs grades+comments, F(1,125) = 10.85, P < 0.001.',
    'Session 2, Task B: main effect of feedback condition F(2,125) = 17.67, P < 0.001; comments highest F(1,125) = 33.96, P < 0.001; grades vs grades+comments not significant.',
    'Session 3, Task A: condition F(2,125) = 29.60, P < 0.001; comments vs the rest F(1,125) = 98.68, P < 0.001; grades vs grades+comments F(1,125) = 11.8, P < 0.001.',
    'Session 3, Task B: condition F(2,125) = 44.36, P < 0.001; comments vs the rest F(1,125) = 160.1, P < 0.001; grades vs grades+comments not significant.',
    'Session 3 interest: condition F(2,125) = 49.54, P < 0.001; comments highest F(1,125) = 147.6, P < 0.001; grades vs grades+comments not significant.',
    'Extra tasks requested at Session 3: condition F(2,125) = 66.66, P < 0.001; comments vs the rest F(1,125) = 245.4, P < 0.001.',
  ],
  // Table 4: percentage of pupils who improved on the component their comment named.
  targeting: [
    { task: 'Task A', told: 'write more short words', measure: 'wrote more short words', comments: 87, both: 31 },
    { task: 'Task A', told: 'write more short words', measure: 'wrote more long words', comments: 21, both: 25 },
    { task: 'Task A', told: 'write more long words', measure: 'wrote more short words', comments: 42, both: 24 },
    { task: 'Task A', told: 'write more long words', measure: 'wrote more long words', comments: 95, both: 35 },
    { task: 'Task B', told: 'more ideas', measure: 'fluency rose', comments: 100, both: 22 },
    { task: 'Task B', told: 'more different ideas', measure: 'flexibility rose', comments: 92, both: 31 },
    { task: 'Task B', told: 'more unusual ideas', measure: 'originality rose', comments: 77, both: 20 },
  ],
  recall: {
    note: 'Recall of the Session 2 evaluation for Task B.',
    rows: [
      ['Received comment only', 'recalled the comment', '84% (a further 11% recalled one component)'],
      ['Received grade only', 'recalled the grade', '89%'],
      ['Received both', 'recalled the grade', '53% grade alone, 23% grade and comment'],
      ['Received both', 'recalled any part of the comment', '45%'],
    ],
  },
} as const

export const BUTLER87 = {
  n: 200,
  perCondition: 50,
  classes: 16,
  conditions: ['Comments', 'Grades', 'Praise', 'No feedback'] as const,
  // Final performance scores on the Torrance uses task.
  performance: [
    { label: 'Session 1 (pre-test), high achievers', comments: 19.54, grades: 19.28, praise: 19.68, none: 19.48 },
    { label: 'Session 1 (pre-test), low achievers', comments: 10.16, grades: 10.28, praise: 9.92, none: 10.0 },
    { label: 'Session 3 (post-test), high achievers', comments: 25.04, grades: 14.92, praise: 13.6, none: 11.76 },
    { label: 'Session 3 (post-test), low achievers', comments: 14.92, grades: 7.32, praise: 9.96, none: 8.36 },
  ],
  aggregates: [
    ['Perceived interest at Session 3', '6.56', '4.44', '5.78', '4.24'],
    ['Extra tasks requested', '5.42', '3.38', '4.14', '3.56'],
    ['Perceived success', '5.66', '4.57', '6.10', '5.08'],
  ],
  stats: [
    'Session 3 performance: feedback condition F(3,192) = 72.49, p < .001; Condition × Achievement F(3,192) = 7.55, p < .001.',
    'Extra tasks requested: F(3,191) = 66.66, p < .001; comments vs the rest F(1,191) = 109.8, p < .001.',
    'Perceived success: F(3,192) = 27.64, p < .001 — praise and comments both above grades.',
    'Interrater correlations for scoring: r = .91 (Session 1), r = .93 (Session 3).',
  ],
  headline:
    'Praise behaved like grades, not like comments. Cognitive evaluation theory predicted the opposite.',
} as const

export const GUSKEY = {
  page1958: {
    n: '74 secondary teachers',
    design: 'Papers randomly split three ways: score and grade only; score, grade and a standard comment; score, grade and an individualised comment.',
    result: 'Standard comments beat grade alone; individualised comments beat standard comments.',
    reading: 'Page found grades *plus* comments better than grades alone — the opposite ordering to the one Butler is usually quoted for, because the comparison is different.',
    note: 'Every standard comment communicated high expectations and the teacher\u2019s alliance with the pupil: "Let\u2019s raise this grade!", not "You must raise this grade."',
  },
  kingstonNash: {
    studies: 'more than 300 studies of formative assessment in grades K-12',
    d: 0.25,
    range: 'from d = −1.0 to d = +1.5',
    challenged: 'the earlier claim of d = 0.70–0.90 for formative assessment',
    moderators: 'subject (stronger in language arts), grade level (slightly stronger in lower elementary), and mode of implementation',
  },
  critique: [
    'Butler\u2019s grades were **norm-referenced** — a rank among classmates, scaled 40 to 99. Criterion-referenced grades tied to learning goals were never tested, and might behave differently.',
    'Butler\u2019s comments were task-involving by construction. An ego-involving comment ("this is one of the poorest papers in the class") was never tested either.',
    'Guskey: "it would be incorrect to treat this study as a simple validation of comments over grades."',
    'The study says nothing about the middle 50% of the class: only the top and bottom quartiles were analysed.',
    'It says nothing about younger children, secondary pupils or adults.',
  ],
} as const

// ── Feedback timing ──────────────────────────────────────────────────────────
// Smith, T. A., & Kimball, D. R. (2010). Learning from feedback: spacing and the delay-retention
// effect. JEP: LMC, 36(1), 80-95. Author manuscript read in full. Kulik & Kulik (1988) and
// Butler, Karpicke & Roediger (2007) are reported as Smith & Kimball characterise them; those two
// papers were not obtained in full.

export const TIMING = {
  kulik: {
    cite: 'Kulik, J. A., & Kulik, C. C. (1988). Timing of feedback and verbal learning. Review of Educational Research, 58(1), 79-97.',
    lab: 'An advantage for delayed feedback in all but one of the 8 feedback-timing studies using multiple-choice tests with retention intervals of 5–7 days.',
    applied: 'Examining the studies that were more applied in nature, they concluded that immediate feedback was preferable.',
  },
  smithTally: {
    cite: 'Smith (2007), reported in Smith & Kimball (2010): a review of 39 studies of feedback timing and long-term retention.',
    delayed: 16,
    immediate: 12,
    none: 11,
  },
  experiment: {
    cite: 'Smith & Kimball (2010), Experiment 1: cued recall of trivia facts, within-subjects, 103 participants.',
    main: 'Delayed feedback beat immediate feedback on the retention test, F(1,102) = 16.05, MSE = 0.020, p < .01, partial η² = .136.',
    postFeedback: 'Post-feedback processing also helped: restudy beat nothing, F(1,102) = 10.00, p < .01; a retest beat restudy, F(1,102) = 4.96, p = .03.',
    interaction: 'Timing × post-feedback processing, F(2,204) = 7.80, p < .01. With no post-feedback processing, delay helped, t(102) = 5.05, p < .01. Add a delayed restudy, t(102) = 0.25, ns, or a retest, t(102) = 0.79, ns, after *immediate* feedback and the advantage of delay vanished.',
    lag: 'Timing × initial study-test lag, F(1,102) = 11.10, p < .01: the delay-retention effect appeared at the short lag and disappeared at the long one.',
    conclusion:
      'Delaying feedback mainly increased the probability that an initially *correct* response survived to the final test, with minimal effect on error correction. The mechanism is spacing, not error correction.',
  },
} as const

// ── Opportunities to respond and response cards ──────────────────────────────
// Randolph, J. J. (2007). Meta-analysis of the research on response cards. Journal of Positive
// Behavior Interventions, 9(2), 113-128. Abstract obtained; the full text was not. Secondary
// sources disagree about its effect sizes, which is recorded below rather than resolved.

export const OTR = {
  randolph: {
    studies: 18,
    outcomes: ['test achievement', 'quiz achievement', 'participation', 'intervals of off-task behaviour'],
    conflict: [
      'One secondary summary reports d = 1.08 for achievement.',
      'Another, citing the same paper, reports 0.72 for participation, 0.54 for achievement and 0.67 for disruptive behaviour — and gives the study count as 24, not 18.',
      'The Visible Learning database lists 0.38 across 18 studies, which is a third set of figures again.',
    ],
  },
  marsh: {
    cite: 'Marsh, Cumming, Randolph & Michaels (2021) updated the meta-analysis to cover 2005–2019.',
    studies: 29,
    d: 0.73,
    note: 'The 0.73 figure comes from the Visible Learning database\u2019s entry for the update, not from the paper itself.',
  },
  rates: {
    newMaterial: '4 to 6 responses per minute, at about 80% accuracy',
    review: '8 to 12 responses per minute, at about 90% accuracy',
    attributed: 'Council for Exceptional Children (1987)',
    provenance:
      'These figures are universally attributed to a 1987 CEC publication. That publication is a professional-development manual, not a study, and the earliest readily verifiable relay is Gunter, Reffel, Barnett, Lee & Patrick (2004). Treat them as a practice convention with a long citation chain, not as an experimental finding.',
    variants: 'Some sources give the review figure as 9–12 rather than 8–12, and cite Sutherland & Wehby (2001) instead.',
  },
} as const

// ── The Good Behavior Game ───────────────────────────────────────────────────
// Barrish, H. H., Saunders, M., & Wolf, M. M. (1969). Good Behavior Game. Journal of Applied
// Behavior Analysis, 2, 119-124. Citation only; the full text was not obtained.
// Kellam, S. G., et al. (2008). Effects of a universal classroom behavior management program in
// first and second grades on young adult behavioral, psychiatric, and social outcomes. Drug and
// Alcohol Dependence, 95(Suppl 1), S5-S28. Read in full (PMC2512256).

export const GBG = {
  origin: {
    cite: 'Barrish, Saunders & Wolf (1969), Journal of Applied Behavior Analysis 2, 119-124',
    title: 'Good Behavior Game: effects of individual contingencies for group consequences on disruptive behavior in a classroom',
    setting: 'A fourth-grade classroom',
  },
  design: {
    where: 'Baltimore, first and second grade, classrooms and teachers randomly assigned',
    teams: 'Teachers assigned children to three heterogeneous teams with equal numbers of boys and girls, of aggressive/disruptive children and of shy, isolated children, based on baseline classroom behaviour ratings',
    followUp: 'Young adult outcomes at ages 19–21, from self-report and from juvenile court and adult incarceration records',
  },
  // Each row: outcome, GBG, internal control, all controls, and the p value Kellam reports.
  outcomes: [
    { outcome: 'Drug abuse/dependence disorder, males', gbg: 19, internal: 38, all: 30, p: 'p = 0.01 vs internal' },
    { outcome: 'Drug abuse/dependence, highly aggressive males', gbg: 29, internal: 83, all: 68, p: 'p = 0.02 vs internal' },
    { outcome: 'Alcohol abuse/dependence, whole sample', gbg: 13, internal: 20, all: 29, p: 'p = 0.08 vs internal' },
    { outcome: 'Regular smoking (>10/day), whole sample', gbg: 6, internal: 10, all: 14, p: 'p = 0.15 vs internal' },
    { outcome: 'Regular smoking, males', gbg: 6, internal: 19, all: 20, p: 'p = 0.03 vs internal' },
    { outcome: 'Regular smoking, highly aggressive males', gbg: 0, internal: 40, all: 25, p: 'p = 0.008 vs internal' },
    { outcome: 'Antisocial personality disorder, whole sample', gbg: 17, internal: 25, all: 25, p: 'p = 0.07 vs internal' },
    { outcome: 'ASPD, highly aggressive males', gbg: 38, internal: 80, all: 70, p: 'p = 0.10 vs internal' },
    { outcome: 'High school graduation, whole sample', gbg: 72, internal: 64, all: 65, p: 'p = 0.16, ns' },
    { outcome: 'High school graduation, males', gbg: 68, internal: 54, all: 57, p: 'p = 0.09' },
  ],
  caveats: [
    'The benefits were concentrated in **males**, and within males in those rated highly aggressive and disruptive in first grade (roughly the top 12% of boys).',
    'Several headline differences for the whole sample did not reach significance: alcohol (p = 0.08), overall smoking (p = 0.15), ASPD (p = 0.07), high school graduation (p = 0.16).',
    'The second cohort showed a weaker effect than the first: drug abuse/dependence in GBG males 19% vs 32% in internal controls, p = 0.10.',
    'Baseline data were missing slightly more often in control classrooms (p = 0.03 by Mantel-Haenszel, controlling for school).',
    'The cells for the strongest findings are small. "0% of highly aggressive GBG males smoked regularly" rests on a handful of boys.',
  ],
} as const

// ── Behavioural momentum / high-probability request sequences ────────────────
// Mace, F. C., Hock, M. L., Lalli, J. S., West, B. J., Belfiore, P., et al. (1988). Behavioral
// momentum in the treatment of noncompliance. Journal of Applied Behavior Analysis, 21(2),
// 123-141. Abstract read in full (PMC1286105); the body was not obtained.

export const MOMENTUM = {
  cite: 'Mace, Hock, Lalli, West, Belfiore, Pinter & Brown (1988), JABA 21(2), 123-141',
  experiments: 5,
  abstract:
    'Behavioral momentum refers to the tendency for behavior to persist following a change in environmental conditions. The greater the rate of reinforcement, the greater the behavioral momentum. The intervention for noncompliance consisted of issuing a sequence of commands with which the subject was very likely to comply (i.e., high-probability commands) immediately prior to issuing a low-probability command. In each of five experiments, the high-probability command sequence resulted in a "momentum" of compliant responding that persisted when a low-probability request was issued. Results showed the antecedent high-probability command sequence increased compliance and decreased compliance latency and task duration. "Momentum-like" effects were shown to be distinct from experimenter attention and to depend on the contiguity between the high-probability command sequence and the low-probability command.',
  findings: [
    { name: 'Compliance rose', body: 'The high-p sequence increased compliance with the low-probability request across all five experiments.' },
    { name: 'Latency fell', body: 'Pupils began the hard request sooner, as well as more often.' },
    { name: 'Task duration fell', body: 'They also finished it faster — the effect is not only on starting.' },
    { name: 'Not just attention', body: 'The effect was shown to be distinct from the experimenter\u2019s attention, which is the obvious confound.' },
    { name: 'Contiguity matters', body: 'The effect depends on the closeness in time between the high-p sequence and the low-p request. Leave a gap and the momentum dissipates.' },
  ],
  caveats: [
    'Mace et al. is a single-case design across five small experiments, not a group trial. The evidence base for high-p sequences is largely of this kind.',
    'Neef et al. found the sequence ineffective for "don\u2019t" requests with one adolescent — the procedure is for *do* requests.',
    'Later work found that when the sequence was implemented **without extinction**, self-injury increased and compliance fell. It is not a standalone treatment for behaviour that is maintained by escape.',
    'The physical analogy to momentum (mass × velocity) is an analogy. Nevin\u2019s quantitative behavioural-momentum theory is a separate and contested body of work.',
  ],
} as const

// ── Precorrection ────────────────────────────────────────────────────────────
// Colvin, G., Sugai, G., & Patching, B. (1993). Precorrection: an instructional approach for
// managing predictable problem behaviors. Intervention in School and Clinic, 28(3), 143-150.
// Read in full.

export const PRECORRECTION = {
  cite: 'Colvin, Sugai & Patching (1993), Intervention in School and Clinic 28(3), 143-150',
  premise: [
    'Problem behaviours are learned.',
    'Appropriate behaviour needs to be taught.',
    'Emphasis should be placed on using instructional procedures to teach social skills.',
  ],
  contrast:
    'Correction procedures address problem behaviour *after* it occurs. Precorrection procedures are antecedent manipulations designed to prevent the predictable inappropriate behaviour and facilitate a more appropriate replacement behaviour.',
  steps: [
    { title: '1. Identify the context and the predictable problem behaviour', body: 'Name the situation that reliably sets the behaviour off. Not the pupil — the context: the corridor after PE, the first two minutes of the practical, the moment the worksheet lands.' },
    { title: '2. Specify the expected behaviour', body: 'Say exactly what you want instead, in observable terms. "Be sensible" is not a specification; "walk in, bag under the desk, pen out" is.' },
    { title: '3. Systematically modify the context', body: 'Change something about the situation before it runs: the seating, the order, the entry route, who is holding the equipment.' },
    { title: '4. Conduct behaviour rehearsals', body: 'Practise the expected behaviour before the context arrives. This is the step that makes it instruction rather than a reminder.' },
    { title: '5. Provide strong reinforcement for the expected behaviour', body: 'Strong, and frequent at first, because it has to compete with the reinforcement history of the behaviour you are replacing.' },
    { title: '6. Prompt the expected behaviour', body: 'Rehearsal happened outside the context; the conditioned behaviour lives inside it. A signal at the threshold carries the rehearsal across.' },
    { title: '7. Monitor the plan', body: 'At minimum a checklist of what the teacher does at each of the seven steps, plus a measure of the behaviour itself.' },
  ],
  caveats: [
    'Colvin, Sugai & Patching (1993) is a conceptual and demonstration article with worked classroom vignettes. It is not an experiment and reports no effect size.',
    'The paper\u2019s own example makes the point negatively: the teacher\u2019s continued use of correction procedures "did not lead to the occurrence of appropriate behavior. The opposite occurred. Dominic\u2019s behaviors escalated, and an office referral resulted."',
    'Lane and colleagues (2015) revised the model into an eight-step procedure to reflect current standards; Ennis, Royer, Lane & Griffith (2017) report on implementation.',
  ],
} as const

// ── Positive greetings at the door ───────────────────────────────────────────
// Cook, C. R., et al. (2018). Positive greetings at the door: evaluation of a low-cost,
// high-yield proactive classroom management strategy. Journal of Positive Behavior
// Interventions, 20(3), 149-159. Abstract and reported figures obtained; the full text was not.

export const GREETINGS = {
  cite: 'Cook et al. (2018), Journal of Positive Behavior Interventions 20(3), 149-159',
  design:
    'Ten classrooms across two middle schools in the Pacific Northwest, sixth to eighth grade language arts and mathematics. Teachers were nominated by their principals, then randomly assigned to positive greetings at the door or to an attention control. Observers recorded academic engaged time and disruptive behaviour before and after.',
  aet: { before: 59, after: 80 },
  disruption: { before: 13.68, after: 4.13 },
  perHour: 12,
  caveats: [
    'The What Works Clearinghouse review records that the study **does not meet group design standards**, because equivalence of the comparison clusters was not established.',
    'Ten classrooms, two schools, one age range, one region. The effect has not been replicated at scale.',
    'Teachers were nominated by principals, so they are not a random sample of teachers.',
    'Academic engaged time is an observational proxy. No achievement outcome was measured.',
  ],
  components: [
    'Meet each pupil at the door.',
    'Use their name.',
    'Make eye contact and offer a friendly non-verbal greeting.',
    'Say something brief and precorrective about the lesson ahead, or follow up something personal from last time.',
    'For a pupil who had a hard time last lesson, repair it here, in three seconds, before the lesson starts.',
  ],
} as const

// ── Successive relearning ────────────────────────────────────────────────────
// Dunlosky, J., Greve, M., Badali, S., Wissman, K. T., & Rawson, K. A. Successive relearning.
// In-the-Classroom chapter (University of New Hampshire copy), read in full. It reviews:
// Rawson, Dunlosky & Sciartelli (2013) Educational Psychology Review 25(4); Janes, Dunlosky,
// Rawson & Jasnow (2020); Higham et al. (2022); Rawson, Dunlosky & Janes (2020).

export const RELEARN = {
  definition:
    'Retrieval practice to a criterion — correct recall, then drop the item for that session — repeated across several sessions on separate days. Not retrieval practice in general, and not spacing in general: the combination, with a criterion.',
  protocol: [
    { title: 'Set the criterion', body: 'One correct recall ends the item for that session. In Rawson et al. (2013) the criterion was applied within each session, across three or more sessions.' },
    { title: 'Start when the content is introduced', body: 'Pupils began using the cards when the instructor introduced the concepts in class, not at revision time.' },
    { title: 'Recall the meaning, not the wording', body: 'Pupils were told they did not need a verbatim copy, and were encouraged to recall the meaning in their own words.' },
    { title: 'Space the sessions by at least a day', body: 'Three or more sessions, each separated by at least one day.' },
    { title: 'Score honestly, and keep the item if wrong', body: 'An incorrect answer meant the item stayed in the session and came round again.' },
  ],
  results: [
    { study: 'Rawson, Dunlosky & Sciartelli (2013), Introductory Psychology', finding: 'Successive relearning raised exam performance by over 10 percentage points against a business-as-usual baseline.' },
    { study: 'Rawson et al. (2013), comparison conditions', finding: 'Spaced restudy on the same schedule helped, but less. Self-regulated practice on the same schedule also helped, but less. Retrieval is the active ingredient.' },
    { study: 'Rawson et al. (2013), delayed test', finding: 'Twenty-four days after the exam, pupils recalled over 60% of the successively relearned concepts and under 20% of those studied their own way.' },
    { study: 'Rawson et al. (2013), transfer', finding: 'No exam question asked for a definition. Pupils had to apply the concept, so the gain was on near transfer, not on the practised format.' },
    { study: 'Janes, Dunlosky, Rawson & Jasnow (2020), Biopsychology', finding: 'About a 10 percentage point boost in exam performance, replicating the pattern in a different course.' },
    { study: 'Higham et al. (2022), time-on-task matched', finding: 'Significantly more practised terms recalled 42 days later than after matched restudy, and still significant (though smaller) at 68 days. The benefit was minimal on transfer and new questions.' },
    { study: 'Rawson, Dunlosky & Janes (2020), probability problems', finding: 'A significant advantage on a novel-problem criterion test one week later, but **d = 0.28**, and average performance was around 50% or less.' },
  ],
  attitudes:
    'In Higham et al. (2022), pupils early in the course judged restudy more effective than successive relearning and reported more anxiety when using it. After using both, they judged successive relearning more effective and reported *less* anxiety with it.',
  caveats: [
    'The problem-solving result is the honest limit: d = 0.28 and about 50% accuracy. Successive relearning is best evidenced for conceptual and definitional content, not for procedural problem solving.',
    'Higham et al. found the benefit minimal on transfer and new questions once time on task was matched.',
    'When pupils decide for themselves when to drop a card, the retrieval benefit on exam performance can disappear. The criterion has to be imposed, not chosen.',
    'Most of the evidence is from undergraduates. Rawson, Wissman & Dunlosky (2021) extended it to eighth graders on statistics concepts.',
  ],
} as const

// ── Implementation intentions ────────────────────────────────────────────────
// Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: a
// meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38, 69-119.
// Figures taken from a later Gollwitzer chapter (Konstanz repository copy) that reports them
// directly; the 2006 article itself was not obtained in full.

export const INTENTIONS = {
  form: 'If situation X arises, then I will perform response Y.',
  meta: {
    studies: 94,
    participants: 'over 8,000',
    d: 0.65,
    descriptor: 'medium-to-large',
  },
  subMetas: [
    { what: 'Seizing a briefly available opportunity', tests: 20, participants: 'over 2,000', d: 0.61 },
    { what: 'Remembering to act', tests: 11, participants: '—', d: 0.54 },
  ],
  fieldResults: [
    { study: 'Orbell, Hodgkins & Sheeran (1997), breast self-examination', withPlan: 64, without: 14, note: '70% of the control participants who failed to act blamed forgetting.' },
    { study: 'Dholakia & Bagozzi (2003), short-fuse behaviours', withPlan: 70, without: 33, note: 'The opportunity was available only briefly.' },
  ],
  mechanisms: [
    { name: 'The if-process: cue accessibility', body: 'The specified situation becomes more mentally accessible. In a dichotic-listening study, cue-related words in the *unattended* channel disrupted the primary task more for plan-formers than for goal-formers — the cue grabs attention even when you are trying to ignore it.' },
    { name: 'The then-process: automatic initiation', body: 'The response becomes linked to the cue so that encountering the cue triggers it without a fresh decision. Both processes independently mediate the effect on goal attainment.' },
    { name: 'Better recall of the opportunity', body: 'Cues specified in implementation intentions were recalled better than unspecified ones, immediately and two days later.' },
  ],
  costs: [
    'Parks-Stamm, Gollwitzer & Oettingen (2007): naming one situation **reduced** identification of *other* goal-relevant situations, relative to goal-only participants. A narrow plan narrows what you notice.',
    'Implementation intentions only help with difficult tasks. Where the step is already easy, there is nothing for the plan to do.',
    'The effect presupposes a goal. A plan attached to a goal the pupil does not hold does nothing.',
    'The meta-analytic literature is dominated by health behaviours. Academic applications are a smaller and younger slice of it.',
  ],
} as const

// ── Utility value ────────────────────────────────────────────────────────────
// Hulleman, C. S., & Harackiewicz, J. M. (2009). Promoting interest and performance in high
// school science classes. Science, 326(5958), 1410-1412. Abstract read directly (PubMed
// 19965759); the full text was not obtained.
// Harackiewicz, J. M., Canning, E. A., Tibbetts, Y., Priniski, S. J., & Hyde, J. S. (2016).
// Closing achievement gaps with a utility-value intervention. Journal of Personality and Social
// Psychology, 111(5), 745-765. Read in full.

export const UTILITY = {
  intervention:
    'Pupils write, in their own words, about how something in the course connects to their own life. Not a lecture on why the subject matters — the pupil has to generate the connection.',
  hulleman2009: {
    where: 'High school science, randomised field experiment',
    abstract:
      'A relevance intervention, which encouraged students to make connections between their lives and what they were learning in their science courses, increased interest in science and course grades for students with low success expectations.',
    key: 'The effect was moderated by expectancy: it worked for pupils who did not expect to succeed.',
  },
  harackiewicz2016: {
    where: 'Introductory biology, four semesters, double-blind randomised experiment',
    n: 1040,
    controlGap: 0.84,
    controlGapD: 0.98,
    treatmentEffect: 0.51,
    treatmentD: 0.55,
    gapClosed: 61,
    urmEffect: 0.2,
    urmD: 0.23,
    mediator:
      'Word count was the only significant mediator: FG-URM pupils wrote more in the treatment condition (M = 506 words, 95% CI [476.99, 534.49]) than controls, and the intervention effect ran through that engagement.',
    vaNote:
      'The same study also tested a values-affirmation intervention and found no significant effects — a nonreplication the authors report in the same paper.',
  },
  caveats: [
    'The effect is an **interaction**, not a main effect. It is concentrated in pupils with low expectations of success or low prior performance; for confident, well-prepared pupils there is little or nothing.',
    'A main effect of the intervention did appear in the 2016 study (β = 0.08, p = .024), but it is small beside the FG-URM effect.',
    'The writing has to be generated by the pupil. Studies in which relevance is *told* to pupils have not produced the same pattern, and for low-confidence pupils being told can backfire.',
    'Most of the strong evidence is from US high school science and introductory university biology.',
  ],
} as const

// ── Interpolated testing ─────────────────────────────────────────────────────
// Szpunar, K. K., Khan, N. Y., & Schacter, D. L. (2013). Interpolated memory tests reduce mind
// wandering and improve learning of online lectures. PNAS, 110(16), 6313-6317. Read in full
// (PMC3631699).

export const INTERPOLATED = {
  design:
    'A 21-minute video lecture on introductory statistics, cut into four segments of about 5.5 minutes. After each segment, one minute of arithmetic, then either a two-minute quiz on that segment or two more minutes of arithmetic. Harvard undergraduates, told the testing schedule was random and that there would be a final cumulative test either way.',
  exp1: { n: 32, groups: ['tested after every segment', 'tested only after segment four'] },
  exp2: { n: 48, groups: ['tested', 'restudy (questions shown with answers)', 'nontested'] },
  results: [
    { measure: 'Mind wandering (probes during the lecture, Exp 2)', tested: '19%', restudy: '39%', nontested: '41%', stat: 'F(2,45) = 3.43, P = 0.041, η² = 0.16; tested vs nontested d = 1.01' },
    { measure: 'Note-taking (slides annotated, Exp 2)', tested: '24%', restudy: '9%', nontested: '7%', stat: 'F(2,45) = 9.45, P < 0.001, η² = 0.30; tested vs nontested d = 1.39' },
    { measure: 'Learning of segment four (Exp 2)', tested: '89%', restudy: '65%', nontested: '70%', stat: 'F(2,45) = 4.95, P = 0.011, η² = 0.18; tested vs nontested d = 1.01' },
    { measure: 'Final cumulative test, whole lecture (both exps)', tested: '90%', restudy: '76%', nontested: '68%', stat: 'smallest t = 3.31, P = 0.002, d = 1.38' },
    { measure: 'Note-taking (Exp 1)', tested: '17%', restudy: '—', nontested: '6%', stat: 't(30) = 2.63, P = 0.013, d = 0.93' },
    { measure: 'Learning of segment four (Exp 1)', tested: '84%', restudy: '—', nontested: '59%', stat: 't(30) = 2.87, P = 0.008, d = 1.03' },
  ],
  phenomenology: [
    'Anxiety about the final test was **lower** in the tested group (Mdn 2) than in restudy (4) or nontested (3.5), χ²(2, n = 48) = 13.16, P = 0.001.',
    'Negative affect toward the final test was lower too: M = 12/50 tested, 22 restudy, 17 nontested, F(2,45) = 8.68, P = 0.001.',
    'Pupils in the tested group rated the lecture as *less* mentally taxing (Mdn 2) than restudy (4) or nontested (3.5), χ²(2, n = 48) = 9.19, P = 0.01.',
  ],
  restudyPoint:
    'The restudy group saw the same questions with the answers supplied and did not differ from the nontested group in any respect (ts < 1). Re-exposure to the material is not what did it; retrieval is.',
  caveats: [
    'n = 32 and n = 48, Harvard undergraduates, one 21-minute statistics lecture. Small, selective and narrow.',
    'Mind wandering in Experiment 1 was self-reported after the fact; only Experiment 2 probed it during the lecture.',
    'Testing reduced how *often* minds wandered but did not change how much a given episode of mind wandering cost comprehension (the slopes did not differ across groups).',
    'The segments were about 5.5 minutes long. Nothing here tells you the right interval for a 50-minute lesson.',
  ],
} as const
