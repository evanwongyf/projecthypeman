import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Variation theory starts from a question about seeing rather than doing: what must a learner experience for a particular feature of an idea to become visible to them? Ference Marton’s answer is that we notice a feature only when it varies against a background that stays the same. Teaching, on this view, is the deliberate design of what changes and what is held still.',
  nutshell: [
    'A feature becomes **discernible** when it **varies** while other features are **invariant**.',
    'The **object of learning** must be named precisely: not “fractions” but “that the denominator names the number of equal parts”.',
    'Four patterns: **contrast, generalisation, separation and fusion**, used in that order.',
    'This is the theory behind **intelligent practice**: exercise sets whose items differ in one chosen way, not randomly.',
    'It underpins Chinese and Shanghai lesson design, lesson study, and the “variation” in Singapore and English mastery schemes.',
  ],
  sections: [
    {
      id: 'patterns',
      title: 'The four patterns of variation',
      blocks: [
        {
          t: 'levels',
          caption: 'A usual teaching order: what it is not, what else counts, which feature matters, and how the features work together.',
          items: [
            { name: 'Contrast', body: 'To know what something is, meet what it is not. A square beside a non-square; a fraction beside a ratio; a simile beside a metaphor.' },
            { name: 'Generalisation', body: 'Vary the irrelevant features while the concept holds, so the learner does not tie it to one appearance: triangles in many orientations, sizes and colours.' },
            { name: 'Separation', body: 'Vary one critical feature while holding the others still, so that feature can be isolated: same numerator, changing denominator.' },
            { name: 'Fusion', body: 'Vary several critical features at once, so the learner handles them together, as the real task demands.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Say the object of learning out loud', text: 'Before designing a sequence, finish this sentence: “By the end, students will be able to discern that …”. If the sentence names a topic rather than a distinction, the variation will be aimless.' },
      ],
    },
    {
      id: 'practice',
      title: 'Intelligent practice: exercises that teach',
      blocks: [
        { t: 'p', text: 'Most exercise sets vary everything at once, so a student can finish twenty questions and notice nothing. In a variation-designed set, consecutive items differ in one controlled way, and the student is asked what changed and why the answer changed with it.' },
        {
          t: 'example',
          title: 'A set on multiplying by a decimal',
          lines: [
            { label: '1', text: '40 × 2 = 80' },
            { label: '2', text: '40 × 0.2 = 8   — one factor divided by ten' },
            { label: '3', text: '40 × 0.02 = 0.8' },
            { label: '4', text: '4 × 0.2 = 0.8   — the other factor divided by ten' },
            { label: '5', text: '0.4 × 0.2 = 0.08' },
            { label: 'Ask', text: '“What stayed the same? What changed? Why did the answer change by that much?” The pattern, not the twenty answers, is the content.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Order items so that each one differs from the last in a chosen way.',
            'Ask students to predict the next answer before computing it.',
            'Include non-examples and near misses on purpose.',
            'Use the same diagram or sentence frame across the set so the change is visible.',
          ],
          dont: [
            'Randomise an exercise set and call it practice.',
            'Change two things at once early on.',
            'Mark only the answers: the discussion of what varied is where the learning is.',
            'Assume students see the pattern. Ask them to state it.',
          ],
        },
      ],
    },
    {
      id: 'examples',
      title: 'Across subjects',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Primary maths', body: 'The same bar model with one quantity changed each time, so students see which part of the model the change affects.' },
            { title: 'Grammar', body: 'One sentence rewritten with a changing conjunction, everything else fixed, to isolate what the conjunction does to meaning.' },
            { title: 'Science', body: 'Circuits that differ by one component, so the effect of that component is separable from the rest.' },
            { title: 'Art', body: 'The same still life drawn under different single light sources, holding subject and medium still.' },
            { title: 'Literature', body: 'Three openings of chapters by the same author, to separate voice from plot.' },
            { title: 'PE', body: 'The same throw from different distances, so students feel which part of the action changes with range.' },
          ],
        },
      ],
    },
    {
      id: 'origins',
      title: 'Where it comes from, and what it is not',
      blocks: [
        { t: 'p', text: 'Variation theory grew out of phenomenography, Marton’s research programme on the limited number of qualitatively different ways people experience the same phenomenon. Its classroom form was developed in Hong Kong and Sweden through learning study, a variant of Japanese lesson study in which a team plans around a specified object of learning, teaches, tests and revises.' },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Not the same as variety',
          text: 'Variety means lots of different activities. Variation means a controlled difference against a controlled sameness. A lesson can be full of variety and contain no variation at all.',
        },
        { t: 'quote', text: 'What is learned depends on what is varied and what is kept invariant in the learner’s experience.', by: 'Ference Marton' },
      ],
    },
  ],
  sources: [
    'Marton, F. (2015). Necessary Conditions of Learning. Routledge.',
    'Marton, F. & Booth, S. (1997). Learning and Awareness. Erlbaum.',
    'Lo, M. L. (2012). Variation Theory and the Improvement of Teaching and Learning. Gothenburg.',
    'Watson, A. & Mason, J. (2006). Seeing an exercise as a single mathematical object. Mathematical Thinking and Learning, 8(2).',
  ],
  related: ['teaching/subjects/maths', 'teaching/techniques/instruction/worked-examples', 'teaching/taxonomies/van-hiele', 'teaching/case-studies/lesson-study-japan'],
}

export default guide
