import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Hattie and Donoghue’s model of learning asks a question most frameworks skip: not which strategy is best, but when each one works. Their answer is that strategies have a phase. Surface learning needs different methods from deep learning, and both are needed before transfer is possible. Using the right strategy at the wrong moment is a common and invisible waste.',
  nutshell: [
    'Three phases: **surface** (the facts and the vocabulary), **deep** (relating ideas to each other), **transfer** (using them somewhere new).',
    '**Surface is not a criticism.** You cannot relate ideas you do not yet have.',
    'Strategies are phase-specific: mnemonics and rehearsal for surface, elaboration and organising for deep, varied practice and self-questioning for transfer.',
    'Most classroom time is spent on surface and most rhetoric is spent on deep — the mismatch is the point of the model.',
    'Pair it with SOLO, which describes the same progression in terms of the structure of a student’s answer.',
  ],
  sections: [
    {
      id: 'phases',
      title: 'The three phases, and what belongs in each',
      blocks: [
        {
          t: 'levels',
          caption: 'The sequence applies within a topic, not to a student as a person.',
          items: [
            { name: 'Surface', body: 'Knowing the content: terms, facts, procedures, single ideas. Needs clear instruction, worked examples, rehearsal, mnemonics, note-taking, retrieval practice.', verbs: ['define', 'label', 'recall', 'execute'] },
            { name: 'Deep', body: 'Relating ideas: comparing, causing, classifying, seeing the structure. Needs elaboration, concept mapping, self-explanation, discussion, peer teaching, problem comparison.', verbs: ['compare', 'explain why', 'relate', 'organise'] },
            { name: 'Transfer', body: 'Using the ideas in a new context, recognising when they apply. Needs varied contexts, interleaving, far-transfer tasks, self-questioning, metacognition.', verbs: ['apply elsewhere', 'generalise', 'judge relevance'] },
          ],
        },
        {
          t: 'table',
          head: ['Strategy', 'Surface', 'Deep', 'Transfer'],
          rows: [
            ['Mnemonics and rehearsal', 'Strong', 'Weak', 'Weak'],
            ['Worked examples', 'Strong', 'Moderate', 'Weak alone'],
            ['Retrieval practice', 'Strong', 'Moderate', 'Moderate'],
            ['Elaboration and self-explanation', 'Moderate', 'Strong', 'Moderate'],
            ['Concept mapping', 'Weak', 'Strong', 'Moderate'],
            ['Peer teaching and discussion', 'Weak', 'Strong', 'Moderate'],
            ['Interleaving and varied contexts', 'Weak early', 'Moderate', 'Strong'],
            ['Metacognitive self-questioning', 'Weak', 'Moderate', 'Strong'],
          ],
          caption: 'Approximate fit from the Hattie and Donoghue synthesis. The lesson is sequencing, not ranking.',
        },
      ],
    },
    {
      id: 'planning',
      title: 'Planning a unit with the phases',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Name the surface content', body: 'List the vocabulary, facts and procedures a student must hold before they can think with them. Teach and test these deliberately.' },
            { title: '2. Secure it before relating', body: 'Use retrieval and practice until recall is reliable. Discussion before this point is talk about words students do not have.' },
            { title: '3. Shift the task type', body: 'Move from “what is …” to “how does X relate to Y”, “which of these is the odd one out and why”, “explain the mechanism”.' },
            { title: '4. Make the structure explicit', body: 'Concept maps, comparison grids, cause–consequence diagrams. Deep learning is structural, so give students the structures.' },
            { title: '5. Change the context', body: 'The same principle in an unfamiliar setting, with the cue removed. This is where transfer is taught and assessed.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'A fast audit of your own lesson', text: 'Mark each activity S, D or T. If an entire unit is S, students will know things they cannot use. If it starts at D, the discussion will be thin and the strongest three students will carry it.' },
      ],
    },
    {
      id: 'solo',
      title: 'Lining it up with SOLO and Bloom',
      blocks: [
        {
          t: 'table',
          head: ['Phase', 'SOLO level', 'Rough Bloom equivalent', 'Student answer sounds like'],
          rows: [
            ['Surface', 'Unistructural / multistructural', 'Remember, understand, apply', '“It is … and … and …” (a list)'],
            ['Deep', 'Relational', 'Analyse, evaluate', '“… because …, which means …” (a network)'],
            ['Transfer', 'Extended abstract', 'Create, and application to new domains', '“This is like … so I would expect …”'],
          ],
          caption: 'Three frameworks, one progression. SOLO is the most useful for marking, because it describes the answer rather than the task.',
        },
        { t: 'callout', tone: 'warn', title: 'The trap of skipping surface', text: 'A great deal of “higher-order” activity fails because the knowledge is not there to be ordered. Equally, a unit that stops at surface produces students who pass the recall test and cannot answer a six-mark question. Both failures are visible in the phase audit.' },
      ],
    },
  ],
  sources: [
    'Hattie, J. & Donoghue, G. M. (2016). Learning strategies: a synthesis and conceptual model. npj Science of Learning, 1.',
    'Biggs, J. & Collis, K. (1982). Evaluating the Quality of Learning: the SOLO Taxonomy.',
    'Fiorella, L. & Mayer, R. E. (2015). Learning as a Generative Activity. Cambridge University Press.',
    'Hattie, J. (2009). Visible Learning. Routledge.',
  ],
  related: ['teaching/taxonomies/solo', 'teaching/taxonomies/blooms', 'teaching/theories/transfer-of-learning', 'teaching/techniques/learning-strategies/metacognition'],
}

export default guide
