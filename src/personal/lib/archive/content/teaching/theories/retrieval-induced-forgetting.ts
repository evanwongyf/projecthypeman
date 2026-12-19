import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Retrieval practice is the best-evidenced study technique there is, and this is the finding that complicates it. Anderson, Bjork and Bjork (1994) showed that retrieving some items from a category makes the *other* items in that category harder to recall later — harder than if the category had never been practised at all. Thirty years and several hundred experiments later the effect is solid, modest, and hedged with conditions that matter more than the headline.',
  nutshell: [
    'Practising some items from a set **actively impairs** the unpractised items from the same set.',
    'The paradigm has three phases and three item types: **Rp+** (practised), **Rp&minus;** (unpractised, same category), **Nrp** (untouched baseline). The effect is Nrp minus Rp&minus;.',
    'Meta-analytically the effect is **g = 0.35**, 95% CI [0.32, 0.38], across 512 samples — small to moderate, and extremely robust (fail-safe N = 56,111).',
    'In raw terms the average cost is **8.5 percentage points** of recall; **4.5 points** once the test design is cleaned up.',
    '**Restudying does not produce it** (g = 0.07, not significant). It takes retrieval. That is the strongest evidence for an inhibition account.',
    '**Integration protects you.** With well-integrated text the effect disappears entirely (g = 0.01).',
  ],
  sections: [
    {
      id: 'paradigm',
      title: 'The three phases',
      lead: 'Step through the design. The surprise is only in phase three.',
      blocks: [
        { t: 'mem-lab', viz: 'rif-paradigm' },
        {
          t: 'p',
          text: 'The logic is tight because Nrp items are the control: they come from categories that were never touched after study, so any difference between them and Rp&minus; items cannot be explained by time, fatigue or the study phase. Something about *practising their neighbours* made them worse.',
        },
        {
          t: 'terms',
          items: [
            { term: 'Rp+', def: 'Practised items from a practised category. Better recalled, as expected.' },
            { term: 'Rp−', def: 'Unpractised items from a practised category. The items of interest.' },
            { term: 'Nrp', def: 'Items from categories that received no retrieval practice. The baseline.' },
            { term: 'Output interference', def: 'Forgetting produced at the moment of test, because strengthened Rp+ items get recalled first and interfere with the Rp− items that follow. Not the same thing as inhibition during practice — and the single most important methodological distinction in this literature.' },
            { term: 'Cue independence', def: 'Testing Rp− items with a cue unrelated to the practised category. If forgetting survives a change of cue, the item itself is suppressed rather than merely hard to reach by one route.' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'What the meta-analysis found',
      lead: 'Murayama, Miyatsu, Buchli and Storm (2014) pooled 512 samples. Tap any row for its statistics.',
      blocks: [
        { t: 'mem-lab', viz: 'rif-moderators' },
        {
          t: 'p',
          text: 'Three rows deserve attention before any of the others. **Output interference**: studies that failed to control it reported effects more than twice the size (g = 0.50 against g = 0.22, Q(1) = 77.0, p &lt; .01). A large part of the published effect is therefore produced at the test, not during practice — although a robust effect survives the control. **Restudy**: replacing retrieval practice with restudying produces nothing (g = 0.07, CI [&minus;0.03, 0.17]), which is the retrieval-specificity result the inhibition account rests on. **Integration**: with text organised in an integrated way the effect is gone (g = 0.01), while the same material disorganised produces g = 0.25.',
        },
        {
          t: 'table',
          head: ['Theoretical property', 'What inhibition predicts', 'What the meta-analysis found'],
          rows: [
            ['Retrieval specificity', 'Only retrieval causes it; restudy should not', 'Supported. Restudy g = 0.07, ns, with zero heterogeneity (I² = 0.0%)'],
            ['Cue independence', 'Forgetting should survive a change of cue', 'Partly. Cue-independent paradigms give g = 0.16, significant but significantly smaller, Q(1) = 18.1, p < .01'],
            ['Strength independence', 'How much Rp+ gains should not predict how much Rp− loses', 'Supported once output interference is controlled: B = 0.02, CI [−0.12, 0.16]. Uncontrolled, B = 0.16'],
            ['Durability', 'Should persist over a delay', 'Supported once text materials are set aside: ≥24 h, g = 0.40, as large as no delay'],
            ['Interference dependence', 'Strong competitors should be hit hardest', 'Mixed; the authors report this as among the challenges remaining'],
          ],
          caption: 'All figures from Murayama et al. (2014).',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'The delay result is a lesson in reading meta-analyses',
          text: 'Taken at face value, samples tested 24 hours or more later show g = 0.09, CI [−0.07, 0.25] — nothing. The authors noticed that 45% of those samples used text materials, which have their own problem. Excluding text, the delayed effect is g = 0.40, as large as the immediate one. The headline "RIF disappears after a day" is widely repeated and is an artefact of which studies happened to use delays.',
        },
      ],
    },
    {
      id: 'accounts',
      title: 'What causes it',
      blocks: [
        {
          t: 'cards',
          items: [
            { title: 'Inhibition', body: 'Retrieving a target requires suppressing its competitors, and that suppression persists. Predicts retrieval specificity, cue independence and strength independence — three properties the meta-analysis largely, though not entirely, supports.', tag: 'Anderson' },
            { title: 'Interference / blocking', body: 'Strengthened Rp+ items simply block access to Rp− items at test. Predicts that forgetting should scale with Rp+ strengthening and should not survive a cue change.', tag: 'competition' },
            { title: 'Context change', body: 'Retrieval practice shifts the mental context, so the final test is a worse contextual match for the unpractised items. Predicts sensitivity to how the test is cued rather than to retrieval itself.', tag: 'Jonker & MacLeod' },
            { title: 'Output interference', body: 'Not a theory of RIF so much as a competing explanation of the measurement. Operates entirely at test and, on this evidence, accounts for roughly half of the published effect.', tag: 'method' },
          ],
          cols: 2,
        },
        {
          t: 'p',
          text: 'The authors&rsquo; own summary is that the moderator analyses &ldquo;largely supported inhibition-based theories of RIF, but at the same time posed some challenges&rdquo;. The category-retrieval result is one such challenge: retrieving a category name from an exemplar produced g = 0.37, but with large and unexplained heterogeneity (I² = 73.9%) — some labs find it, others do not, and controlling output interference does not account for the split.',
        },
      ],
    },
    {
      id: 'teaching',
      title: 'What a teacher does with this',
      blocks: [
        {
          t: 'p',
          text: 'The temptation is to conclude that retrieval practice is dangerous. That conclusion does not follow. The benefit to Rp+ items is larger and more reliable than the cost to Rp&minus; items, and the cost falls on material that could have been practised and was not. The useful reading is narrower: **partial retrieval practice redistributes memory, it does not only add to it**.',
        },
        {
          t: 'steps',
          items: [
            { title: 'Practise categories, not samples of categories', body: 'A quiz covering four of the eight key terms leaves the other four worse off than no quiz. If you cannot cover the set, cover a complete sub-set and say so.' },
            { title: 'Rotate what gets tested', body: 'The cost attaches to whatever was left out this time. Over a term, vary which items are practised so that nothing is permanently in the Rp− role.' },
            { title: 'Integrate before you test', body: 'The clearest protective factor in the data. Material organised so the items support one another shows no effect at all; the same material scrambled shows a real one. Integration is a teaching act performed before the quiz, not after.' },
            { title: 'Control output interference in your own assessments', body: 'If a test lets students answer in any order, the strong items come out first and depress the rest. Item-specific cues, or a fixed order, remove that — and remove roughly half the damage.' },
            { title: 'Treat it as a reason to be systematic, not a reason to stop', body: 'Dropping retrieval practice to avoid an effect of g = 0.22 would forfeit one of the largest effects in the literature. The finding argues for coverage, not abstinence.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Where this gets uncomfortable',
          text: 'The same mechanism has been studied in eyewitness memory and in how talking about part of an event shapes what the rest of a group remembers. A revision class that asks about three of five causes of a war is doing something to the other two. That is a real effect with a small effect size — worth designing around, not worth alarm.',
        },
        { t: 'p', text: 'The case for retrieval practice itself is in [Desirable difficulties](@teaching/theories/desirable-difficulties) and [Memory](@teaching/theories/memory).' },
      ],
    },
  ],
  sources: [
    'Anderson, M. C., Bjork, R. A. & Bjork, E. L. (1994). Remembering can cause forgetting: retrieval dynamics in long-term memory. Journal of Experimental Psychology: Learning, Memory, and Cognition, 20(5), 1063–1087.',
    'Murayama, K., Miyatsu, T., Buchli, D. & Storm, B. C. (2014). Forgetting as a consequence of retrieval: a meta-analytic review of retrieval-induced forgetting. Psychological Bulletin, 140(5), 1383–1409.',
    'Anderson, M. C. & McCulloch, K. C. (1999). Integration as a general boundary condition on retrieval-induced forgetting. Journal of Experimental Psychology: Learning, Memory, and Cognition, 25, 608–629.',
    'Chan, J. C. K. (2009). When does retrieval induce forgetting and when does it induce facilitation? Journal of Memory and Language, 61, 153–170.',
    'Jonker, T. R. & MacLeod, C. M. (2012). Retrieval-induced forgetting: testing the competition assumption of inhibition theory.',
  ],
  related: ['teaching/theories/desirable-difficulties', 'teaching/theories/memory', 'teaching/theories/fan-effect'],
}

export default guide
