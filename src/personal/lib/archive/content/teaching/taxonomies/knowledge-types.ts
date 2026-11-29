import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Saying a student “knows” something hides a distinction that matters for teaching: knowing that, knowing how, and knowing when. The three types behave differently, are learned differently, decay at different rates and are assessed differently, and most teaching problems described as gaps in understanding are really a mismatch between the type taught and the type required.',
  nutshell: [
    '**Declarative** (knowing that): facts, definitions, relationships. Learned by exposure and retrieval; fast to acquire, fast to forget.',
    '**Procedural** (knowing how): steps and skills. Learned by practice; slow to acquire, durable, and often hard to articulate.',
    '**Conditional** (knowing when and why): recognising which procedure applies. The type most often untaught and most often assessed.',
    'Bloom’s revised knowledge dimension adds **metacognitive knowledge**: knowing about your own learning.',
    'Diagnosis: a student who can state the rule but not use it lacks procedural knowledge; one who can use it when told which to use lacks conditional knowledge.',
  ],
  sections: [
    {
      id: 'three',
      title: 'The three, side by side',
      blocks: [
        {
          t: 'table',
          head: ['', 'Declarative', 'Procedural', 'Conditional'],
          rows: [
            ['Question it answers', 'What is it?', 'How do I do it?', 'When should I use it, and why this one?'],
            ['Example', 'A simile compares using like or as', 'Writing a simile in a sentence', 'Choosing a simile rather than a metaphor for this effect'],
            ['Acquired by', 'Explanation, reading, retrieval practice', 'Modelling, guided practice, repetition, feedback', 'Comparison, varied examples, problem sorting, reflection'],
            ['Decay', 'Fast without retrieval', 'Slow; motor and cognitive procedures persist for years', 'Fast if never used in varied contexts'],
            ['Assessed by', 'Recall questions', 'Performance of the task', 'Unfamiliar problems where the method is not named'],
            ['Typical gap', 'Shallow or absent facts', 'Knows the rule, cannot execute it fluently', 'Can do it when told which; lost when not told'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The diagnostic sequence', text: 'Ask the student to state the rule (declarative). Then ask them to apply it to a named example (procedural). Then give a mixed set with no labels (conditional). Where they fail tells you what to teach, and the three need different lessons.' },
      ],
    },
    {
      id: 'conditional',
      title: 'Conditional knowledge: the missing lesson',
      blocks: [
        { t: 'p', text: 'Most teaching sequences teach a method and then practise it in a block, which means the student never has to decide which method to use — the chapter heading decides. The examination, and life, present problems without headings. Conditional knowledge is what interleaving, comparison and problem sorting build.' },
        {
          t: 'steps',
          items: [
            { title: '1. Teach the cue, not only the method', body: 'What in the problem tells you this is the one? Name the features explicitly: “when the question gives a total and a difference, think bar model.”' },
            { title: '2. Sort before solving', body: 'Give a mixed set and ask only “which type is each?” — no calculation. Five minutes, and it isolates the skill.' },
            { title: '3. Compare near-misses', body: 'Two problems that look alike and need different methods, side by side. The difference is the content of the lesson.' },
            { title: '4. Interleave the practice', body: 'Mixed sets after each block, so choosing is practised, not just executing.' },
            { title: '5. Ask for justification', body: '“Why that method?” in marking and in discussion, so the reasoning becomes explicit and correctable.' },
          ],
        },
      ],
    },
    {
      id: 'metacognitive',
      title: 'Metacognitive knowledge, and the fourth category',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Knowledge of self', body: 'What I find hard, how long things take me, what distracts me, whether I actually know this yet.' },
            { title: 'Knowledge of tasks', body: 'What this kind of task demands, what a good answer looks like, where marks are won and lost.' },
            { title: 'Knowledge of strategies', body: 'Which study and problem-solving strategies exist, and which work for what.' },
            { title: 'Why Bloom added it', body: 'The 2001 revision made metacognitive knowledge a category in its own right, recognising that it is teachable content rather than a by-product.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Why the distinction is practical', text: 'A curriculum document that lists only declarative content will be taught as facts and assessed as recall. Writing the procedural and conditional knowledge into the plan — “students will choose between these three methods and justify the choice” — changes both the teaching and the assessment.' },
      ],
    },
    {
      id: 'planning',
      title: 'Using the types in planning',
      blocks: [
        {
          t: 'example',
          title: 'One topic, split by type',
          lines: [
            { label: 'Topic', text: 'Percentage change.' },
            { label: 'Declarative', text: 'Percentage means per hundred; the multiplier for a 20 per cent increase is 1.2; increase and decrease are not symmetrical.' },
            { label: 'Procedural', text: 'Calculating a percentage of an amount; finding the multiplier; reversing a percentage change; using a calculator efficiently.' },
            { label: 'Conditional', text: 'Recognising from the wording whether this is a percentage of, a percentage change, or a reverse percentage — the thing students actually lose marks on.' },
            { label: 'Metacognitive', text: 'Knowing that reverse percentage is the one they get wrong under time pressure, and that estimating first catches it.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'The unit plan names declarative, procedural and conditional content separately.',
            'Retrieval practice covers the declarative content weekly.',
            'Procedural fluency is practised to automaticity, not just demonstrated.',
            'At least one lesson per unit is about choosing between methods.',
            'Assessment includes items where the method is not signposted.',
            'Students are asked to explain why, not only to produce what.',
          ],
        },
      ],
    },
  ],
  sources: [
    'Anderson, L. W. & Krathwohl, D. R. (2001). A Taxonomy for Learning, Teaching and Assessing.',
    'Ryle, G. (1949). The Concept of Mind — the original knowing that / knowing how distinction.',
    'Paris, S. G., Lipson, M. Y. & Wixson, K. K. (1983). Becoming a strategic reader — conditional knowledge.',
    'Anderson, J. R. (1982). Acquisition of cognitive skill. Psychological Review, 89(4).',
  ],
  related: ['teaching/taxonomies/blooms-knowledge', 'teaching/techniques/learning-strategies/interleaving', 'teaching/theories/transfer-of-learning', 'teaching/taxonomies/surface-deep-transfer'],
}

export default guide
