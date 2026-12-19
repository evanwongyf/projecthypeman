import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'In 1979 two researchers in Colorado asked seventy-two students to knock down barriers with a tennis ball. Half practised one pattern at a time until it was smooth; half had the three patterns thrown at them in a jumbled order. The blocked group looked far better — faster, with less than half as many errors. Ten minutes later, and again ten days later, the jumbled group beat them. That reversal is the contextual interference effect, and it is the parent of everything now taught under the name of interleaving. It is also one of the most honestly contested findings in the field: forty-five years on, four meta-analyses disagree about whether it survives outside a laboratory.',
  nutshell: [
    'Practising several skills in a **jumbled order** makes the practice session look worse and the later test look better than practising them one block at a time.',
    'Shea and Morgan (1979): blocked **1.32 s** against random **1.69 s** during practice, then blocked **1.73 s** against random **1.31 s** at retention. A clean crossover.',
    'Battig\u2019s explanation: a jumbled order forces **multiple and variable processing strategies**, and the plan has to be rebuilt on every trial rather than reused.',
    'It is **strong in the laboratory and weak or absent in the field**. Every meta-analysis since 2004 has found this.',
    'It is **absent in children and adolescents** in every analysis ever run. Brady (2004): adults d = 0.50, high-school youth d = 0.10, children d = 0.09.',
    'The effect **reverses for novices and for very complex tasks** — the same pattern as expertise reversal.',
    'The practical question is not "blocked or random" but **when in a unit the switch rate should rise** — and almost no study has tested that.',
  ],
  sections: [
    {
      id: 'history',
      title: 'Where it came from',
      lead: 'Not from sport, and not from education. From verbal learning.',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: '1966 and 1972 — Battig, in a word-list lab',
              body: 'William Battig was studying **intratask interference** in paired-associate learning. He kept finding the same awkward thing: conditions that produced more errors and slower learning during the session produced better retention afterwards. In 1972 he published this as "intratask interference as a source of facilitation in transfer and retention".',
            },
            {
              title: '1978 — Battig generalises it',
              body: 'In a chapter for a levels-of-processing volume, Battig widened "intratask" to **contextual interference**: interference arising from anything that changes across trials, inside or outside the task. His claim was that such change forces the learner to use *multiple and variable processing strategies* rather than one reusable routine, and that this both deepens the trace and loosens its dependence on the original context.',
            },
            {
              title: '1979 — Shea and Morgan take it to motor skill',
              body: 'John Shea and Robyn Morgan built the barrier knock-down apparatus specifically to test Battig\u2019s claim in a motor domain, with his advice on the design. They called it "the first strong test of Battig\u2019s conceptualization in motor skills", because earlier practice-order studies had confounded the number of tasks with the number of trials.',
            },
            {
              title: 'The 1980s and 1990s — it becomes doctrine',
              body: 'The finding was taken up by motor-learning textbooks, then by coaching, then by medical and surgical training, and finally — through Robert Bjork\u2019s framing of **desirable difficulties** — by education, where it is better known as interleaving.',
            },
            {
              title: '2004 onwards — the meta-analyses arrive',
              body: 'Brady\u2019s meta-analysis found the effect was real but concentrated in laboratory studies with adults. Two decades later the argument has sharpened rather than settled: Ammar and colleagues (2023) titled their sports review "the myth of contextual interference", and Czyż and colleagues answered with two meta-analyses of their own.',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Interference, not interleaving',
          text: 'The original concept is about *interference* — the disruption caused by change between trials. Interleaving is one way of creating it. Varying the context, the equipment, the room or the examples creates it too. Collapsing the idea into "alternate between topics" loses most of what Battig meant.',
        },
      ],
    },
    {
      id: 'the-study',
      title: 'The experiment, in detail',
      lead: 'Worth knowing properly, because almost every secondary account of it is missing the part that matters.',
      blocks: [
        { t: 'practice-lab', viz: 'ci-crossover' },
        {
          t: 'terms',
          items: [
            { term: 'The task', def: 'Six freely moveable barriers on a table. On a coloured light, the participant released a start button, grabbed a tennis ball, knocked three specified barriers down in a prescribed order, and dropped the ball in a second hole. Each pattern had its own colour and its own diagram.' },
            { term: 'The manipulation', def: '54 acquisition trials in three sets of 18. The blocked group finished all trials on one pattern before meeting the next. The random group got all three patterns inside every set of 18, with never more than two consecutive trials on the same one.' },
            { term: 'The test', def: '18 retention trials after 10 minutes or 10 days — half of them in a blocked sequence, half random, counterbalanced. Then three trials each on two transfer tasks: one of the same complexity, one with five barriers instead of three.' },
            { term: 'The measure', def: 'Total time from the light to the ball in the hole, decomposed into reaction time and movement time, plus a count of trials performed in the wrong order.' },
          ],
        },
        {
          t: 'table',
          caption: 'Group means in seconds, collapsed over sex and task. Every F below is significant at p < .05.',
          head: ['Phase', 'Blocked', 'Random', 'F'],
          rows: [
            ['Acquisition — total time', '1.32', '1.69', 'F(1, 68) = 45.61'],
            ['Acquisition — reaction time', '0.19', '0.38', 'F(1, 68) = 89.81'],
            ['Acquisition — error trials', '4.42', '9.13', 'F(1, 68) = 23.75'],
            ['Retention — total time', '1.73', '1.31', 'F(1, 64) = 49.97'],
            ['Retention — reaction time', '0.41', '0.23', 'F(1, 64) = 26.91'],
            ['Retention — error trials', '4.33', '2.10', 'F(1, 68) = 12.85'],
            ['Transfer — simple task', '1.42', '1.33', 'group F(1, 64) = 6.93'],
            ['Transfer — complex task', '2.04', '1.84', 'group F(1, 64) = 6.93'],
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The detail everyone drops',
          text: 'Retention was tested under both sequences. Every pairwise comparison was significant **except** blocked-blocked against random-random. In other words, when the test matched the practice, the two groups were statistically indistinguishable. The whole effect sits in the mismatched conditions — and the condition that collapsed was blocked-practised, random-tested.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What that means', body: 'The finding is not "random practice builds a stronger memory". It is "random practice builds a memory that does not depend on the practice context". Battig predicted exactly that, and it is why the authors read the result as support for him rather than for Schmidt\u2019s schema theory.', tag: 'interpretation' },
            { title: 'No forgetting at all', body: 'Ten minutes and ten days gave identical performance (F < 1). The authors explain this frankly: the pattern diagrams stayed visible on the apparatus throughout, so nothing had to be recalled. This is a study about *execution*, not about remembering.', tag: 'limitation' },
            { title: 'The reaction-time signature', body: 'The clearest single number is reaction time. Blocked practice made it faster during acquisition (0.19 vs 0.38) and slower at retention (0.41 vs 0.23) — the blocked group had been preplanning the movement before the light came on, and that preplanning did not survive.', tag: 'mechanism' },
            { title: 'The transfer asymmetry', body: 'The random group was ahead on both transfer tasks, and further ahead on the harder one. For total time the interaction just missed significance; for reaction time it reached it.', tag: 'transfer' },
          ],
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'Why it would work',
      lead: 'Two accounts, both still live, and they make different predictions.',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'Elaboration (Shea & Morgan, after Battig)',
              body: 'Holding three tasks in working memory at once invites comparison between them. The learner notices what the patterns share and where they differ, and encodes each one in relation to the others. The result is a richer, more distinctive representation — and a *multi-dimensional* one, which is why it transfers.',
              tag: 'inter-task',
            },
            {
              title: 'Action-plan reconstruction (Lee & Magill)',
              body: 'Under a random order the plan for a task is forgotten between trials and must be rebuilt from scratch each time. Rebuilding is the practice that matters. Under a blocked order the plan is simply held and reused, so the rebuilding is never practised — which is precisely what the test later demands.',
              tag: 'intra-task',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Why the distinction is not academic',
          text: 'If elaboration is the mechanism, the tasks must be **similar enough to compare** — interleaving unrelated topics should do nothing. If reconstruction is the mechanism, similarity is irrelevant and what matters is only that enough time passes for the plan to decay. Design your interleaving differently depending on which you believe, and watch which one your pupils\u2019 results support.',
        },
        {
          t: 'quote',
          text: 'In the present experiment, performance in the high contextual interference condition was more difficult than in the low contextual interference condition, and the random group was forced to use multiple processing strategies to optimize its performance during acquisition, whereas no such multiple processing was necessary for the blocked group.',
          by: 'Shea & Morgan (1979), p. 186',
        },
      ],
    },
    {
      id: 'evidence',
      title: 'Does it survive outside the laboratory?',
      lead: 'Four meta-analyses, twenty years apart, agreeing on the moderators and disagreeing on the headline.',
      blocks: [
        { t: 'practice-lab', viz: 'ci-forest' },
        {
          t: 'table',
          caption: 'The four quantitative syntheses. Brady reports Cohen\u2019s d; the others report Hedges\u2019 g from three-level mixed models.',
          head: ['Study', 'Scope', 'Headline', 'The finding that matters more'],
          rows: [
            ['Brady (2004)', '139 effect sizes, 137 analysed', 'd = 0.38 overall', 'Laboratory 0.57 vs applied 0.19 (F = 24.57); adults 0.50 vs children 0.09'],
            ['Ammar et al. (2023)', 'Sport settings only', 'SMD = 0.243, not significant', 'Titled "the myth of contextual interference"'],
            ['Czyż et al. (2024), retention', '54 studies', 'g = 0.63 (0.33–0.93)', 'Falls to 0.43 once the authors\u2019 own outliers go; applied subgroup 0.23, ns'],
            ['Czyż et al. (2024), transfer', '34 studies, 86 effect sizes, 1,421 people', 'g = 0.55 (0.25–0.86)', 'Falls to 0.40 without outliers; under-18s g = 0.12, ns'],
          ],
        },
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'The age boundary is the strongest result', body: 'Brady 2004: children d = 0.09, high-school youth d = 0.10, adults d = 0.50. Czyż 2024 transfer: under-18s g = 0.12 (ns), adults 0.54, over-60s 1.28. Three independent analyses, twenty years apart, same answer.', tag: 'robust' },
            { title: 'The setting boundary is nearly as strong', body: 'Laboratory g = 0.75 for transfer, applied g = 0.37 and not significant — and after the authors\u2019 own sensitivity analysis, 0.11. For retention the applied subgroup turns slightly negative, favouring blocked practice.', tag: 'robust' },
            { title: 'The headline is the weak part', body: 'Pooled values move by a third when a handful of outliers are removed, heterogeneity sits at I² = 86–90%, and neither Czyż paper would run a publication-bias test because of it.', tag: 'fragile' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Read the quality appraisal',
          text: 'Of the 34 studies in the transfer meta-analysis, **none** was rated methodologically strong. Two were moderate. Twenty-six were weak on selection bias and thirty on withdrawals. The authors state plainly that following the quality tool as designed would have left them with two papers, and that they included the rest anyway. That is an honest disclosure and it should change how much weight the pooled number carries.',
        },
        {
          t: 'dodont',
          do: [
            'Treat the moderators as the finding: adults, laboratory-like tasks, moderate complexity.',
            'Expect the practice session to look worse. If it does not, you probably have not created any interference.',
            'Test after a delay and in a changed context, or you will not see the effect at all.',
            'Read Ammar et al. and Czyż et al. side by side — the disagreement is the state of the field.',
          ],
          dont: [
            'Quote "interleaving works, d = 0.4" at a staff meeting without the age and setting qualifiers.',
            'Assume a finding from a key-press task in a laboratory tells you about learning quadratics.',
            'Interleave a topic a class has not yet learned at all — that is not desirable difficulty, it is just difficulty.',
            'Treat blocked practice as a mistake. It is the right schedule while something is being acquired.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'The honest objections',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'It may be a laboratory artefact', body: 'The suggestion is old — Al-Mustafa made it in 1989 and Brady quotes it. Laboratory tasks are simple, novel, and performed under controlled conditions. Real skills are complex and already partly learned, and under complexity the extra load of a random order may simply exceed what the learner can carry.', tag: 'the strongest objection' },
            { title: 'It reverses for novices', body: 'A learner who has no plan to reconstruct cannot benefit from reconstructing it. This is the expertise-reversal pattern, and it is the likeliest explanation for the near-zero effects in children — who are, on these tasks, novices by definition.', tag: 'boundary condition' },
            { title: 'Switch rate is a bad proxy', body: 'A fixed serial cycle — A B C, A B C — switches on every trial and is perfectly predictable, so nothing has to be reconstructed. Lage and colleagues separated serial from random practice precisely because the two do not behave alike, and many "interleaved" classroom designs are serial.', tag: 'measurement' },
            { title: 'The outcome measures are soft', body: 'Across the 34 transfer studies the dependent variable was variously metres, seconds, percentages and scores, on tasks from laparoscopic surgery to the Pawlata roll. Pooling those into one standardised number is defensible, but it is also where most of the I² = 86% comes from.', tag: 'synthesis' },
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Blocked practice is bad teaching"',
          text: 'Nothing in this literature says that. Shea and Morgan\u2019s blocked group acquired the skill faster and with half the errors, and their own closing advice was that instructors should be willing to teach several skills per session **at the risk of seeing little progress during early acquisition trials**. The question is where in a unit to pay that cost, not whether blocked practice is legitimate.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Using it',
      lead: 'Where the evidence is weakest is exactly where teachers have to decide something.',
      blocks: [
        { t: 'practice-lab', viz: 'ci-schedule' },
        {
          t: 'levels',
          items: [
            { name: 'Acquisition', body: 'Blocked. The learner needs a plan before there is anything to reconstruct. Keep it short — long enough to execute the thing correctly twice, not long enough to feel fluent.', verbs: ['demonstrate', 'copy', 'repeat'] },
            { name: 'Consolidation', body: 'Start switching. Two or three related skills, alternating unpredictably. Expect accuracy to drop and say so out loud, because the group will read the drop as failure otherwise.', verbs: ['alternate', 'compare', 'discriminate'] },
            { name: 'Retention', body: 'Full random order, across a wider set, with days between exposures so the plan genuinely decays. This is where interleaving and spacing stop being separable.', verbs: ['select', 'retrieve', 'rebuild'] },
            { name: 'Transfer', body: 'Change the context as well as the order: new equipment, new room, new question stems, a problem with no label on it. Shea and Morgan\u2019s effect lived entirely in the changed-context conditions.', verbs: ['apply', 'adapt', 'generalise'] },
          ],
        },
        {
          t: 'example',
          title: 'What it looks like in three subjects',
          lines: [
            { label: 'Maths', text: 'Teach the method for each of three equation types blocked. Then a mixed set where the pupil must first decide *which* type it is — that decision is the skill the blocked set never asked for.' },
            { label: 'PE', text: 'Teach the overhead clear, the drop and the smash separately. Then feed them in an unpredictable order. Accuracy will fall for a fortnight. Tell the squad this before it happens.' },
            { label: 'Languages', text: 'Drill the perfect tense. Then mix it with tenses already learned, so that choosing the tense is part of the task. Do not mix in a tense that has not been taught.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Is the skill actually acquired? If not, block it.',
            'Are the tasks similar enough to be confused with each other? If not, you have variety, not interference.',
            'Is the order unpredictable, or is it a fixed cycle the pupils can read off?',
            'Have you warned the class that the session will feel worse? Not warning them is the commonest way this fails.',
            'Does your assessment come after a delay and in a changed context? If not, it will favour blocked practice.',
            'Are these pupils adults? If not, hold the effect size very loosely.',
          ],
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The one thing the research does say clearly',
          text: 'Performance during practice is a poor guide to learning. That claim does not depend on any contested pooled effect size — it falls straight out of the crossover in Shea and Morgan\u2019s own table, and it is the single most useful thing a teacher can take from this literature.',
        },
      ],
    },
  ],
  sources: [
    'Shea, J. B., & Morgan, R. L. (1979). Contextual interference effects on the acquisition, retention, and transfer of a motor skill. Journal of Experimental Psychology: Human Learning and Memory, 5(2), 179–187. Read in full for this page.',
    'Battig, W. F. (1972). Intratask interference as a source of facilitation in transfer and retention. In Thompson & Voss (Eds.), Topics in Learning and Performance.',
    'Battig, W. F. (1978). The flexibility of human memory. In Cermak & Craik (Eds.), Levels of Processing and Human Memory.',
    'Brady, F. (2004). Contextual interference: a meta-analytic study. Perceptual and Motor Skills, 99(1), 116–126. Read in full for this page.',
    'Czyż, S. H., Wójcik, A. M., & Solarská, P. (2024). The effect of contextual interference on transfer in motor learning. Frontiers in Psychology, 15, 1377122. Read in full for this page.',
    'Czyż, S. H., et al. (2024). High contextual interference improves retention in motor learning: systematic review and meta-analysis. Scientific Reports, 14, 65753. Read in full for this page.',
    'Ammar, A., et al. (2023). The myth of contextual interference learning benefit in sports practice: a systematic review and meta-analysis. Educational Research Review.',
  ],
  related: [
    'teaching/techniques/learning-strategies/interleaving',
    'teaching/techniques/learning-strategies/spaced-practice',
    'teaching/theories/desirable-difficulties',
    'teaching/theories/expertise',
    'teaching/theories/transfer-appropriate-processing',
    'teaching/theories/deliberate-practice',
  ],
}

export default guide
