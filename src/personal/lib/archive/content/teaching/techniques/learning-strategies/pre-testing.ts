import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Asking students questions about material they have not yet been taught looks like a waste of a few minutes and a guaranteed set of wrong answers. It is one of the better-supported small interventions in the laboratory literature: attempting and failing to answer, before instruction, improves learning of the material that follows.',
  nutshell: [
    'The **pretesting effect**: unsuccessful retrieval attempts before study improve later retention of the related material.',
    'It works even when **every answer is wrong**, provided the correct answers follow soon after.',
    'Mechanisms: **attention is directed** to the relevant information, **curiosity is raised**, and the question creates a slot for the answer.',
    'Effects are clearest for **closely related material** and for **factual and conceptual content**; transfer to unrelated material is limited.',
    'It is the cheapest cousin of productive failure, and it takes three minutes rather than a lesson.',
  ],
  sections: [
    {
      id: 'effect',
      title: 'The effect',
      blocks: [
        { t: 'p', text: 'In typical experiments, one group studies a passage and another group first attempts questions about it — getting nearly all of them wrong — and then studies the same passage. The pretested group remembers more on a later test, both of the pretested items and, in several studies, of other material in the passage. The gain does not depend on getting anything right.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Attention direction', body: 'Having failed at a question, the learner notices the answer when it appears. This is the most agreed mechanism.' },
            { title: 'Curiosity and the knowledge gap', body: 'A specific unanswered question is uncomfortable in a way that general ignorance is not, and the discomfort improves encoding of the resolution.' },
            { title: 'Error correction', body: 'A wrong guess that is corrected tends to be remembered better than an answer merely read, the hypercorrection effect being the strongest case: confidently wrong answers are corrected most durably.' },
            { title: 'Metacognitive accuracy', body: 'A pretest tells students what they do not know, which improves how they allocate study time afterwards.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Two conditions', text: 'The correct answers must follow — pretesting without feedback can leave errors in place — and the stakes must be visibly zero. A pretest that students think is being recorded produces anxiety rather than attention.' },
      ],
    },
    {
      id: 'classroom',
      title: 'Classroom forms',
      blocks: [
        {
          t: 'table',
          head: ['Form', 'How', 'Time'],
          rows: [
            ['Pre-questions on the board', 'Three questions about today’s content, answered in books before teaching', '3 minutes'],
            ['Guess the definition', 'Key vocabulary given; students attempt meanings before the text', '2 minutes'],
            ['Predict the result', 'Before a demonstration, experiment or data set, students commit in writing', '2 minutes'],
            ['Confidence-weighted quiz', 'Pre-unit quiz with a confidence rating per item, repeated at the end', '10 minutes, twice'],
            ['Sorting task', 'Sort unfamiliar items into categories before being taught the categories', '5 minutes'],
            ['Front-loaded exam question', 'Show the end-of-unit question on day one and attempt it badly', '10 minutes'],
          ],
        },
        {
          t: 'example',
          title: 'Three minutes before teaching the heart',
          lines: [
            { label: 'Question 1', text: 'How many chambers does a human heart have, and what are they for?' },
            { label: 'Question 2', text: 'Which side of the heart does the blood going to the lungs leave from?' },
            { label: 'Question 3', text: 'Why might the walls of the heart be thicker in some places than others?' },
            { label: 'Instruction', text: '“Guess. You will be wrong and that is the point. Write something for all three.”' },
            { label: 'Afterwards', text: 'Teach normally, and when each answer arrives, say “this was question two” — the link back is what converts the guess into memory.' },
          ],
        },
      ],
    },
    {
      id: 'limits',
      title: 'Limits and cautions',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Keep it short, unmarked and visibly low stakes.',
            'Use questions that are answerable in principle from general knowledge or reasoning.',
            'Return to the questions explicitly during the lesson.',
            'Pair with a post-test on the same items so students see their own movement.',
          ],
          dont: [
            'Pretest material so unfamiliar that students cannot form any guess — that is just confusion.',
            'Leave wrong answers uncorrected.',
            'Record pretest scores in any system students can see as a grade.',
            'Use it for every lesson; the novelty and the attention effect both fade.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Where it sits', text: 'Pretesting, prediction before demonstration, generation before telling and productive failure are the same family: all exploit the finding that trying first makes the telling land. They differ in cost — three minutes at one end, a full lesson at the other — which makes pretesting the one most likely to survive a busy scheme of work.' },
      ],
    },
  ],
  sources: [
    'Richland, L. E., Kornell, N. & Kao, L. S. (2009). The pretesting effect: do unsuccessful retrieval attempts enhance learning? Journal of Experimental Psychology: Applied.',
    'Carpenter, S. K. & Toftness, A. R. (2017). The effect of prequestions on learning from video presentations.',
    'Butler, A. C., Fazio, L. K. & Marsh, E. J. (2011). The hypercorrection effect persists over a week.',
    'Kapur, M. (2016). Examining productive failure. Educational Psychologist.',
  ],
  related: ['teaching/techniques/learning-strategies/retrieval-practice', 'teaching/theories/productive-failure', 'teaching/techniques/questioning/starters-plenaries', 'teaching/theories/interest-development'],
}

export default guide
