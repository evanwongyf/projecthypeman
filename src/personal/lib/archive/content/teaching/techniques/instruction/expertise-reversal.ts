import type { Guide } from '../../../../guide'
import { REVERSAL } from '../../../../../teaching/mind'

const guide: Guide = {
  intro:
    'Almost every piece of instructional advice carries a silent clause: *for a learner who does not yet know this*. Worked examples beat problem solving, diagrams with labels beat diagrams alone, step-by-step guidance beats discovery — and each of those findings flips sign once the learner knows enough. Slava Kalyuga assembled the evidence for that flip in 2007 and named it the expertise reversal effect. It is the single most important qualifier on the rest of the instructional-design literature, and the one most often left off.',
  nutshell: [
    'A technique that helps a beginner can **harm** someone who already knows the material.',
    'The reason is redundancy: the guidance duplicates knowledge the learner already holds, and reconciling the two costs working memory.',
    'Across twenty published comparisons the effect size typically goes from about **+1.5 for novices to about −0.5** for more knowledgeable learners of the same material.',
    'The practical problem is not knowing the effect exists. It is knowing, mid-lesson, which side of the reversal a particular pupil is on.',
    'Rapid diagnostics solve that: a four-second question about the *first step* of a problem correlates with a full knowledge test at up to **.92**.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      lead: 'One definition, and the mechanism behind it.',
      blocks: [
        { t: 'quote', text: REVERSAL.definition, by: 'Kalyuga (2007), Educational Psychology Review' },
        { t: 'p', text: REVERSAL.mechanism },
        {
          t: 'callout',
          tone: 'note',
          title: 'A narrow sense of "expert"',
          text:
            'Kalyuga means task-specific fluency in a particular class of problems, not professional expertise. On this definition a preschooler can be an expert at paper folding and a second-year undergraduate a novice at kinematics. The table below is about people who have practised one narrow thing for a few weeks — not about subject specialists.',
        },
      ],
    },
    {
      id: 'the-evidence',
      title: 'Twenty comparisons, one direction',
      lead: 'Table 1 of Kalyuga (2007), plotted and then printed.',
      blocks: [
        { t: 'mind-lab', viz: 'reversal-slopes' },
        {
          t: 'table',
          caption: 'Table 1 of Kalyuga (2007), pp. 516-517. Effect sizes and sample sizes exactly as printed. Positive favours the supported format.',
          head: ['Family', 'Study', 'Comparison', 'Novice d', 'Expert d', 'Diff', 'n'],
          rows: REVERSAL.table.map((r) => [r.group, r.source, r.cond, String(r.nov), String(r.exp), String(r.diff), `${r.nNov}/${r.nExp}`]),
        },
        {
          t: 'p',
          text:
            'Read the table as a pattern rather than as twenty results. Several rows have eight to seventeen participants per cell, and no individual effect size from those rows is worth quoting. What carries the argument is that five independent families of effect — worked examples, split attention, dual modality, redundant diagrams and imagination — all turn over in the same place.',
        },
      ],
    },
    {
      id: 'the-five-families',
      title: 'Which pieces of advice reverse',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Worked examples', tag: 'reverses', body: 'Study a solved problem rather than solve one. A large advantage for beginners; for the practised learner, reading a solution they could have produced is slower and less effective than producing it. This is the **worked-example effect** and its own expiry date.' },
            { title: 'Split attention', tag: 'reverses', body: 'Integrate the labels into the diagram rather than listing them beside it. Integration helps when the diagram is unintelligible alone, and becomes clutter once the learner can read the diagram unaided.' },
            { title: 'Dual modality', tag: 'reverses', body: 'Narrate the diagram rather than captioning it. Audio plus visual beats visual alone for novices; for the knowledgeable learner the narration is a second copy of what they already see.' },
            { title: 'Redundant text', tag: 'reverses', body: 'Kalyuga, Chandler & Sweller (1998): embedded text beat a bare diagram at d = 1.89 for novices and lost at d = −0.88 for the same people weeks later. The clearest single demonstration in the set.' },
            { title: 'Imagination', tag: 'reverses', body: 'Ask the learner to imagine the procedure rather than study it. You can only imagine what you have schemas for; for a beginner the instruction is empty, for the practised learner it is strong.' },
            { title: 'Guidance generally', tag: 'reverses', body: 'The general form. Each increment of external guidance is useful exactly until the learner holds the equivalent internally, and is overhead thereafter.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The honest version of the claim',
          text:
            'This is an interaction, and interactions need more statistical power than main effects. The evidence for the *direction* is strong and replicated. The evidence for the *size* in any particular classroom is thin.',
        },
      ],
    },
    {
      id: 'diagnosis',
      title: 'Finding out where a learner is, in the time you have',
      lead: 'The part of Kalyuga\u2019s paper that is actually usable on a Tuesday.',
      blocks: [
        { t: 'p', text: REVERSAL.rapid.firstStep },
        { t: 'p', text: REVERSAL.rapid.firstStepValidation },
        { t: 'p', text: REVERSAL.rapid.verification },
        { t: 'mind-lab', viz: 'reversal-rapid' },
        {
          t: 'steps',
          items: [
            { title: 'Pose the task, not the answer', body: 'Put a problem on the board. Give it four to six seconds — deliberately too little time to solve it.' },
            { title: 'Ask for the first move only', body: '"Write down the first thing you would do." Not the answer, not the method, the first step.' },
            { title: 'Read the level off the step', body: 'A beginner names a low-level manipulation. Someone further on names a step that has already absorbed two or three of those. The step is the index.' },
            { title: 'Split the room on it', body: 'Those naming low-level steps get the worked example. Those naming compressed steps get the problem. This is the adaptive condition that produced d = 0.46 in Kalyuga & Sweller (2004).' },
            { title: 'Re-test rather than assume', body: 'The whole point of the effect is that the right answer changes within a unit. A diagnosis from three weeks ago is a diagnosis of a different learner.' },
          ],
        },
      ],
    },
    {
      id: 'in-the-classroom',
      title: 'What it changes in practice',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Plan the **fading** of support into the sequence from the start, rather than deciding later whether to remove it.',
            'Give the worked example first and the problem second within the same lesson, so the transition happens inside one sitting.',
            'Use completion problems — a partly worked solution with the last steps missing — as the middle rung. They are the cheapest way to fade.',
            'Treat your strongest pupils as a separate instructional problem, not as the class finishing early.',
            'Re-diagnose at the start of each new sub-topic. Expertise is domain-narrow, so it does not transfer across the unit.',
          ],
          dont: [
            'Do not run the same scaffolded resource for the whole class for the whole unit because it worked in week one.',
            'Do not read "guidance harms experts" as support for discovery learning with novices. The effect says the opposite at the novice end, strongly.',
            'Do not infer level from confidence, from speed of hand-raising, or from last term\u2019s grade.',
            'Do not add extension tasks *on top of* the scaffolded material for stronger pupils. The scaffold is the thing that needs removing.',
            'Do not quote a single row of Table 1 as an effect size. Several have n = 8.',
          ],
        },
        {
          t: 'example',
          title: 'A worked case: simultaneous equations over three lessons',
          lines: [
            { label: 'Lesson 1', text: 'Fully worked examples projected with every line of algebra shown and narrated. Pupils annotate rather than solve. Diagram and text integrated.' },
            { label: 'Diagnostic', text: 'Four-second first-step probe: "3x + 2y = 12, x − y = 1. First move?" Answers split into "label the equations" / "multiply the second by 2" / "subtract".' },
            { label: 'Lesson 2', text: 'The "label the equations" group gets completion problems with the first two lines given. The "subtract" group gets bare problems and no scaffold at all — removing it is the intervention.' },
            { label: 'Lesson 3', text: 'The second group now meets a three-equation system; the first group meets the bare two-equation problems the second group had. Same destination, offset by one rung.' },
            { label: 'What would have gone wrong', text: 'Giving the whole class the annotated worked examples for all three lessons would have cost the second group roughly the d = −0.88 in row one of the table.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...REVERSAL.caveats] },
        {
          t: 'p',
          text:
            'A further limitation worth naming: the effect is defined within cognitive load theory, and cognitive load theory has been criticised for the circularity of inferring load from the performance it is meant to explain. The expertise reversal effect is partly insulated from that charge because it makes a directional prediction that was confirmed, but the measurement of load itself still mostly rests on subjective rating scales.',
        },
      ],
    },
    {
      id: 'simply',
      title: 'Put simply',
      blocks: [
        {
          t: 'callout',
          tone: 'tip',
          title: 'One sentence',
          text:
            'Help is only help while it is still needed; after that it is something extra to read. The hard part is not believing that, it is knowing when the moment arrives for each pupil — and a four-second question about the first step turns out to tell you.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/instruction/worked-examples', note: 'The effect that reverses first and most clearly' },
            { path: 'teaching/theories/cognitive-load', note: 'The theory the prediction came out of' },
            { path: 'teaching/techniques/instruction/redundancy-effect', note: 'The narrow version: two external sources' },
            { path: 'teaching/theories/expertise', note: 'What is actually changing in the learner' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Kalyuga, S. (2007). Expertise reversal effect and its implications for learner-tailored instruction. Educational Psychology Review, 19, 509-539. — read in full; Table 1 reproduced above.',
    'Kalyuga, S., Chandler, P., & Sweller, J. (1998). Levels of expertise and instructional design. Human Factors, 40, 1-17. — as reported in Kalyuga (2007).',
    'Kalyuga, S., & Sweller, J. (2004). Measuring knowledge to optimize cognitive load factors during instruction. Journal of Educational Psychology, 96, 558-568. — as reported in Kalyuga (2007).',
    'Sweller, J., Ayres, P., & Kalyuga, S. (2011). Cognitive Load Theory. Springer. — background.',
  ],
  related: [
    'teaching/techniques/instruction/worked-examples',
    'teaching/theories/cognitive-load',
    'teaching/techniques/instruction/redundancy-effect',
    'teaching/techniques/instruction/transient-information',
  ],
}

export default guide
