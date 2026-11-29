import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Bereiter and Scardamalia asked why writing is easy for some people and agonising for others, and answered with two models of the process. Knowledge telling writes down what comes to mind until nothing is left; knowledge transforming uses the act of writing to change what the writer thinks. The difference explains most of what separates a competent school essay from a good one.',
  nutshell: [
    '**Knowledge telling**: retrieve something relevant, write it, retrieve the next thing. Efficient, natural, and it plateaus.',
    '**Knowledge transforming**: a dialogue between what to say (content) and how to say it (rhetoric), in which the writing changes the thinking.',
    'Novices do not plan, revise at the level of words, and stop when they run out of ideas rather than when the argument is complete.',
    'The teachable moves are **planning, goal setting, revising for the reader, and sentence-level craft** — all of which have to be taught explicitly.',
    'The best-evidenced programme is **SRSD** (self-regulated strategy development), with large effects across age groups.',
  ],
  sections: [
    {
      id: 'models',
      title: 'The two models',
      blocks: [
        {
          t: 'table',
          head: ['', 'Knowledge telling', 'Knowledge transforming'],
          rows: [
            ['Starting point', 'The topic and the genre cue memory', 'A problem to solve for a reader'],
            ['Planning', 'Minimal; writing begins immediately', 'Substantial, and continues during writing'],
            ['When to stop', 'When ideas run out', 'When the goal is met'],
            ['Revision', 'Proofreading: spelling, neatness, a word swapped', 'Restructuring: reordering, cutting, rewriting for the reader'],
            ['Effect on the writer', 'None: the writer knows the same things afterwards', 'The writer understands the topic better than before'],
            ['Typical of', 'Most school writing, most of the time', 'Expert writers, and students who have been taught how'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'Why “write more” does not work', text: 'Practice at knowledge telling makes students faster at knowledge telling. Moving between the models requires teaching the specific processes — planning against a goal, anticipating a reader, revising structure — not more volume.' },
      ],
    },
    {
      id: 'development',
      title: 'What develops',
      blocks: [
        {
          t: 'levels',
          caption: 'A rough developmental picture, drawn from the writing research. Transcription constraints dominate early and never fully disappear.',
          items: [
            { name: 'Transcription-bound', body: 'Handwriting and spelling consume almost all working memory. Composition is impoverished because there is nothing left for it. Help: automate handwriting and spelling; allow dictation to separate composing from transcribing.' },
            { name: 'Knowledge telling', body: 'Fluent enough to write, but the structure is “everything I know in the order I thought of it”. Help: planning frames, genre structures, modelled composition.' },
            { name: 'Audience-aware', body: 'Begins to anticipate what the reader needs, adjusts explanation and order. Help: real audiences, peer reading, reading one’s own text aloud.' },
            { name: 'Knowledge transforming', body: 'Uses writing to work out a position; revises structure; sets rhetorical goals. Help: harder questions, argument structures, models of expert writing taken apart.' },
          ],
        },
      ],
    },
    {
      id: 'srsd',
      title: 'SRSD: the most evidenced approach',
      blocks: [
        { t: 'p', text: 'Self-regulated strategy development, developed by Graham and Harris, teaches a writing strategy together with the self-regulation to run it. Meta-analyses report large effects, among the largest in the writing literature, across primary, secondary and students with learning difficulties.' },
        {
          t: 'steps',
          items: [
            { title: '1. Develop background knowledge', body: 'Make sure students know the genre, its purpose and the vocabulary before teaching a strategy for it.' },
            { title: '2. Discuss it', body: 'Examine current performance, introduce the strategy, and agree why it is worth the effort.' },
            { title: '3. Model it', body: 'The teacher writes in front of the class, thinking aloud, including self-instructions: “That paragraph is doing two jobs. I’ll split it.”' },
            { title: '4. Memorise it', body: 'The mnemonic is learned to automaticity so it costs nothing to use. POW + TREE for argument; STOP and DARE at secondary.' },
            { title: '5. Support it', body: 'Guided practice with prompts, charts and teacher feedback, gradually withdrawn.' },
            { title: '6. Independent performance', body: 'Students use it without prompts, set their own goals and monitor their own progress.' },
          ],
        },
        {
          t: 'terms',
          items: [
            { term: 'POW', def: 'Pick an idea, Organise notes, Write and say more — the general frame.' },
            { term: 'TREE', def: 'Topic sentence, Reasons (three or more), Explain each, Ending — for persuasive writing.' },
            { term: 'STOP', def: 'Suspend judgement, Take a side, Organise ideas, Plan as you write — for argument at secondary.' },
            { term: 'DARE', def: 'Develop a position, Add supporting ideas, Reject an argument for the other side, End with a conclusion.' },
          ],
        },
      ],
    },
    {
      id: 'classroom',
      title: 'What to do on Monday',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Automate transcription: handwriting fluency and spelling practice in the early years, typing later.',
            'Teach sentence-level craft explicitly — sentence combining has good evidence, grammar lessons in isolation do not.',
            'Compose in front of the class regularly, with the thinking audible and the crossings-out left visible.',
            'Require a plan, and mark the plan, so planning is not optional work that disappears under time pressure.',
            'Teach revision as restructuring, with a separate lesson and a different coloured pen from proofreading.',
            'Give a real reader where possible: a display, a younger class, a letter actually sent.',
            'Use models: a strong example and a weak one, taken apart together.',
            'Assess the process occasionally, not only the product.',
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Separate composing from transcribing', text: 'For a student whose handwriting or spelling is a bottleneck, let them dictate a paragraph, then transcribe it. You immediately see whether the problem is composition or transcription — and they usually discover they have more to say than their pen allows.' },
      ],
    },
  ],
  sources: [
    'Bereiter, C. & Scardamalia, M. (1987). The Psychology of Written Composition.',
    'Graham, S. & Harris, K. R. (2018). Evidence-based writing practices: a meta-analysis of existing meta-analyses.',
    'Graham, S. & Perin, D. (2007). Writing Next. Carnegie Corporation.',
    'Hochman, J. & Wexler, N. (2017). The Writing Revolution.',
  ],
  related: ['teaching/subjects/writing', 'teaching/taxonomies/reading-development', 'teaching/theories/cognitive-load', 'teaching/theories/self-regulated-learning'],
}

export default guide
