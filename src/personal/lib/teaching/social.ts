// Figures for the expectation, group-work, variation and measurement guides. Every number was
// read off the source named in the comment above it. Where only an abstract could be obtained
// that is said here and repeated on the page itself.

// ── Teacher expectations: the Pygmalion study ────────────────────────────────
// Jussim, L., & Harber, K. D. (2005). Teacher expectations and self-fulfilling prophecies:
// knowns and unknowns, resolved and unresolved controversies. Personality and Social Psychology
// Review, 9(2), 131-155. Read in full. Rosenthal & Jacobson (1968) itself was NOT obtained;
// every figure attributed to it below is as reported by Jussim & Harber.

export const PYGMALION = {
  study:
    'Rosenthal and Jacobson (1968) gave children at Oak School a test described to teachers as identifying "late bloomers" who would show unusual intellectual gains in the coming year. About 20% of the children were named as bloomers. The names were chosen **at random**: the only difference between bloomers and controls was in the teachers\u2019 minds. IQ was measured a year later.',
  headline:
    'The bloomers gained about 12 IQ points and the controls about 8, a mean difference of **4 points**, corresponding to an overall effect size of **r = .15**.',
  byGrade:
    'The effect was not general. In year 1 it was statistically significant in only **two of six grades**; in year 2, in only **one of five**. In fifth and sixth grade the bloomers gained *less* than the controls. There was no difference at all in third grade.',
  outliers:
    'Five of the "bloomers" recorded IQ gains averaging over 90 points: 17 to 110, 18 to 122, 133 to 202, 111 to 208, and 113 to 211. Jussim and Harber report that if those five scores are simply excluded, "the difference between the bloomers and the controls evaporated."',
  // Raudenbush's meta-analyses and Snow's objection, Jussim & Harber (2005), pp.136-137.
  meta: [
    { source: 'Raudenbush (1984), 18 experiments, fixed effects', finding: 'Mean effect on IQ d = .11 (about r = .06), significant on some tests and not others.' },
    { source: 'Raudenbush (1984), timing analysis', finding: 'The relation between effect size and time of year was strongly curvilinear. Effect sizes matched the Pygmalion r = .15 when the manipulation ran **within the first week** of the year, then dropped off rapidly; inductions more than **two weeks** in produced no effect at all.' },
    { source: 'Raudenbush (1994), random effects re-analysis', finding: 'For the four studies with **no prior teacher-student contact**, d = .43, about r = .2. The remaining 14 studies showed no overall effect.' },
    { source: 'Snow (1995)', finding: 'Argued that the median effect size, d = **.035**, was the better estimate, noting that some studies produced reversals with the control group gaining more.' },
  ],
  verdict:
    'Jussim and Harber\u2019s own summary: self-fulfilling effects of teacher expectations on student IQ "range from nonexistent (if one accepts Snow\u2019s and Wineburg\u2019s interpretations) to small (if one accepts Raudenbush\u2019s)". The question remains "controversial and unresolved".',
  wineburg:
    'Wineburg (1987) documented how the political climate of the 1960s prepared the ground for the study\u2019s reception, and noted that the real claim at issue was never whether teachers form expectations but the "bold claim that intelligence was affected by teacher expectations".',
  caveats: [
    'Rosenthal & Jacobson (1968) was **not obtained** for this page. Every figure attributed to it here is as reported in Jussim & Harber (2005), which was read in full.',
    'The five extreme gain scores are the single most important fact about this study and are almost never mentioned when it is cited. An IQ gain from 113 to 211 is not a result; it is a measurement failure.',
    'The study is an **experiment on teachers**, not a demonstration that expectations generally matter. Its manipulation is a fake test result delivered by researchers, which is not how real expectations form.',
    'The timing finding is the most robust thing in the literature and the least quoted: a manipulated expectation only works before the teacher has met the pupil.',
    'None of this says expectations do not matter. It says the Pygmalion study is weak evidence for a claim that may well be true on other grounds.',
  ],
} as const

// ── Expectation effects in practice ──────────────────────────────────────────
// Jussim & Harber (2005), read in full. Madon et al. (1997) and the accumulation studies are
// reported as that review characterises them; the primary papers were NOT obtained.

export const EXPECTATIONS = {
  typicalSize:
    'In naturalistic studies — where teachers form their own expectations rather than being handed a fake test result — self-fulfilling prophecy effects are typically correlations of about **.1 to .2**.',
  // Madon, Jussim & Eccles (1997), as reported in Jussim & Harber (2005), pp.145-146.
  madon: {
    design:
      '98 teachers and 1,539 students in sixth-grade mathematics. Teacher perceptions early in the year were regressed on pupils\u2019 prior achievement and motivation; the residual measured how far a teacher over- or underestimated a pupil relative to others with the same record.',
    overall:
      'The slope relating expectations to later achievement was about **.3 among the most overestimated** pupils and about **.1 among the underestimated** ones. Positive expectancy effects were the more powerful.',
    rows: [
      { group: 'High achievers', under: 'almost no effect', over: 'about .2' },
      { group: 'Low achievers', under: 'about .1 to .2', over: 'about .4' },
    ],
    conclusion:
      'Positive expectancies were more powerful than negative ones, and this was especially true for low-achieving pupils. The group most often assumed to be damaged by low expectations turned out to be the group most responsive to high ones.',
  },
  negativity:
    'Only three studies have directly compared the power of positive and negative expectations, and they disagree. Jussim and Harber are blunt that the frequent claim that negative expectations are more powerful rests on very little: "such justification will require considerably more data than is currently available."',
  accumulation:
    'The four studies that have examined whether expectancy effects accumulate over time "all produced essentially the same pattern of **dissipation**". Concurrent accumulation across teachers cannot exceed the small coefficients found in naturalistic studies.',
  exception:
    'Jussim and Harber allow one structural exception: in "highly rigid, fixed systems of intergroup domination", the unequal distribution of resources may create perpetually accumulating prophecies. The mechanism there is resource allocation, not belief.',
  practice: [
    { move: 'Expect before you know', why: 'Raudenbush\u2019s timing result: induced expectations only move outcomes in the first week or two, before the teacher has direct evidence. After that, teachers correct against what they see — which is mostly a good thing.' },
    { move: 'Raise, rather than avoid lowering', why: 'The Madon asymmetry. Overestimating a low achiever had roughly twice the effect of underestimating them. The lever is a deliberately high expectation, not the absence of a low one.' },
    { move: 'Expectations are conveyed by task, not by tone', why: 'What a pupil is actually asked to do, how long they are given to answer, whether they are asked the hard question. Encouragement attached to easy work communicates the opposite of what it says.' },
    { move: 'Watch grouping', why: 'Fixed sets make a teacher\u2019s expectation structural rather than personal, which is exactly the condition under which the review expects accumulation rather than dissipation.' },
  ],
  caveats: [
    'Everything here comes from one review. Madon et al. (1997) and the accumulation studies were **not obtained**.',
    'Correlations of .1 to .2 in naturalistic studies are confounded with accuracy: teachers whose expectations predict outcomes may simply be reading their pupils correctly. Disentangling accuracy from influence is the central methodological problem of this field.',
    'The asymmetry finding comes from a single large study. It is the best evidence available and it is one study.',
    'Dissipation across time is based on four studies "using widely varying methodologies, conducted decades apart". Jussim and Harber themselves call for more.',
  ],
} as const

// ── Stereotype threat ────────────────────────────────────────────────────────
// Flore, P. C., & Wicherts, J. M. (2015). Does stereotype threat influence performance of girls
// in stereotyped domains? A meta-analysis. Journal of School Psychology, 53, 25-44. Read in full.
// Steele & Aronson (1995) was NOT obtained.

export const THREAT = {
  definition:
    'The claim that members of a group perform worse on a test when a negative stereotype about their group\u2019s ability on that test is made salient — because part of their attention goes to the threat of confirming it.',
  meta: {
    scope: '15 years of published and unpublished work with children or adolescents as test-takers: 47 effect sizes, 3,760 girls, measuring maths, science and spatial-skills performance.',
    overall: 'Random-effects estimate g = **\u22120.22**, z = \u22123.63, p < .001, 95% CI [\u22120.34, \u22120.10].',
    heterogeneity: '\u03c4\u00b2 = 0.10, Q(46) = 117.19, p < .001, I\u00b2 = 61.75%. The 95% credibility interval runs from **\u22120.85 to +0.41** — a wide enough range to include substantial effects in both directions.',
    moderators: 'None of the moderator variables was significant.',
  },
  // Flore & Wicherts (2015), section 3.4, read in full.
  bias: [
    { test: 'Trim and fill', result: 'The funnel plot would be symmetric with 11 effect sizes imputed on the right. Imputing them reduces the estimate to g = **\u22120.07**, z = \u22121.10, p = .27 — no longer different from zero.' },
    { test: "Egger's test", result: 'z = \u22123.25, p = .001. Funnel plot asymmetry.' },
    { test: "Begg & Mazumdar's rank correlation", result: "Kendall's \u03c4 = \u2212.27, p = .01. Asymmetry again." },
    { test: 'Small versus large samples', result: 'Small samples (N < 60): g = \u22120.34, p < .001, k = 24. Large samples (N \u2265 60): g = **\u22120.13, p = .10, k = 23** \u2014 not significant.' },
    { test: 'Excess significance (Ioannidis & Trikalinos)', result: '\u03c7\u00b2(1) = 8.50, p = .004. More significant findings than the cumulative power of the samples would predict.' },
    { test: 'p-curve', result: 'Right-skewed, \u03c7\u00b2(30) = 62.87, p < .001 — indicating that an effect is present and not purely the product of p-hacking.' },
  ],
  samples: '39 of the 47 studies had a total sample size smaller than 100.',
  authorsConclusion:
    'Flore and Wicherts conclude that the literature on stereotype threat among children and adolescents is subject to publication bias, and that "the estimated effect size is likely to be inflated". They do not conclude that the effect is zero: the p-curve indicates something is there.',
  whyItMatters:
    'The authors note that the size of the gender difference in mathematics is itself small — Hedges & Nowell (1995) report d = 0.16 — so even a stereotype threat effect of d = 0.1 could matter at the level of population statistics while being undetectable in a single classroom.',
  caveats: [
    'Steele & Aronson (1995), the founding study, was **not obtained** for this page.',
    'This meta-analysis covers **girls in maths, science and spatial tasks only**. It says nothing directly about the race-based literature, which has its own replication record.',
    'A credibility interval from \u22120.85 to +0.41 means the honest statement is that the effect varies substantially and unpredictably across settings, not that it has a size.',
    'Almost all of the studies are short laboratory manipulations — a sentence before a test — not sustained classroom conditions. Whether the laboratory manipulation models anything a pupil actually experiences is assumed rather than shown.',
    'Large-scale replications since 2015 (for example the multi-lab attempts on the Steele & Aronson paradigm) have largely failed to recover the original effect. The field has moved toward treating it as small and condition-dependent.',
  ],
} as const

// ── Social loafing ───────────────────────────────────────────────────────────
// Latané, Williams & Harkins (1979) and Karau & Williams (1993) could NOT be obtained for this
// page. The collective effort model is cited as described in Baranski et al. (2007), Human
// Factors 49(4), 646-660, whose abstract was retrieved from PubMed (17702216) and read.

export const LOAFING = {
  definition:
    'The reduction in individual effort that occurs when people work in a group with a pooled output, compared with working alone. It is a **motivation** loss, distinct from the coordination losses that also reduce group output.',
  ringelmann:
    'The observation goes back to Max Ringelmann\u2019s rope-pulling experiments in the 1880s, in which total pull rose with group size but pull per person fell. Ringelmann attributed the loss largely to coordination. Latan\u00e9, Williams and Harkins (1979) separated the two by using pseudo-groups — participants who believed others were shouting with them but were in fact alone — and found a motivation loss on top of the coordination loss.',
  conditions: [
    { factor: 'Identifiability', body: 'Loafing largely disappears when individual contributions can be identified and evaluated. This is the single most reliable moderator and the most actionable one.' },
    { factor: 'Perceived dispensability', body: 'If a member believes their effort will not change the outcome — because the group will succeed or fail regardless — effort falls. The belief need not be correct.' },
    { factor: 'Task meaningfulness', body: 'Loafing shrinks on tasks the person cares about or finds involving. A pooled task that nobody minds the outcome of is the worst case.' },
    { factor: 'Group size', body: 'Effort per person declines as the group grows, with the sharpest drop over the first few additions. Four is already a different situation from two.' },
    { factor: 'Expectations about others', body: 'People reduce effort when they expect co-workers to perform well, and increase it when they expect co-workers to perform badly and the task matters — which is the hinge between loafing and the K\u00f6hler effect.' },
  ],
  collectiveEffort:
    'Karau and Williams (1993) proposed the **collective effort model**: people exert effort to the extent that they expect it to lead to performance, that performance to lead to an outcome, and that outcome to be valued. Collective work weakens every link in that chain. The model also predicts when loafing will *not* occur, and when it will reverse.',
  interdependence:
    'Baranski et al. (2007) found a motivation **gain** in sleep-deprived four-person teams, where an earlier study of sleepy teams had found clear loafing. They attribute the divergence to the difference between independent and interdependent team tasks. Whether a group task produces loafing or gain is largely a property of the task structure, not of the people.',
  // Classroom countermeasures. These follow from the identifiability and dispensability findings.
  countermeasures: [
    { move: 'Make individual contribution visible', body: 'Each member produces something attributable: a named section, a role with its own output, an individual answer collected before the group answer. This is the mechanism with the clearest evidence behind it.' },
    { move: 'Assess individually, even when work is collective', body: 'A group product with an individual test afterwards removes dispensability: nobody can be carried through the assessment.' },
    { move: 'Keep groups small', body: 'Two or three. The per-person decline is steepest over the first few additions, and a group of six in a classroom is usually two people working.' },
    { move: 'Give each member something the others need', body: 'Jigsaw-style resource interdependence makes every member indispensable by construction rather than by exhortation.' },
    { move: 'Do not solve it with group grades', body: 'A shared grade increases dispensability for the strong and hopelessness for the weak. It is the standard response and it attacks the wrong variable.' },
  ],
  caveats: [
    'Latan\u00e9, Williams & Harkins (1979) and Karau & Williams (1993) were **not obtained** for this page. The model and the moderators are reported as secondary sources describe them, and no effect size from either is quoted here.',
    'Most of the experimental work uses simple additive tasks — shouting, clapping, rope-pulling, idea listing — where individual contribution is genuinely pooled. Much classroom group work is not additive.',
    'Loafing and the K\u00f6hler effect are the same literature read from two ends. Whether a given group shows a loss or a gain depends on task structure, performance information and who is the weakest member.',
    'Naming the phenomenon in a classroom risks turning a structural problem into a character judgement. The findings are about conditions, not about lazy pupils.',
  ],
} as const

// ── The Köhler effect ────────────────────────────────────────────────────────
// Weber, B., & Hertel, G. (2007). Motivation gains of inferior group members: a meta-analytical
// review. Journal of Personality and Social Psychology, 93(6), 973-993. ABSTRACT ONLY, retrieved
// from PubMed (18072849) and quoted verbatim below. Köhler's original 1926-27 papers were NOT
// obtained.

export const KOHLER = {
  abstract:
    'In recent years, a growing number of studies have demonstrated that individuals can exert higher motivation when working in a group compared to working individually. This is particularly true for less capable, inferior group members. To aggregate these findings and to examine preconditions as well as moderating influences on motivation gains of inferior group members, the authors conducted a meta-analysis (17 studies, N=2,240). Results indicated that the overall motivation gain effect of inferior group members observed is moderate and significant (g=.60). Moderator analyses revealed substantial influences of task structure, performance information, physical presence, gender, and task type.',
  origin:
    'Otto K\u00f6hler, working in Berlin in the 1920s, had members of a rowing club lift a weight, first alone and then in pairs with a bar that both had to hold. Pairs persisted longer than the weaker member had managed alone. The gain was largest when the two were moderately mismatched — and disappeared when the gap was very large.',
  conditions: [
    { factor: 'Conjunctive task structure', body: 'The group\u2019s output is limited by its **weakest** member. If the task is additive or disjunctive the weaker member is dispensable and the gain does not appear.' },
    { factor: 'Performance information', body: 'The weaker member must know how they compare. Without it there is no discrepancy to close and no indispensability to feel.' },
    { factor: 'Moderate discrepancy', body: 'A small gap gives nothing to reach for; a large gap makes the task hopeless. The gain lives in the middle, which is the hardest band to arrange deliberately.' },
    { factor: 'Physical presence', body: 'A named moderator in the meta-analysis. Being in the room with the partner matters.' },
  ],
  mechanisms: [
    { name: 'Social comparison', body: 'The weaker member sees a standard above their own and works toward it. This mechanism predicts a gain whether or not the task is conjunctive.' },
    { name: 'Indispensability', body: 'The weaker member knows the group\u2019s result depends on them specifically. This mechanism requires the conjunctive structure, and is the one that distinguishes the K\u00f6hler effect from ordinary upward comparison.' },
  ],
  classroom: [
    { move: 'Pair the weaker with the moderately stronger', body: 'Not the strongest. The effect depends on a gap the weaker member can plausibly close, which means pairing adjacent, not extreme.' },
    { move: 'Make the task conjunctive on purpose', body: 'The pair finishes when **both** can do it; the relay cannot proceed until the slower member has the step. Without this the structure rewards the stronger for doing the work.' },
    { move: 'Give each member their own figure', body: 'The gain requires performance information. A group score alone removes the comparison the effect runs on.' },
    { move: 'Watch for the other side', body: 'The same arrangement that produces a gain in the weaker member can produce a loss in the stronger — the "sucker effect" — if they conclude they are carrying the pair.' },
  ],
  caveats: [
    'Only the abstract of the meta-analysis could be obtained. **g = .60, 17 studies, N = 2,240** are quoted from it verbatim; no moderator effect size is quoted, because the abstract names the moderators without giving their magnitudes.',
    'K\u00f6hler\u2019s original papers were not obtained, and the rowing-club description above is as the secondary literature reports it.',
    'Almost all of the studies use **physical persistence tasks** — holding a weight, a plank, a dynamometer — because they give a clean continuous measure of effort. Whether the effect transfers to cognitive classroom work is not established by this meta-analysis.',
    'The effect is a motivation gain in the *weaker* member. Reading it as "mixed-attainment pairs raise attainment" over-reads it considerably: it concerns effort on a task, not learning, and the meta-analysis is of laboratory studies.',
  ],
} as const

// ── Positive interdependence ─────────────────────────────────────────────────
// Hilk, C. L. (2013). Student achievement and peer relationships: a series of meta-analyses.
// PhD dissertation, University of Minnesota (advised by David W. Johnson). Read in full.
// NOTE: this is a dissertation, not Roseth, Johnson & Johnson (2008).

export const INTERDEPENDENCE = {
  definition:
    'The condition in which members of a group perceive that they can reach their goal only if the others reach theirs. Social interdependence theory treats it as the structural variable that distinguishes cooperation from pupils merely sitting together.',
  meta: {
    scope: '1,204 effect sizes from 231 experimental studies involving 37,422 college and graduate-level students.',
    rows: [
      { outcome: 'Achievement', vs: 'competitive structures', g: 0.42 },
      { outcome: 'Achievement', vs: 'individualistic structures', g: 0.36 },
      { outcome: 'Positive peer relationships', vs: 'competitive structures', g: 0.88 },
      { outcome: 'Positive peer relationships', vs: 'individualistic structures', g: 0.71 },
    ],
    moderators:
      'Three moderators were tested: unit of measure (group versus individual), cognitive complexity of the task, and methodological quality. **Only unit of measure** was a statistically significant contributor to variance, and only for the cooperative-versus-individualistic achievement comparison. Most of the variance remained unexplained.',
  },
  // The five elements of the Johnsons' model. Described as such in the dissertation's framing.
  elements: [
    { name: 'Positive interdependence', body: 'The structural condition itself: the task cannot be completed by one member. Created by shared goals, divided resources, assigned roles or a shared reward — resource division being the most robust.' },
    { name: 'Individual accountability', body: 'Each member\u2019s contribution is assessed and visible. Without it the structure is cooperative in name and loafing-shaped in practice.' },
    { name: 'Promotive interaction', body: 'Members actively help, explain to and encourage each other. This is where the learning is supposed to happen; the other four elements exist to make it occur.' },
    { name: 'Social skills', body: 'Taught explicitly, not assumed: how to disagree, how to ask for help, how to check that everyone has understood.' },
    { name: 'Group processing', body: 'The group periodically reviews how well it is working and what to change. The element most often dropped.' },
  ],
  design: [
    { move: 'Divide the resources, not the labour', body: 'Give each member a piece of the material rather than a piece of the task. Dividing the labour lets a group produce a product nobody understands; dividing the resources forces explanation.' },
    { move: 'Two accountabilities, not one', body: 'A group outcome and an individual one. The group outcome creates the interdependence; the individual one removes dispensability.' },
    { move: 'Keep it to three', body: 'Three members, three resources, three roles. Beyond four the structure stops binding.' },
    { move: 'Teach the interaction', body: 'Sentence stems for disagreeing, for asking, for checking. "Work together" is not an instruction most classes can execute.' },
    { move: 'Build in the review', body: 'Two minutes at the end: what worked, what we will change. Without it the group repeats whatever it did first.' },
  ],
  caveats: [
    'The source read for this page is a **PhD dissertation** advised by one of the originators of the theory being tested. That is a structural conflict of interest and should be weighed accordingly.',
    'The population is **college and graduate students**. It is not evidence about school-age pupils, and the dissertation does not claim to be.',
    'Most of the variance in effect sizes was not explained by any moderator tested. A mean g of .42 across 231 heterogeneous studies tells you little about what will happen in one classroom.',
    'The comparison conditions matter: "competitive" and "individualistic" structures are experimental arrangements, not typical teaching. Cooperative learning beating a deliberately competitive condition is a weaker claim than it sounds.',
    'The five elements are a design framework. There is no evidence attached to each element individually and no trial that removes one at a time.',
  ],
} as const

// ── Variation theory ─────────────────────────────────────────────────────────
// Cambridge Mathematics (2019). Espresso 20: How might variation theory affect mathematics
// teaching and learning? Written by Lucy Rycroft-Smith. Read in full. Marton & Pang (2006),
// Journal of the Learning Sciences 15, 193-220, was NOT obtained.

export const VARIATION = {
  premise:
    'Variation theory assumes that "learning is about developing new ways of seeing or experiencing the object of learning", and so that learners must "experience certain patterns of variation and invariance in order to discern critical features of the object of learning".',
  method:
    'Applying it to task design means identifying the **critical aspect** — the thing that must be noticed — and varying that against an invariant background, or holding it invariant while everything else varies, so that attention is drawn to it.',
  // The four patterns, adapted in the espresso from Marton & Tsui (2004) and Leung (2013).
  patterns: [
    { name: 'Contrast', gloss: 'To experience something, we must experience something else to compare it with', example: 'To see what a trapezium is, see something that is nearly one and is not. Non-examples come first.' },
    { name: 'Generalisation', gloss: 'Experiencing and recognising varying appearances of the same thing', example: 'Four counters, four beats, the numeral 4, four on a dice. The concept invariant, the appearance varying.' },
    { name: 'Separation', gloss: 'One aspect as distinct from other aspects — either variant against invariant, or invariant against variant', example: 'A set of triangles of identical area and wildly different shapes, to separate area from appearance.' },
    { name: 'Fusion', gloss: 'Experiencing several critical aspects simultaneously', example: 'Problems where both the coefficient and the constant change at once, after each has been separated in turn.' },
  ],
  order:
    'The espresso reports that some variation-theory research suggests learners should experience **difference before sameness** — a series of examples that share the intended meaning but differ otherwise, or counter-examples allowing contrast — with generalisation, separation and fusion following.',
  objects:
    'The theory distinguishes the **intended** object of learning (what the teacher plans), the **enacted** object (what the lesson makes it possible to notice) and the **lived** object (what the learner actually discerns). The gap between the second and the third is where the theory does its analytic work.',
  insufficiency:
    'Quoted directly: "well-designed tasks and examples ... are usually insufficient for learning ... it is important that teaching draws attention to these patterns." The task does not teach by itself.',
  chinese:
    'It has been suggested that the "Chinese paradoxical phenomenon" — strong mathematics attainment despite an apparent focus on rote learning — may be partly explained by teachers\u2019 expertise in juxtaposing problems and examples and anticipating pupil responses, which is variation theory by another name.',
  watson:
    'Watson and Mason (2008), quoted in the espresso: "Tasks that carefully display constrained variation are generally likely to result in progress in ways that unstructured sets of tasks do not, as long as learners are working within mathematically supportive learning environments."',
  caveats: [
    'The source read for this page is a **four-page research summary** from Cambridge Mathematics, not a primary study. Marton & Pang (2006), the standard empirical citation, was not obtained.',
    'The espresso itself notes that "variation usage in structured exercises varies considerably from country to country and from text to text" and that different researchers disagree about what to vary.',
    'Teachers "often characterise elements of variation theory as things they already do, or common sense". The espresso treats this as a real possibility: the theory may formalise existing practice rather than change it.',
    'There is no effect size here, and this page quotes none. The evidence base is largely qualitative, design-research and lesson-study work, which answers different questions from a trial.',
    'The most common misuse is producing minimally-different exercise sets and calling that variation theory. The theory is about what the learner is thereby able to **notice**, and the espresso is explicit that the task alone does not deliver it.',
  ],
} as const

// ── Threshold concepts ───────────────────────────────────────────────────────
// Land, R., Cousin, G., Meyer, J. H. F., & Davies, P. (2005). Threshold concepts and troublesome
// knowledge (3): implications for course design and evaluation. In C. Rust (ed.), Improving
// Student Learning Diversity and Inclusivity. Read in full. Meyer & Land (2003), the founding
// occasional report, was NOT obtained.

export const THRESHOLD = {
  definition:
    'A threshold concept is a portal: once passed through, it opens a previously inaccessible way of thinking about something. It is not merely a difficult idea but one whose acquisition reorganises what the learner can see.',
  // The characteristics, as set out in Land et al. (2005) citing their earlier conference paper.
  characteristics: [
    { name: 'Transformative', body: 'Occasioning a significant shift in the perception of a subject. The learner does not merely know more; they see the subject differently, and often see themselves differently within it.' },
    { name: 'Irreversible', body: 'Unlikely to be forgotten, or unlearned only through considerable effort. This is what makes the expert unable to remember not understanding it — the root of the expert blind spot.' },
    { name: 'Integrative', body: 'Exposing the previously hidden interrelatedness of something. Before the threshold the parts are a list; after it they are a structure.' },
    { name: 'Bounded', body: 'Any conceptual space will have frontiers, bordering on thresholds into other disciplinary areas. A threshold concept marks the edge of a way of thinking as well as its content.' },
    { name: 'Potentially troublesome', body: 'Often counter-intuitive, alien, or incoherent with what the learner already believes.' },
  ],
  troublesome: [
    { kind: 'Tacit knowledge', body: 'That which is known but not articulated, and so never taught — it is assumed. Land et al. identify tacitness as a major source of trouble precisely because nobody notices it is missing.' },
    { kind: 'Language', body: 'Specific discourses develop within a discipline. "Cost" in accounting and economics is named in the paper as an example of a word whose everyday meaning actively obstructs the technical one.' },
    { kind: 'Counter-intuitive knowledge', body: 'Ideas that contradict direct experience and must be held against it.' },
    { kind: 'Alien knowledge', body: 'Ideas that conflict with the learner\u2019s own position or identity, which makes the threshold an emotional obstacle as well as a cognitive one.' },
  ],
  liminality:
    'Land et al. use the idea of **liminality**, from the Latin for "within the threshold": the state of being between, having left the old understanding without yet holding the new one. Learners in it oscillate, use the new language without the new meaning, and can appear to understand and then not. The authors argue teachers should "create supportive liminal environments to help students through such episodes".',
  mimicry:
    'A learner in the liminal state often produces a convincing imitation of understanding — the right vocabulary in the right order, with none of the restructuring. This is the central assessment problem the framework raises, and the reason that a correct answer is weak evidence of having crossed a threshold.',
  bricked:
    'The paper\u2019s image for a learner stuck at a threshold is a portal that "appears bricked up". The practical question it generates is not how to explain the concept better but what is doing the bricking.',
  courseDesign: [
    { move: 'Identify the few, not the many', body: 'A course has a handful of thresholds, not a syllabus of them. The exercise is to find which two or three ideas reorganise everything else — and the disagreement that produces among a department is itself useful.' },
    { move: 'Give them time out of proportion', body: 'A threshold concept is worth several times the curriculum time its content warrants, because what is being built is a way of seeing rather than an item of knowledge.' },
    { move: 'Expect and tolerate the liminal state', body: 'Oscillation and partial understanding are the normal course of crossing, not a sign the teaching failed. Pulling the material forward because "they have not got it" usually extends the state.' },
    { move: 'Probe for restructuring, not for vocabulary', body: 'Ask for the implications: what follows, what is now impossible, what used to make sense and no longer does. Mimicry fails those questions and passes a definition question.' },
    { move: 'Name the troublesomeness', body: 'Where a word\u2019s everyday meaning obstructs the technical one, say so explicitly. Tacit and linguistic trouble is invisible to the person who has already crossed.' },
  ],
  caveats: [
    'Meyer & Land (2003), the founding report, was **not obtained**. The characteristics above are as restated in Land et al. (2005), which was read in full.',
    'The framework is a **conceptual and design** contribution. It has no effect size and makes no causal claim that could carry one.',
    'There is no agreed procedure for identifying a threshold concept. In practice they are identified by expert consensus, which is exactly the group the framework says cannot remember not understanding them.',
    'The irreversibility criterion makes the framework difficult to falsify: a learner who later loses the understanding is said not to have crossed.',
    'The idea has been applied very widely since 2005, often to any difficult topic. "Hard and important" is not the same as transformative, integrative and irreversible, and the looser usage drains the term.',
  ],
} as const

// ── The Einstellung effect ───────────────────────────────────────────────────
// Bilalić, M., McLeod, P., & Gobet, F. (2010). The mechanism of the Einstellung (set) effect: a
// pervasive source of cognitive bias. Current Directions in Psychological Science, 19(2),
// 111-115. Read in full (author manuscript). Sheridan, H., & Reingold, E. M. (2013). PLoS ONE
// 8(10), e75796. Read in full. Luchins (1942) was NOT obtained.

export const EINSTELLUNG = {
  definition:
    'The Einstellung effect occurs when an idea that comes immediately to mind in a familiar context prevents alternatives being considered.',
  luchins:
    'Luchins (1942) gave people a series of water-jug problems solvable by one fixed method, which they quickly learnt. He then gave a problem solvable by that method **and** by a quicker one: most carried on with the old method. Finally he gave a problem where the familiar method did not work at all. Many declared it insoluble, although it yielded to the shorter method they had already been shown. A control group given only the final problem solved it quickly, so the problem was not intrinsically hard.',
  chess:
    'Bilali\u0107, McLeod and Gobet showed expert players a position with two mates: a familiar five-move smothered mate, and a less familiar mate in three. Every player spotted the smothered mate at once and then said they were looking for something shorter. Those who failed were then shown the same position with the smothered mate disabled by moving one piece — and **all of them found the three-move mate**. They were always capable of seeing it.',
  // Table 1, Bilalić, McLeod & Gobet (2010). Percentage finding the shorter solution.
  table: {
    stronger: [
      { level: 'International Master', sd: 5, two: 50, one: 100 },
      { level: 'Master', sd: 4, two: 18, one: 100 },
      { level: 'Candidate Master', sd: 3, two: 0, one: 100 },
    ],
    weaker: [
      { level: 'Class A', sd: 2, one: 63 },
      { level: 'Class B', sd: 1, one: 13 },
      { level: 'Class C (average)', sd: 0, one: 0 },
    ],
  },
  quantification:
    'The chess rating scale has a mean of 1500 and a standard deviation of 200, so expertise can be measured precisely. Comparing like with like: International Masters on the two-solution problem performed like Class A players on the one-solution problem, Masters like Class B, Candidate Masters like Class C. The presence of a familiar solution "reduced the problem solving performance of the experts to that of players about **three standard deviations lower in skill**" — and the chance of a player losing to someone three standard deviations weaker is close to zero.',
  eyeTracking:
    'Eye movements settle the mechanism. Candidate Masters on the two-solution problem all reported looking for a shorter solution; their eyes continued to dwell on the squares and pieces of the familiar smothered mate throughout, spending little time on the squares needed for the shorter one. Players given the one-solution problem looked equally at relevant and irrelevant squares at first, then converged on the key squares shortly before announcing the answer. The bias operates on **attention**, below report.',
  boundary:
    'Sheridan and Reingold (2013) found the boundary. When the familiar move was advantageous but suboptimal, experts and novices who chose it kept looking at it, while the subset of experts who found the optimal move gradually disengaged from it. When the familiar move was an outright **blunder**, all of the experts and most of the novices avoided it and disengaged their attention. The effect needs the familiar solution to be good enough to be worth looking at.',
  generality:
    'Bilali\u0107 and colleagues argue the mechanism generalises: the first activated thought biasing subsequent search is proposed as a common source of confirmation bias in medical diagnosis and in experts\u2019 handling of evidence against their own theories.',
  classroom: [
    { move: 'Withhold the familiar method', body: 'Set the problem before teaching the standard approach, or explicitly forbid it. Once the usual method is in mind, instructing pupils to "look for another way" demonstrably does not redirect their attention.' },
    { move: 'Vary the surface, not just the numbers', body: 'A problem set whose items all look like the worked example trains exactly the set Luchins induced. Interleaving problem *types* is the structural defence.' },
    { move: 'Ask for a second method, then compare', body: 'Not "is there another way" but "find a second way, then say which is better and why". The comparison is the part that breaks the fixation.' },
    { move: 'Treat "I tried everything" as a prediction', body: 'The chess experts sincerely believed they had searched. A pupil saying they have tried everything is reporting their experience accurately and describing where they were looking, not what is there.' },
    { move: 'Remember it gets worse with expertise', body: 'The effect is a cost of having good schemas. A strong pupil with a reliable method is more susceptible to it on an unfamiliar problem than a weak one with no method.' },
  ],
  caveats: [
    'Luchins (1942) was **not obtained**; the water-jug design is described as Bilali\u0107 et al. (2010) report it.',
    'The chess samples are small: the percentages in the table come from groups of a handful of players at each rating band. The three-standard-deviation figure is a comparison between small groups, not a measured effect size.',
    'Chess is an unusually clean domain — precise skill measurement, objectively correct answers, a well-defined familiar solution. Most school subjects have none of those properties.',
    'The Sheridan and Reingold boundary condition matters for teaching: the effect needs the familiar approach to be plausible. A clearly wrong method does not produce fixation, which limits how often this explains a pupil being stuck.',
    'The extension to confirmation bias in medicine and science is an argument by analogy made in a Current Directions review, not a demonstration.',
  ],
} as const

// ── Regression to the mean ───────────────────────────────────────────────────
// Bland, M. "Regression towards the mean, or why was Terminator III such a disappointment?"
// Talk first presented to the Commission for Health Improvement, January 2004, University of
// York. Read in full. Galton (1886) and the Australian hypertension trial are as reported there.

export const RTM = {
  definition:
    'When a measurement is partly error, any group selected because it scored extremely will, on remeasurement, score closer to the mean — with no change in the underlying quantity and no intervention of any kind.',
  galton:
    'The name comes from Galton (1886), "Regression towards mediocrity in hereditary stature". Galton measured families at the Great Exhibition and related the mid-parent height to the children\u2019s. For mid-parents of 70 inches, the children averaged **69.6 inches**. Starting from the other end, for children of 70 inches the mid-parents averaged **67.9 inches**. The mean of both groups was 68.2 inches. The pull is toward the mean in both directions, which is the proof that it is statistical rather than genetic.',
  twoLines:
    'Bland\u2019s central picture: for two measurements of the same quantity there are **two regression lines**, one of the second on the first and one of the first on the second, and neither is the line of equality that represents the true relation. Regression to the mean is what you get by reading one of those lines as if it were the truth.',
  // The Australian trial in mild hypertension (Reader et al. 1980), placebo group, as reported
  // in Bland's talk.
  hypertension: {
    overall: 'In the placebo group, mean diastolic blood pressure was 100.4 mmHg at screening and 93.9 mmHg during the trial: a fall of **6.6 mmHg with no treatment at all**.',
    rows: [
      { band: '95-99', screen: 97.0, after: 92.1, fall: 5.0 },
      { band: '100-104', screen: 101.9, after: 94.5, fall: 7.4 },
      { band: '105-109', screen: 106.7, after: 97.5, fall: 9.2 },
    ],
    moral:
      'The higher the screening pressure, the greater the fall — in untreated patients. Any analysis relating "improvement" to "initial severity" will find that the worst improve most, whether or not anything was done.',
  },
  // Bland's pulse data: 185 students, two observers measuring the same pulse.
  pulse: [
    { band: '70-79', first: 73.6, second: 74.8, fall: -1.2 },
    { band: '80-89', first: 83.1, second: 78.5, fall: 4.6 },
    { band: '90-129', first: 99.5, second: 89.8, fall: 9.7 },
  ],
  prisoners:
    'Bland\u2019s non-medical example: a government minister claimed prison sentences work because ex-prisoners\u2019 next convictions tended to be for less serious crimes (Fletcher, 1995). Since serious crimes are more likely to attract a prison sentence, ex-prisoners are a group selected for being at the extreme — so the average seriousness of their next offence must fall.',
  baseline:
    'A common supposed fix that does not work: taking "after minus baseline" as the outcome to allow for a baseline imbalance between groups. Bland shows that this reverses the imbalance rather than removing it — subjects with low baselines tend to have high change scores (Vickers & Altman, 2001).',
  attenuation:
    'The same mechanism weakens measured relationships. Comparing heart-disease mortality across groups formed by a single cholesterol reading understates the true gradient, because some members of the "low" group were low only on that occasion. Gardner and Heady (1973) found a stronger relation between heart disease and the mean of six blood-pressure readings than with a single one.',
  education: [
    { case: 'Intervention for the bottom 20%', body: 'The lowest scorers on any test include pupils having a bad day. Retest them and the group mean rises. Every such intervention shows gains, and the gains are the selection, not the teaching.' },
    { case: 'Praise and criticism', body: 'Praise after an unusually good performance is followed by a worse one; criticism after an unusually bad one is followed by a better one. The inference that criticism works and praise does not is the textbook illustration of this error.' },
    { case: 'Schools in special measures', body: 'Inspection is triggered by extreme results. The subsequent improvement includes a component that would have appeared with no action whatever.' },
    { case: 'Most-improved awards', body: 'Awarded disproportionately to pupils whose first measurement was unusually low. The prize partly rewards having had a bad week in September.' },
    { case: 'Relating gain to starting point', body: 'Plotting progress against prior attainment guarantees that low starters appear to gain and high starters appear to stall. This is built into the arithmetic and is not a finding about either group.' },
  ],
  defences: [
    { move: 'A control group selected the same way', body: 'The only general defence. The comparison group must be chosen by the same extreme criterion, so that regression operates equally in both. Everything else is mitigation.' },
    { move: 'Select on one measurement, evaluate on another', body: 'Identify the group with one test and take the baseline from a second, independent one. The regression happens between the first and second, before the trial starts.' },
    { move: 'Average several measurements', body: 'More readings mean less error and so less regression. This is the Gardner and Heady point used in reverse.' },
    { move: 'Analyse covariance, not change scores', body: 'Adjusting the outcome for the baseline rather than subtracting it. Bland is explicit that difference-from-baseline does not fix baseline imbalance.' },
    { move: 'Predict the size before you start', body: 'Regression to the mean is quantifiable from the reliability of the test and the extremeness of the selection. If the expected artefact is as large as the expected effect, the design cannot answer the question.' },
  ],
  caveats: [
    'Bland\u2019s talk is a teaching document, and deliberately avoids the mathematics. The figures above are the illustrations he gives; Galton (1886), Reader et al. (1980) and Fletcher (1995) were not obtained separately.',
    'Regression to the mean is not an alternative explanation to be mentioned and set aside. It is a predictable quantity, and in any pre-post design on a selected group it is present by construction.',
    'It is not the same as the ceiling effect, maturation or the placebo effect, all of which can be operating at the same time in the same data and are often conflated with it.',
    'The size of the effect depends on the reliability of the measure. A highly reliable test selected on narrowly produces little; a noisy classroom assessment selected on at the extreme produces a great deal.',
  ],
} as const
