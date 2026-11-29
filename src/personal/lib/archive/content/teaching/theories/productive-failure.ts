import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Manu Kapur’s work, much of it done in Singapore classrooms, asks a question that unsettles the usual advice: what if letting students struggle with a problem they cannot yet solve, before any instruction, makes the instruction that follows work better? Productive failure is not failure left alone. It is a designed sequence: generate and explore first, then consolidate with teaching that builds on what the class produced.',
  nutshell: [
    'The design is **problem first, instruction second**: students invent their own solutions to a complex problem, then the teacher consolidates.',
    'Groups typically **fail to find the canonical solution** — that is expected, and is not the point.',
    'The struggle **activates prior knowledge, exposes gaps and makes the features of the problem salient**, so the later explanation lands on prepared ground.',
    'Kapur’s studies find productive failure classes do as well on procedures and **better on conceptual understanding and transfer** than classes taught directly first.',
    'It fails when consolidation is skipped, when the problem has one obvious answer, or when students have no prior knowledge to draw on at all.',
  ],
  sections: [
    {
      id: 'design',
      title: 'The four-phase design',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. A complex problem, before teaching', body: 'Give a problem that needs a concept the class has not been taught, but whose parts they can reason about. Kapur’s classic is asking students to invent a measure of how consistent a set of scores is, before being taught standard deviation.' },
            { title: '2. Generate and explore in groups', body: 'Students produce as many different solutions as they can, on paper, for about twenty to thirty minutes. Quantity and variety matter more than correctness. No hints towards the canonical method.' },
            { title: '3. Compare and contrast the student solutions', body: 'The teacher collects the class’s attempts and sets them side by side: this one handles the big outlier, this one ignores sign, this one cannot compare sets of different size. The class sees what each one fails to do.' },
            { title: '4. Consolidate to the canonical solution', body: 'The teacher introduces the expert concept as the thing that solves the problems the class has just discovered, naming which student attempt it resembles and what it fixes.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Phase 4 is not optional', text: 'Exploration without consolidation is simply unguided discovery, which the evidence does not support. In Kapur’s studies, the teaching that follows the struggle is doing much of the work — the struggle makes it stick.' },
      ],
    },
    {
      id: 'why',
      title: 'Why struggling first can help',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Activating prior knowledge', body: 'Students must dig out everything they already know that might apply. That knowledge is then available to attach the new idea to.' },
            { title: 'Noticing deep features', body: 'Trying and failing makes the features that matter visible: that the measure must handle sets of different sizes, that squaring removes sign.' },
            { title: 'Awareness of the gap', body: 'A student who has felt the limits of their own method has a reason to listen to the expert one. Curiosity is strongest after a failed prediction.' },
            { title: 'Preparation for future learning', body: 'Schwartz and Bransford’s “a time for telling” makes the same point: telling works far better when learners have first been prepared to hear it.' },
          ],
        },
        { t: 'quote', text: 'It is not that failure is good. It is that failure, designed and then consolidated, prepares the mind for the telling.', by: 'The core claim, in plain words' },
      ],
    },
    {
      id: 'evidence',
      title: 'What the studies show',
      blocks: [
        { t: 'p', text: 'Kapur’s experiments, mainly in Singapore secondary mathematics and later in physics and in medical education, compare a productive failure sequence against direct instruction followed by practice. The usual pattern: no difference, or a small difference, on items that look like the practised procedure, and a clear advantage for productive failure on conceptual items and on transfer problems that need the idea in a new setting.' },
        {
          t: 'table',
          head: ['Measure', 'Direct instruction first', 'Productive failure'],
          rows: [
            ['Routine procedures', 'Equal or slightly ahead', 'Equal'],
            ['Conceptual understanding', 'Lower', 'Higher'],
            ['Transfer to novel problems', 'Lower', 'Higher'],
            ['Student-reported confidence during the lesson', 'Higher', 'Lower — the struggle feels bad'],
            ['Time cost', 'Lower', 'Higher: one problem can take a lesson'],
          ],
          caption: 'The consistent pattern across Kapur’s studies. Note the last two rows: it feels worse and costs more, which is why it is rarely chosen by instinct.',
        },
        { t: 'callout', tone: 'note', title: 'A cousin of desirable difficulties', text: 'Productive failure belongs with spacing, interleaving and retrieval practice: conditions that slow learning down in the lesson and improve it afterwards, and which both teachers and students tend to rate as less effective precisely because they are harder.' },
      ],
    },
    {
      id: 'conditions',
      title: 'When it works, and when it does not',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Choose a concept with a measurable property to invent: a measure, a rule, a classification, a method of comparison.',
            'Ensure students have enough prior knowledge to make several reasonable attempts.',
            'Collect and display the real student work, including the wrong attempts, with names removed if that helps.',
            'Protect the consolidation phase in your timing, even if it means cutting the exploration short.',
            'Tell the class in advance that not solving it is expected, so struggle does not read as failure.',
          ],
          dont: [
            'Use it for a topic where students know nothing at all — there is nothing to generate from.',
            'Use it for arbitrary conventions (notation, names, safety rules) that cannot be reasoned out.',
            'Rescue groups with hints towards the canonical method; that removes the generation.',
            'Run it every lesson. It is expensive in time and in cognitive effort.',
            'Leave the lesson on the unresolved problem, however rich the discussion was.',
          ],
        },
      ],
    },
    {
      id: 'examples',
      title: 'Problems that work',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Statistics', body: 'Three players’ scores across a season. Invent a single number for how consistent each player is. Leads to deviation, absolute values, and finally variance and standard deviation.', tag: 'Secondary' },
            { title: 'Primary maths', body: 'Share 3 pizzas among 4 children so each gets the same. Invent a way to write the amount. Leads to fractions, and to the equivalence of 3/4 and three quarters.', tag: 'Primary' },
            { title: 'Physics', body: 'Design a fair way to compare how fast two different objects fall. Leads to controlling variables, and to acceleration as distinct from speed.', tag: 'Secondary' },
            { title: 'Science', body: 'Invent a classification for twenty unfamiliar organisms. Leads to the need for shared criteria, nested categories and a key.', tag: 'Any' },
            { title: 'Geography', body: 'Invent an index for how liveable a city is. Leads to weighting, normalising units and the problem of what to count.', tag: 'Secondary' },
            { title: 'Language', body: 'Given six paragraphs, invent a rule for when to start a new one. Leads to the actual conventions, and to their exceptions.', tag: 'Any' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Kapur, M. (2008). Productive failure. Cognition and Instruction, 26(3).',
    'Kapur, M. (2016). Examining productive failure, productive success, unproductive failure and unproductive success in learning. Educational Psychologist, 51(2).',
    'Schwartz, D. L. & Bransford, J. D. (1998). A time for telling. Cognition and Instruction, 16(4).',
    'Loibl, K., Roll, I. & Rummel, N. (2017). Towards a theory of when and how problem solving followed by instruction supports learning. Educational Psychology Review, 29.',
  ],
  related: ['teaching/theories/cognitive-load', 'teaching/techniques/active-learning/inquiry', 'teaching/theories/conceptual-change', 'teaching/case-studies/singapore-system'],
}

export default guide
