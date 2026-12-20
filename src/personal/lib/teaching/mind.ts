// Figures for the cognitive-load and memory guides. Every number was read off the source named
// in the comment above it. Where only an abstract could be obtained that is said here and
// repeated on the page itself.

// ── Expertise reversal ───────────────────────────────────────────────────────
// Kalyuga, S. (2007). Expertise reversal effect and its implications for learner-tailored
// instruction. Educational Psychology Review, 19, 509-539. Read in full. Table 1 of that paper
// is reproduced below in part; the effect sizes and sample sizes are exactly as printed.

export const REVERSAL = {
  definition:
    'The reversal in the relative effectiveness of instructional methods as levels of learner knowledge in a domain change. Designs and techniques that are effective with low-knowledge individuals can lose their effectiveness and even have negative consequences for more proficient learners.',
  mechanism:
    'The expertise reversal effect was predicted within cognitive load theory as a form of redundancy effect. For a knowledgeable learner, external guidance overlaps with knowledge already held in long-term memory, so working memory is spent cross-referencing the two rather than on learning. Kalyuga notes it is redundancy in the wider sense only: in the narrow redundancy effect the overlap is between two *external* sources, here it is between an external source and the learner.',
  // Table 1, Kalyuga (2007), pp. 516-517. N in brackets in the source; "diff" is the printed
  // effect-size difference.
  table: [
    { group: 'Longitudinal', source: 'Kalyuga et al. (1998)', cond: 'Diagram with embedded text vs diagram only — fault-finding test', nov: 1.89, exp: -0.88, diff: 2.77, nNov: 17, nExp: 30 },
    { group: 'Longitudinal', source: 'Kalyuga et al. (1998)', cond: 'Diagram with embedded text vs diagram only — operation and troubleshooting', nov: 1.67, exp: -0.44, diff: 2.11, nNov: 17, nExp: 30 },
    { group: 'Longitudinal', source: 'Kalyuga et al. (2000)', cond: 'Animated diagram with narration vs diagram only', nov: 1.18, exp: -0.62, diff: 1.8, nNov: 30, nExp: 38 },
    { group: 'Longitudinal', source: 'Kalyuga et al. (2001a) Exp 2', cond: 'Worked examples vs exploratory learning', nov: 0.69, exp: -0.33, diff: 1.02, nNov: 17, nExp: 17 },
    { group: 'Representation', source: 'Lee et al. (2006)', cond: 'Iconic vs symbolic representations in simulations', nov: 1.6, exp: -1.39, diff: 2.99, nNov: 64, nExp: 63 },
    { group: 'Representation', source: 'Yeung (1999)', cond: 'Text with integrated vocabulary vs separate vocabulary', nov: 1.08, exp: -0.79, diff: 1.87, nNov: 84, nExp: 17 },
    { group: 'Representation', source: 'Yeung et al. (1998) Exp 2-3', cond: 'Integrated vocabulary — primary vs university students', nov: 0.3, exp: -0.53, diff: 0.83, nNov: 48, nExp: 28 },
    { group: 'Guidance', source: 'Tuovinen & Sweller (1999)', cond: 'Worked examples vs exploratory instruction', nov: 0.91, exp: -0.31, diff: 1.22, nNov: 17, nExp: 15 },
    { group: 'Guidance', source: 'Kalyuga & Sweller (2004) Exp 3', cond: 'Worked examples vs problem solving', nov: 1.2, exp: -0.36, diff: 1.56, nNov: 21, nExp: 21 },
    { group: 'Guidance', source: 'Reisslein (2005)', cond: 'Slow vs fast transitioning to problem solving', nov: 1.3, exp: -0.47, diff: 1.77, nNov: 39, nExp: 44 },
    { group: 'Guidance', source: 'Seufert (2003)', cond: 'Directive help for coherence formation vs no help', nov: 1.32, exp: -0.15, diff: 1.47, nNov: 17, nExp: 16 },
    { group: 'Guidance', source: 'Lambiotte & Dansereau (1992)', cond: 'Knowledge map vs list of terms — recall of central ideas', nov: 0.61, exp: -0.85, diff: 1.46, nNov: 37, nExp: 37 },
    { group: 'Guidance', source: 'Clarke et al. (2005)', cond: 'Sequential vs concurrent learning of software and subject', nov: 1.47, exp: -0.3, diff: 1.77, nNov: 8, nExp: 12 },
    { group: 'Dynamic visuals', source: 'Kalyuga (2007)', cond: 'Static vs animated diagrams (worked examples)', nov: 0.82, exp: -0.46, diff: 1.28, nNov: 17, nExp: 16 },
    { group: 'Dynamic visuals', source: 'Schnotz & Rasch (2005) Study 1', cond: 'Static vs animated pictures — study time', nov: 0.58, exp: -0.58, diff: 1.16, nNov: 20, nExp: 20 },
    { group: 'Hypertext', source: 'Calisir & Gurel (2003)', cond: 'Mixed hypertext vs linear text', nov: 1.01, exp: -0.9, diff: 1.91, nNov: 10, nExp: 10 },
    { group: 'Hypertext', source: 'Potelle & Rouet (2003)', cond: 'Hierarchical maps vs semantic network maps — content recall', nov: 0.84, exp: -0.73, diff: 1.57, nNov: 18, nExp: 15 },
    { group: 'Germane load', source: 'Cooper et al. (2001) Exp 2-3', cond: 'Studying vs imagining worked-out procedures', nov: 0.99, exp: -1.24, diff: 2.23, nNov: 22, nExp: 20 },
    { group: 'Germane load', source: 'Ginns et al. (2003) Exp 1-2', cond: 'Studying vs imagining worked examples — transfer', nov: 0.39, exp: -1.14, diff: 1.53, nNov: 20, nExp: 26 },
    { group: 'Germane load', source: 'Leahy & Sweller (2005) Exp 2', cond: 'Studying vs imagining — high element interactivity', nov: 0.97, exp: -0.79, diff: 1.76, nNov: 30, nExp: 30 },
  ],
  rapid: {
    firstStep:
      'Learners are shown a task for a limited time and asked to indicate rapidly their first step towards a solution. Well-learned, often automated higher-level procedures let more experienced learners generate advanced steps and skip intermediate ones, so the first step named is itself an index of expertise.',
    firstStepValidation:
      'Validated in algebra, coordinate geometry and arithmetic word problems: correlations with traditional knowledge measures **up to .92**, with test times reduced by factors of up to **4.9**.',
    verification:
      'In the rapid verification method, learners are shown a series of possible solution steps and asked to verify each quickly. First validated on sentence comprehension (test time cut by a factor of **3.7**); in kinematics and graph transformation it correlated **.71** and **.75** with observed problem solving, with time reductions of **3.2** and **3.5**.',
  },
  adaptive: [
    { study: 'Kalyuga & Sweller (2004), linear algebra', finding: 'Learner-adapted instruction, allocated by the rapid first-step test, produced significantly better knowledge gains than non-adapted instruction. Effect size **0.46**.' },
    { study: 'Kalyuga & Sweller (2005), first-step plus cognitive load', finding: 'Combining the rapid measure with subjective difficulty ratings into an efficiency indicator: knowledge gain **0.55**, efficiency gain **0.69**.' },
    { study: 'Kalyuga (2006a), kinematics', finding: 'Both adaptive conditions beat the non-adapted group on cognitive load ratings, instruction time and efficiency — but the two adaptation procedures did not differ from each other on any dependent variable.' },
  ],
  caveats: [
    'Kalyuga uses a deliberately **narrow** definition of expertise: task-specific fluency in a particular class of problems, not professional expertise. On that definition a preschooler can be an expert at paper folding. Do not read the table as being about experts in a subject.',
    'The longitudinal studies trained the *same* participants from novice to relatively expert over weeks in deliberately narrow task areas, so the "experts" are more experienced novices.',
    'Sample sizes in several rows are very small (8, 10, 15, 17 per cell). Individual effect sizes from those rows should not be quoted on their own.',
    'The pattern is an **interaction**, and interactions need more power than main effects. The consistency of the direction across five families of effect is the evidence here, not any single number.',
    'Nothing in the effect tells you *where* a particular learner sits. That is what the rapid diagnostics are for, and those were validated mostly in well-structured mathematical domains.',
  ],
} as const

// ── Transient information ────────────────────────────────────────────────────
// Chen, O., Allen, R., Waterman, A., & Sweller, J. (2026). The relationship between cognitive
// offloading and the transient information effect. Educational Psychology Review, 38:35. Read in
// full. Leahy & Sweller (2011) and Singh et al. (2012) are cited there but were NOT obtained.

export const TRANSIENT = {
  definition:
    'The reduction in learning that occurs when information disappears before it can be adequately processed, compared with information presented in a non-transient way.',
  example:
    'When a teacher presents a sequence of slides where each replaces the previous one, learners may struggle to integrate new content with earlier material, particularly when the content involves high element interactivity. Learners must retain prior information in working memory to make the connections, which imposes a substantial extraneous cognitive load.',
  remedy:
    'Presenting information in a non-transient format — permanently available written instructions — lets learners revisit content as needed. Permanence reduces the demands on working memory and mitigates extraneous cognitive load (Ng, Kalyuga & Sweller, 2013).',
  offloading:
    'Risko and Gilbert (2016, p.676) define cognitive offloading as "the use of physical action to alter the information processing requirements of a task so as to reduce cognitive demand". Writing something down makes it less transient; the 2026 review argues the two literatures are describing one mechanism from two directions.',
  interactivity:
    'Element interactivity is the number of elements that must be held and related in working memory at once. It is not a property of the material alone: identical information may be high in element interactivity for a novice and low for someone who already holds it as a single chunk. Transience only bites when interactivity is high.',
  transientForms: [
    { form: 'Speech', why: 'Gone the moment it is said. The default medium of teaching is also the most transient one.' },
    { form: 'Animation', why: 'Each frame replaces the last. Learners cannot go back to the step they missed.' },
    { form: 'Slides that advance', why: 'The previous slide is unavailable exactly when it needs to be compared with this one.' },
    { form: 'Video without controls', why: 'Transient by construction; adding pause and rewind is the cheapest fix available.' },
  ],
  caveats: [
    'The 2026 paper is a **conceptual review**, not an experiment. It reports no new effect size.',
    'Leahy & Sweller (2011) and Singh, Marcus & Ayres (2012), the primary experimental sources for the effect, were **not obtained** for this page. Their findings are reported here only as the review characterises them.',
    'The effect interacts with length and with element interactivity. Short, low-interactivity spoken material is not a problem, which is why the modality effect (audio plus visual beating visual alone) still holds in its original conditions.',
    'The practical advice — give a permanent record alongside the transient one — overlaps with the redundancy effect, which warns against duplicating the same information in two channels. The two are reconciled by element interactivity and expertise, not by a rule.',
  ],
} as const

// ── Concreteness fading ──────────────────────────────────────────────────────
// Fyfe, E. R., & Nathan, M. J. (2018). Making "concreteness fading" more concrete as a theory of
// instruction for promoting transfer. Educational Review. Read in full (author manuscript).
// The earlier systematic review, Fyfe, McNeil, Son & Goldstone (2014), was NOT obtained.

export const FADING = {
  definition:
    'A three-step progression by which a concrete representation of a concept is explicitly and gradually replaced by a more idealised representation of the same concept.',
  bruner:
    'Bruner (1966) proposed that learning goes through three stages of representation: an **enactive** stage, which is action based (acting on a physical model); an **iconic** stage, which is image based (a graphic or pictorial model); and a **symbolic** stage, which is notation based (a word or symbol model).',
  stages: [
    { name: 'Enactive', body: 'A physical instantiation the learner acts on: a balance scale, counters, a measuring cup. Grounded, familiar, and carrying far more information than the concept needs.' },
    { name: 'Iconic', body: 'An image of the same relation: a drawing of the balance, a diagram. The physicality goes; the perceptual structure stays.' },
    { name: 'Symbolic', body: 'The idealised notation: the equation. Portable across contexts, and meaningless without the first two.' },
  ],
  evidence: [
    { study: 'Goldstone & Son (2005), competitive specialisation', finding: 'College students learned from simulations that varied in perceptual richness — colourful ants foraging for fruit versus black dots and green shapes. A **two-stage progression from rich to generic produced better transfer** than either rich-only or generic-only.' },
    { study: 'Kaminski et al. (2008), modular arithmetic', finding: 'Generic representations (solid black shapes), perceptually rich ones (measuring cups), or rich-then-generic. Participants who learned with **generic representations only showed better transfer** than the two-stage fading group. A result against fading.' },
    { study: 'McNeil & Fyfe (2012), the follow-up', finding: 'Identical materials, except that the fading condition included **all three stages**. The three-step fading condition produced the best transfer **immediately and three weeks later**.' },
    { study: 'Butler et al. (2003), fractions', finding: 'Middle-school students with mathematics disabilities over 10 lessons. Those whose first three lessons used **physical manipulatives** outperformed those who began with pictures — but the comparison group met only two representation types to the treatment group\u2019s three, so physicality and the number of stages are confounded.' },
  ],
  caveats: [
    'Fyfe & Nathan state plainly that **no study they are aware of has experimentally compared a three-stage to a two-stage progression**. The Kaminski/McNeil contrast is an anecdotal comparison across two studies, not an experiment.',
    'The Kaminski (2008) result is a genuine finding against two-stage fading and should not be left out of any honest account.',
    'The direction matters and is a hypothesis, not an established result: the authors propose that becoming more idealised beats becoming less idealised, and note it has not been directly tested.',
    'Most of the evidence is with undergraduates or in short interventions. "Experimental research is needed to directly test this hypothesis, particularly with younger students in typical classroom settings."',
    'Concrete materials carry a cost as well as a benefit: a rich representation can be processed as a toy rather than as a symbol (the DeLoache work on young children and scale models).',
  ],
} as const

// ── The lag effect / optimal gap ─────────────────────────────────────────────
// Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in
// learning: a temporal ridgeline of optimal retention. Psychological Science, 19(11), 1095-1102.
// Read in full. Every figure below is printed in that paper.

export const LAG = {
  design:
    '1,354 participants from an internet memory research panel learned 32 obscure but true trivia facts to a criterion of one perfect recall each, restudied them after a prescribed gap, and were tested after a prescribed retention interval. 26 gap-by-retention-interval combinations. Mean age 34 (SD 11, range 18-72), 72% female. Participants answered between 61 and 96 questions in the first session before reaching criterion.',
  // Interpolated optimal gaps from cubic splines, Cepeda et al. (2008), p.1099.
  optima: [
    { ri: 7, recallGap: 3, recallPct: 43, recogGap: 1.6, recogPct: 24, gain: 10 },
    { ri: 35, recallGap: 8, recallPct: 23, recogGap: 7, recogPct: 19, gain: 59 },
    { ri: 70, recallGap: 12, recallPct: 17, recogGap: 10, recogPct: 14, gain: 111 },
    { ri: 350, recallGap: 27, recallPct: 8, recogGap: 25, recogPct: 7, gain: 77 },
  ],
  headline:
    'For a fixed amount of study time, the optimal gap compared with a zero-day gap gave a **64% increase in final recall (d = 1.1)** and a **26% increase in recognition (d = 1.5)**.',
  abstractRatio:
    'Measured as a proportion of test delay, the optimal gap declined from about **20 to 40% of a one-week test delay** to about **5 to 10% of a one-year test delay**.',
  stats: [
    'Recall improvement over a zero gap, by retention interval: 10%, t(124) = 6.5, d = 1.3; 59%, t(111) = 8.9, d = 0.6; 111%, t(102) = 8.6, d = 1.7; 77%, t(68) = 3.9, d = 0.9. Reliable in every case.',
    'Recognition improvement: 1%, t(124) = 2.3, d = 0.7; 10%, t(136) = 7.5, d = 1.5; 31%, t(112) = 8.7, d = 1.7; 60%, t(68) = 7.9, d = 2.1.',
    'The fitted retention surface accounts for R\u00b2 = .98 of the data.',
  ],
  // The surface, Cepeda et al. (2008), p.1099. Recall = A(bt+1)^-R, a power forgetting function.
  surface: {
    recall: 'recall = A\\,(bt+1)^{-R}',
    amplitude: 'A = p + (1-p)\\,e^{-ag}',
    rate: 'R = 1 + c\\,[\\ln(g+1) - d]^{2}',
    params: { b: 0.011, p: 0.76, a: 0.017, c: 0.092, d: 3.453 },
  },
  quote:
    'To put it simply, if you want to know the optimal distribution of your study time, you need to decide how long you wish to remember something.',
  caveats: [
    'The authors are explicit that their surface is not the only one that fits: "a number of other functions can also provide quite decent fits to the data … we do not contend that this function offers a uniquely accurate characterisation of the surface — merely a reasonable one."',
    'The material is 32 isolated trivia facts with one-word answers. Nothing here concerns connected, meaningful subject matter, procedures or skills.',
    'There were only two study episodes. A real course has many, and the paper says nothing about how the optimum changes with a third, fourth or tenth session.',
    'Non-completion rose at the longer delays, though the authors report no detectable differences in prior knowledge, age, gender or background between completers and non-completers.',
    'The optimum is a ridge, not a spike: performance falls away gradually on either side, so the practical message is about the order of magnitude of the gap, not a precise number of days.',
  ],
} as const

// ── Forward testing effect ───────────────────────────────────────────────────
// Pastötter, B., & Bäuml, K.-H. T. (2014). Retrieval practice enhances new learning: the forward
// effect of testing. Frontiers in Psychology, 5:286. Read in full.

export const FORWARD = {
  definition:
    'Recall testing of previously studied information can enhance learning of subsequently presented NEW information — information not necessarily related to the tested material at all. The backward effect of testing makes the tested material stick; the forward effect makes the next thing easier to learn.',
  founding:
    'Szpunar et al. (2008). Participants studied five word lists expecting a final cumulative test. They were told the interlist activities were random; in fact each group did maths, restudy, or immediate recall testing after lists 1-4. Everyone was tested on list 5. Participants tested on lists 1-4 recalled **about twice as many list 5 items** as the two non-tested groups, and showed **far fewer prior-list intrusions**. Restudy did not produce the benefit, so the effect is retrieval-specific.',
  replications:
    'Replicated with different numbers of lists and with related and unrelated words (Pastötter et al., 2011; Nunes & Weinstein, 2012; Bäuml & Kliegl, 2013), and generalised to complex text (Wissman et al., 2011), narratives (Chan et al., 2009), pictures (Pastötter et al., 2013), videos (Szpunar et al., 2013) and faces and names (Weinstein et al., 2011).',
  accounts: [
    { name: 'Retrieval account: list segregation', body: 'Retrieval between lists drives a mental context change that segregates the lists. At test, better segregation lets the learner use list-specific context cues and search a smaller set. Bäuml & Kliegl (2013) found testing reduced **response latencies** for the new list as well as raising recall — the signature of a smaller search set.' },
    { name: 'Encoding account: reset of encoding', body: 'Testing resets the encoding process so that later lists are encoded as effectively as the first. EEG supports this: alpha power during encoding rises across a long study sequence, a marker of impoverished encoding, and **recall testing between lists disrupts that rise** (Pastötter et al., 2011).' },
    { name: 'Encoding account: strategy change', body: 'Testing changes what learners do during study, prompting more elaborative encoding of the later material (Wissman et al., 2011). This is the account that best fits the classroom evidence.' },
  ],
  clinical:
    'Pastötter et al. (2013) tested people with severe traumatic brain injury against healthy controls on three picture lists. **Both the backward and the forward effect were equally present in both groups** — testing reduced the memory deficit rather than being defeated by it.',
  misinformation:
    'Chan et al. (2009) had participants watch a video of a terrorist attack, then either take an immediate cued-recall test or do a distractor task, then hear a narrative containing misinformation. Immediate testing **increased** incorrect recall of the misinformation on the final test. This is the opposite of what the backward effect predicts and exactly what the forward effect predicts: testing improved the encoding of whatever came next, including the false version.',
  caveats: [
    'Almost all of the evidence is laboratory list learning. The authors say generalisation to classrooms "may not be entirely warranted" and name test expectancy, feedback, conceptual structuring and procedural rule learning as factors that may matter in real teaching and are absent from the lab.',
    'Only one study at the time of the review (Szpunar et al., 2013) used educational materials, and that was a 21-minute video lecture in a laboratory.',
    'The misinformation result is a genuine cost, not a curiosity: testing before new material makes the new material stick whether or not it is true.',
    'The two theoretical accounts make different classroom predictions and have not been separated in an applied setting.',
  ],
} as const

// ── Foresight bias and the delayed JOL ───────────────────────────────────────
// Koriat, A., & Bjork, R. A. (2005). Illusions of competence in monitoring one's knowledge during
// study. JEP:LMC, 31(2), 187-194. Read in full.

export const FORESIGHT = {
  definition:
    'A judgement of learning is made in the presence of information that is absent but solicited at test. Failing to discount that information instils a sense of competence during learning that proves unwarranted during testing.',
  mirror:
    'Koriat and Bjork describe foresight bias as the mirror image of hindsight bias. Hindsight bias occurs when the recall of one\u2019s past answer is made in the presence of the correct answer; foresight bias occurs when the prediction of one\u2019s future success is made in the presence of the correct answer.',
  tappers:
    'Newton (1990) asked people to tap out the rhythm of a familiar song and predict whether listeners would name it. Tappers predicted **50%**; listeners actually managed **under 3%**.',
  experiments: [
    { name: 'Experiment 1 — associative strength', setup: 'Paired associates at three levels of a priori association.', result: 'Predicted recall (61.09) closely matched actual recall (58.07) overall, but associative strength had a **weaker effect on predictions than on recall**: interaction F(2,46) = 18.21, p < .0001. In a reanalysis of Koriat (1997), unrelated pairs were recalled at 19.2% but judged at 28.9%, while related pairs were recalled at 67.3% and judged at 64.8%.' },
    { name: 'Experiment 2 — direction of association', setup: 'Forward pairs (cue elicits target) versus backward pairs (target elicits cue). For cats-kittens, kittens elicits cats with probability .72; cats elicits kittens with probability .02.', result: 'Forward pairs were perfectly calibrated: JOL 78.1 versus recall 78.8, t(19) = 0.20. Backward pairs were badly inflated: JOL **75.7** versus recall **60.3**, t(19) = 4.09, p < .001. Direction barely moved the judgements, t(19) = 1.16 ns, but moved recall a great deal, t(19) = 4.00, p < .001.' },
    { name: 'Experiment 3 — a priori versus a posteriori', setup: 'Pairs with a real pre-existing association versus pairs that merely look related when seen together (nurse-wife, citizen-tax).', result: 'A priori pairs were well calibrated, t(15) = 0.9, ns. A posteriori pairs produced **inflated** judgements, t(15) = 3.79, p < .005. Interaction F(2,30) = 4.42, p < .05.' },
  ],
  delayedJol:
    'Nelson and Dunlosky (1991) found that judgements made at a delay after study are far more accurate than immediate ones — but **only when the judgement is cued by the stimulus term alone**, not by the intact pair. The remedy and the diagnosis are the same thing: take the answer away before you ask how well you know it.',
  caveats: [
    'All three experiments are **paired-associate word lists** with Hebrew-speaking undergraduates, with n = 16 to 24. These are small laboratory studies of a mechanism, not classroom trials.',
    'The bias is about the *materials*, not only about the learner: it appears for some item types and not others. A page of well-structured notes where everything looks connected is exactly the a posteriori case.',
    'Calibration and resolution come apart. Learners can be systematically wrong about how much they know overall while still ranking items correctly.',
    'The delayed-JOL remedy has a narrow condition attached to it, and it is the condition teachers usually violate by showing the question and the answer together.',
  ],
} as const

// ── Underconfidence with practice ────────────────────────────────────────────
// Koriat, A., Sheffer, L., & Ma'ayan, H. (2002). Comparing objective and subjective learning
// curves: judgments of learning exhibit increased underconfidence with practice. JEP:General,
// 131(2), 147-162. Read in full.

export const UWP = {
  definition:
    'With repeated study-test cycles on the same material, judgements of learning are roughly calibrated (slightly overconfident) on the first cycle and become markedly **under**confident from the second cycle on.',
  illustration:
    'Koriat (1997), Experiment 1: 50 paired associates, 5 s each, a recall prediction after each pair, then a cued-recall test, repeated. Participants were well calibrated on presentation 1 but underconfident on presentation 2, with judgements significantly below recall, t(15) = 6.27, p < .0001.',
  // Koriat, Sheffer & Ma'ayan (2002), across three study-time conditions.
  curve: [
    { pres: 1, jol: 58.32, recall: 52.79, note: 'Overconfident, t(59) = 2.30, p < .05' },
    { pres: 2, jol: 65.09, recall: 75.34, note: 'Underconfident, t(59) = 4.98, p < .0001' },
  ],
  bias: [
    { cond: 'Self-paced', p1: 8.46, p2: -9.4 },
    { cond: 'Other-paced', p1: 3.17, p2: -12.9 },
    { cond: 'Fixed rate', p1: 4.96, p2: -8.45 },
  ],
  related:
    'Over four cycles with related pairs, judgements went 64.75% \u2192 86.42% while recall went 67.31% \u2192 94.64%: the gap opens as learning proceeds, F(3,69) = 24.08, p < .0001.',
  robust: [
    'Feedback or no feedback about the correctness of the previous answer.',
    'Self-paced versus fixed-rate presentation.',
    'Different incentives for correct performance.',
    'Magnitude and direction of associative relationships.',
    'Item-by-item judgements and aggregate judgements for the whole list.',
    'List learning and memory for action events, not only paired associates.',
  ],
  dissociation:
    'Calibration gets worse with practice while **resolution gets better**. The within-subject gamma correlation between judgements and recall rose from .58 on presentation 1 to .67 on presentation 2 in Koriat (1997). Learners become better at ranking which items they know and worse at saying how much they know.',
  theory:
    'Koriat\u2019s cue-utilisation model: judgements draw on intrinsic cues (the inherent difficulty of the item), extrinsic cues (the conditions of learning, including how many times you have seen it) and mnemonic cues (the subjective feeling of fluency). The model holds that learners **underweight extrinsic cues**, and the number of repetitions is precisely an extrinsic cue. As practice proceeds, judgements also shift from intrinsic toward mnemonic cues, which is why resolution improves at the same time.',
  caveats: [
    'The model predicts underconfidence but not the specific increasing pattern; Koriat and colleagues say so themselves and offer no process account of the magnitude.',
    'Hebrew-speaking undergraduates, paired associates, laboratory conditions, small samples.',
    'Later work (Hanczakowski et al., 2013; Zawadzka & Higham, 2015) argues judgements express confidence in future recall rather than a subjective probability, and that part of the effect is additional learning occurring between the judgement and the test.',
    'The effect runs opposite to the overconfidence found in most retrospective confidence research, which is a reason to be careful about carrying either generalisation into a classroom.',
  ],
} as const

// ── Multiple-choice lures ────────────────────────────────────────────────────
// Roediger, H. L., & Marsh, E. J. (2005). The positive and negative consequences of
// multiple-choice testing. JEP:LMC, 31(5), 1155-1159. ABSTRACT ONLY (PubMed 16248758).
// Fazio, L. K., Agarwal, P. K., Marsh, E. J., & Roediger, H. L. (2010). Memorial consequences of
// multiple-choice testing on immediate and delayed tests. Memory & Cognition, 38(4), 407-418.
// ABSTRACT ONLY (PubMed 20516221); the PMC full text was behind a captcha.

export const LURES = {
  abstract2005:
    'Multiple-choice tests are commonly used in educational settings but with unknown effects on students\u2019 knowledge. The authors examined the consequences of taking a multiple-choice test on a later general knowledge test in which students were warned not to guess. A large positive testing effect was obtained: Prior testing of facts aided final cued-recall performance. However, prior testing also had negative consequences. Prior reading of a greater number of multiple-choice lures decreased the positive testing effect and increased production of multiple-choice lures as incorrect answers on the final test. Multiple-choice testing may inadvertently lead to the creation of false knowledge.',
  abstract2010:
    'Multiple-choice testing has both positive and negative consequences for performance on later tests. Prior testing increases the number of questions answered correctly on a later test but also increases the likelihood that questions will be answered with lures from the previous multiple-choice test (Roediger & Marsh, 2005). Prior research has shown that the positive effects of testing persist over a delay, but no one has examined the durability of the negative effects of testing. To address this, subjects took multiple-choice and cued recall tests (on subsets of questions) both immediately and a week after studying. Although delay reduced both the positive and negative testing effects, both still occurred after 1 week, especially if the multiple-choice test had also been delayed. These results are consistent with the argument that recollection underlies both the positive and negative testing effects.',
  mechanism:
    'Both the benefit and the cost are attributed to **recollection**. The learner remembers having encountered the statement; what is harder is remembering whether it was the right one. A lure that was read, considered and rejected has still been processed, and processing is what memory records.',
  doseResponse:
    'The negative effect is dose-dependent: the more lures a learner reads, the smaller the positive testing effect becomes and the more lures they produce as answers later. This is the single most actionable finding — the cost scales with the number of distractors on the paper.',
  feedback:
    'Butler & Roediger (2008) report that feedback enhances the positive effects and reduces the negative effects of multiple-choice testing, increasing correct responses and reducing intrusions on a delayed test.',
  caveats: [
    'Neither primary paper could be read in full for this page. The abstracts above are quoted verbatim from PubMed; no figure appears on this page that is not in them.',
    'The 2005 study warned participants not to guess on the final test, which makes the lure intrusions harder to dismiss as guessing — but it is also not how most classroom tests are taken.',
    'These are general-knowledge facts, not curriculum content taught and tested in a course.',
    'The finding is not an argument against multiple choice. The positive testing effect was large. It is an argument about the **number of plausible distractors** and about **feedback**.',
  ],
} as const

// ── Redundancy ───────────────────────────────────────────────────────────────
// The account and the distinction from expertise reversal are taken from Kalyuga (2007),
// read in full. Chandler & Sweller (1991), the original source of the effect, was NOT obtained.

export const REDUNDANCY = {
  definition:
    'Presenting the same information in two forms, where either alone would be sufficient, harms learning compared with presenting one of them. The second copy is not neutral: reconciling it with the first costs working memory that would otherwise go on learning.',
  versusSplitAttention:
    'Split attention and redundancy give opposite instructions about the same two sources, and the difference is whether either source is intelligible alone. If the diagram cannot be understood without the text, the two must be **integrated** — that is the split-attention effect. If the diagram is intelligible alone, the text must be **removed** — that is the redundancy effect. Integrating redundant text makes things worse, not better.',
  kalyugaDistinction:
    'Kalyuga (2007) separates the two senses carefully. In the narrow redundancy effect the overlap is between two external sources of information. In the expertise reversal effect, external information becomes redundant relative to a particular learner\u2019s internal knowledge structures: "additional cognitive resources are required for cross-referencing overlapping external and internal sources of information rather than only different external sources."',
  evidence:
    'Kalyuga, Chandler & Sweller (1998) ran the cleanest demonstration within a single study: a diagram with embedded text beat a diagram alone for novices (d = 1.67 on the operation test, 1.89 on fault-finding) and **lost** to the diagram alone for the more experienced (d = \u22120.44 and \u22120.88). The same text was support, then clutter, for the same people a few weeks apart.',
  forms: [
    { form: 'Reading your slides aloud', why: 'Identical words in two channels. The learner must check that the spoken and written streams match, which is work that teaches nothing.' },
    { form: 'A diagram with a paragraph restating it', why: 'Only redundant if the diagram is self-explanatory. If it is not, integrate the words into the diagram instead of deleting them.' },
    { form: 'Narrating on-screen text verbatim', why: 'The most reliably harmful case in multimedia research, and the most common in e-learning.' },
    { form: 'Re-explaining a step a class has mastered', why: 'Redundancy relative to internal knowledge — the expertise reversal case rather than the narrow one.' },
  ],
  caveats: [
    'Chandler & Sweller (1991), the founding paper, was not obtained for this page; the effect is reported here as Kalyuga (2007) describes it, which was read in full.',
    'Redundancy is defined relative to a learner, not to a page. The same slide is redundant for one class and not for another.',
    '"Remove the duplicate" collides with the transient information advice to supply a permanent record. The resolution is that a permanent record is only redundant when the learner can already process the transient version in the time available.',
    'The effect concerns *identical* information. Two genuinely complementary representations are dual coding, not redundancy.',
  ],
} as const

// ── Cognitive apprenticeship ─────────────────────────────────────────────────
// Collins, A., Brown, J. S., & Holum, A. (1991). Cognitive apprenticeship: making thinking
// visible. American Educator, 15(3), 6-11, 38-46. Read in full.

export const APPRENTICESHIP = {
  problem:
    'In traditional apprenticeship the work is visible: the apprentice watches the master cut the cloth. In school the work is thinking, and thinking is invisible — to the student, who cannot see how the teacher arrived at the answer, and to the teacher, who cannot see where the student went wrong. Cognitive apprenticeship is the attempt to make those processes visible on both sides.',
  traditional: [
    { name: 'Modelling', body: 'The apprentice observes the master demonstrating parts of the task.' },
    { name: 'Scaffolding', body: 'The support the master gives, ranging from doing almost the whole task to giving occasional hints.' },
    { name: 'Fading', body: 'The gradual removal of that support as the apprentice takes over.' },
    { name: 'Coaching', body: 'The thread running through the whole experience: choosing tasks, hinting, evaluating, diagnosing, working on particular weaknesses. "Coaching is the process of overseeing the student\u2019s learning."' },
  ],
  // The framework table, Collins, Brown & Holum (1991), pp. 14-15, verbatim.
  framework: [
    {
      dim: 'Content',
      gloss: 'types of knowledge required for expertise',
      items: [
        { name: 'Domain knowledge', body: 'subject-matter specific concepts, facts, and procedures' },
        { name: 'Heuristic strategies', body: 'generally applicable techniques for accomplishing tasks' },
        { name: 'Control strategies', body: "general approaches for directing one's solution process" },
        { name: 'Learning strategies', body: 'knowledge about how to learn new concepts, facts, and procedures' },
      ],
    },
    {
      dim: 'Method',
      gloss: 'ways to promote the development of expertise',
      items: [
        { name: 'Modelling', body: 'teacher performs a task so students can observe' },
        { name: 'Coaching', body: 'teacher observes and facilitates while students perform a task' },
        { name: 'Scaffolding', body: 'teacher provides supports to help the student perform a task' },
        { name: 'Articulation', body: 'teacher encourages students to verbalize their knowledge and thinking' },
        { name: 'Reflection', body: 'teacher enables students to compare their performance with others' },
        { name: 'Exploration', body: 'teacher invites students to pose and solve their own problems' },
      ],
    },
    {
      dim: 'Sequencing',
      gloss: 'keys to ordering learning activities',
      items: [
        { name: 'Global before local skills', body: 'focus on conceptualizing the whole task before executing the parts' },
        { name: 'Increasing complexity', body: 'meaningful tasks gradually increasing in difficulty' },
        { name: 'Increasing diversity', body: 'practice in a variety of situations to emphasize broad application' },
      ],
    },
    {
      dim: 'Sociology',
      gloss: 'social characteristics of learning environments',
      items: [
        { name: 'Situated learning', body: 'students learn in the context of working on realistic tasks' },
        { name: 'Community of practice', body: 'communication about different ways to accomplish meaningful tasks' },
        { name: 'Intrinsic motivation', body: 'students set personal goals to seek skills and solutions' },
        { name: 'Cooperation', body: 'students work together to accomplish their goals' },
      ],
    },
  ],
  reciprocal: [
    { setting: 'Individual poor readers (pilot)', before: 15, after: 85, note: 'After about twenty training sessions. Six months later still at 60%, recovering to 85% after a single session.' },
    { setting: 'Groups of two', before: 30, after: 80, note: 'Very little change eight weeks later.' },
    { setting: 'Classroom groups of four to seven', before: 40, after: 80, note: 'Only a slight decline eight weeks later.' },
  ],
  whyItWorks: [
    'It gives students a new conceptual model of the task. Reading stops being decoding and becomes questioning, summarising, predicting and clarifying — strategies "in the service of a larger purpose".',
    'The teacher models in a shared problem context: students know they will shortly do the same task, so they listen differently, and afterwards they can compare their own attempt with the model and reflect on the difference.',
    'Scaffolding gives students as much support as they need to carry out the task, but no more, and fading slowly builds the belief that they can do it unsupported.',
  ],
  floundering:
    'Schoenfeld deliberately invited students to bring problems hard enough that he would visibly fail at them. "Textbook solutions and classroom demonstrations generally illustrate only the successful solution path, not the search space that contains all of the dead-end attempts." Watching an expert thrash tells students that thrashing "is neither unique to them nor a sign of incompetence."',
  caveats: [
    'The 1991 article is a **theoretical synthesis with worked illustrations**, not a trial of cognitive apprenticeship as a package. The dramatic numbers belong to reciprocal teaching, Scardamalia and Bereiter\u2019s procedural facilitation, and Schoenfeld\u2019s problem-solving course — three specific programmes, each evaluated separately.',
    'The reciprocal-teaching figures are percentage-correct on comprehension questions in small studies, reported in a practitioner magazine. They are not effect sizes and the pilot had individual students.',
    'The sixteen components are a design vocabulary, not a sequence or a checklist with evidence behind each cell.',
    'Articulation, reflection and exploration are the three components teachers most often drop, and they are the three that distinguish this from ordinary modelling and practice.',
  ],
} as const
