import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Teachers are told to make lessons interesting, as if interest were a property of a topic. Hidi and Renninger’s four-phase model treats it instead as something that develops: a momentary reaction that can, with the right conditions, become a stable disposition to return to a subject without being asked. That turns an impossible instruction into a sequence of concrete moves.',
  nutshell: [
    'Four phases: **triggered situational → maintained situational → emerging individual → well-developed individual** interest.',
    'Early phases are **supported from outside** (novelty, surprise, task design); later phases are **self-sustaining**.',
    'The move from phase two to phase three is driven by **value and competence**, not by more novelty.',
    '**Seductive details** — fun facts and pictures unrelated to the point — raise attention and lower learning.',
    'Interest and knowledge grow together: you rarely become interested in something you understand nothing about.',
  ],
  sections: [
    {
      id: 'phases',
      title: 'The four phases',
      blocks: [
        {
          t: 'levels',
          caption: 'Each phase needs different support, and each can regress if the support is removed too early.',
          items: [
            { name: '1. Triggered situational interest', body: 'A short-lived reaction to something in the environment: a surprising result, a puzzle, an anecdote, a conflict. Easy to create, easy to lose.', verbs: ['surprise', 'puzzle', 'provoke'] },
            { name: '2. Maintained situational interest', body: 'Attention sustained over a task or a sequence, usually because the work is meaningful or socially engaging. Still externally supported.', verbs: ['connect', 'collaborate', 'apply'] },
            { name: '3. Emerging individual interest', body: 'The student begins to re-engage voluntarily, asks their own questions, and has some stored knowledge. Still fragile under difficulty or criticism.', verbs: ['choose', 'ask', 'return'] },
            { name: '4. Well-developed individual interest', body: 'Self-generated questions, persistence through frustration, reading around it. The student now has both knowledge and value, which makes difficulty tolerable.', verbs: ['pursue', 'persist', 'specialise'] },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Diagnose the phase before choosing the move', text: 'Novelty helps a class at phase one and bores a class at phase three, who want depth and autonomy. The common mistake is to keep triggering interest in students who are ready to develop it.' },
      ],
    },
    {
      id: 'triggers',
      title: 'Triggers that are not gimmicks',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'A violated expectation', body: 'Ask for a prediction, then show the result. Curiosity is strongest immediately after a wrong prediction — which also makes the explanation memorable.' },
            { title: 'A gap in knowledge', body: 'Loewenstein’s information-gap account: curiosity is a response to a specific, nameable hole. “We know X and Y. Nobody in this room can yet explain Z.”' },
            { title: 'A real problem with stakes', body: 'Something the class can affect: a school issue, a local dataset, a genuine disagreement.' },
            { title: 'A story with a person in it', body: 'Narrative structure is remembered better than exposition. The person makes the abstraction concrete.' },
            { title: 'Conflict between authorities', body: 'Two experts who disagree, two sources that contradict. Students immediately want to adjudicate.' },
            { title: 'Mastery itself', body: 'The most underrated trigger: being able to do something you could not do last week. Competence generates interest more reliably than entertainment does.' },
          ],
        },
        { t: 'callout', tone: 'myth', title: 'The seductive detail effect', text: 'Adding entertaining but irrelevant material — a dramatic photo, a celebrity anecdote, background music — reliably increases rated enjoyment and decreases learning and transfer. If the detail does not carry the idea, it is competing with it.' },
      ],
    },
    {
      id: 'maintain',
      title: 'Moving from a trigger to something durable',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Make the value explicit and personal', body: 'Utility-value interventions — asking students to write about how a topic connects to their own life — have produced measurable gains, particularly for students with low confidence.' },
            { title: '2. Build competence fast', body: 'Interest collapses under repeated failure. Early, visible success is the main protector of a new interest.' },
            { title: '3. Give some control', body: 'Choice of question, example, format or order. Autonomy is one of the three needs in self-determination theory, and it converts compliance into engagement.' },
            { title: '4. Add social connection', body: 'Working with others, an audience for the product, a shared goal. Maintained situational interest is often social before it is intellectual.' },
            { title: '5. Deepen rather than widen', body: 'Phase three and four students need harder questions and more specialised knowledge, not another fun activity.' },
            { title: '6. Protect it from the assessment regime', body: 'Nothing kills an emerging interest faster than discovering it is not on the test and does not count.' },
          ],
        },
      ],
    },
    {
      id: 'links',
      title: 'How it fits with other motivation ideas',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Expectancy-value', def: 'Interest is one component of subjective task value (intrinsic value), alongside utility, attainment value and cost.' },
            { term: 'Self-determination theory', def: 'Autonomy, competence and relatedness are the conditions under which a triggered interest becomes internalised.' },
            { term: 'Flow', def: 'What well-developed interest feels like during the task, when challenge and skill are matched.' },
            { term: 'Curiosity', def: 'The momentary state; interest is the longer-lasting disposition it can become.' },
            { term: 'Engagement', def: 'Observable behaviour. A student can be engaged (on task) without interest, and interested without looking engaged.' },
          ],
        },
        { t: 'quote', text: 'Interest is not a trait a student brings and not a property a topic has. It is a relationship between them, and relationships are built.', by: 'The practical upshot' },
      ],
    },
  ],
  sources: [
    'Hidi, S. & Renninger, K. A. (2006). The four-phase model of interest development. Educational Psychologist, 41(2).',
    'Loewenstein, G. (1994). The psychology of curiosity. Psychological Bulletin, 116(1).',
    'Harackiewicz, J. M., Canning, E. A. et al. (2016). Closing achievement gaps with a utility-value intervention. Journal of Personality and Social Psychology.',
    'Rey, G. D. (2012). A review and meta-analysis of the seductive detail effect. Educational Research Review, 7(3).',
  ],
  related: ['teaching/motivation/intrinsic-motivation', 'teaching/motivation/motivation-frameworks', 'teaching/theories/multimedia-learning', 'teaching/motivation/designing-for-motivation'],
}

export default guide
