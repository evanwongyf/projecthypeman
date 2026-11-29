import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Some students stop trying in a way that looks like laziness and is not. Learned helplessness is what happens when a learner has experienced enough uncontrollable failure to conclude that outcomes do not depend on what they do — and then stops testing that conclusion, even after it becomes false. It is one of the few classroom phenomena with a precise experimental history and a specific remedy.',
  nutshell: [
    'The original finding: **uncontrollability**, not failure itself, produces the passivity.',
    'The reformulated theory adds the explanatory style that makes it stick: failures seen as **internal, stable and global**.',
    'In school it looks like: **not starting**, copying, “I don’t get it” before reading, self-handicapping, and clowning.',
    'Self-worth theory explains why not trying is rational: **effort without success proves low ability; not trying protects it**.',
    'Treatment is **controllability**: short tasks where effort visibly changes the outcome, plus honest attribution and a visible record.',
  ],
  sections: [
    {
      id: 'origin',
      title: 'Where the idea comes from',
      blocks: [
        { t: 'p', text: 'Seligman and Maier’s experiments in the 1960s separated failure from control. Animals given shocks they could end learned to end them; animals given identical shocks they could not end later failed to escape when escape became possible. Human experiments with unsolvable problems and solvable ones produced the same pattern, and the key variable was always controllability.' },
        {
          t: 'flow',
          title: 'The sequence',
          nodes: [
            { label: 'Repeated failure', sub: 'Especially when outcomes seem unrelated to effort', tone: 'data' },
            { label: 'Perceived uncontrollability', sub: '“Nothing I do changes this”', tone: 'process' },
            { label: 'Explanatory style', sub: 'Internal, stable, global: “I’m stupid, always, at everything”', tone: 'model' },
            { label: 'Expectation of future failure', sub: 'Generalised beyond the original task', tone: 'model' },
            { label: 'Passivity and avoidance', sub: 'Effort withdrawn, help refused, opportunities declined', tone: 'output' },
          ],
          loop: 'Avoidance produces more failure, confirming the belief',
        },
      ],
    },
    {
      id: 'classroom',
      title: 'What it looks like, and what it is mistaken for',
      blocks: [
        {
          t: 'table',
          head: ['Behaviour', 'Usual reading', 'Helplessness reading', 'Test'],
          rows: [
            ['Does not start', 'Lazy', 'Expects failure, so avoids proving it', 'Does the student start when success is near-guaranteed?'],
            ['“I don’t get it” before reading', 'Attention-seeking', 'Pre-emptive protection', 'Does reading it aloud together unlock it?'],
            ['Breaks the pencil, clowns', 'Disruption', 'Self-handicapping: a better excuse than ability', 'Does it happen mostly before hard tasks?'],
            ['Copies', 'Cheating', 'Wants the product because the process feels impossible', 'Can they do the first step alone with a prompt?'],
            ['Gives up at the first error', 'Low resilience', 'Error read as confirmation of fixed ability', 'Does naming errors as expected change behaviour?'],
            ['Refuses help', 'Rude', 'Help confirms the diagnosis they fear', 'Does discreet, non-public help get accepted?'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Check the obvious first', text: 'Undiagnosed need, a gap several years wide, vision or hearing, chaos at home, or a teacher the student has given up on, can all produce the same picture. Helplessness is a conclusion to reach after you have ruled those out, not a label to apply.' },
      ],
    },
    {
      id: 'treatment',
      title: 'Rebuilding the link between effort and outcome',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Shrink the task until it can be done', body: 'Not easier content: a smaller unit. One question, one sentence, one minute. The aim is a completed act, now.' },
            { title: '2. Make the causal link explicit', body: '“You did the thing I asked and it worked. That is not luck.” Say it immediately, quietly, and in specific terms.' },
            { title: '3. Repeat until it is a pattern', body: 'One success is an anomaly to a helpless student. Five in a row over a fortnight is data.' },
            { title: '4. Record it where they can see it', body: 'A tracker, a book of “can do” items, kept work from four weeks ago. Memory for success is poor in exactly these students.' },
            { title: '5. Hand over control', body: 'Choices of task, order, difficulty and format. Control is the active ingredient; choice is its cheapest classroom form.' },
            { title: '6. Protect it from the next setback', body: 'Pre-agree what a bad result will mean: “If Friday goes badly, that tells us the method needs a change, not that you can’t do it.”' },
          ],
        },
        {
          t: 'example',
          title: 'Breaking the cycle in one lesson',
          lines: [
            { label: 'Before', text: 'Teacher hands out the worksheet; the student turns it over and puts their head down.' },
            { label: 'Change the unit', text: '“Do question one. Not the sheet. One. I’ll be back in ninety seconds.”' },
            { label: 'Return and verify', text: '“Correct. That is the hardest type on the page, and you did it.”' },
            { label: 'Extend by one', text: '“Do two and three the same way. I’ll check in three minutes.”' },
            { label: 'Name the cause', text: '“You did three of these today. Last week you did none. The difference was starting, not ability.”' },
          ],
        },
      ],
    },
    {
      id: 'prevention',
      title: 'Preventing it at class level',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Keep success rates high in new learning (around 80 per cent) and make the hard part explicit and brief.',
            'Mark progress against the student’s own earlier work as well as against the standard.',
            'Treat errors as information, out loud, every lesson, including your own.',
            'Give redo rights: work that can be improved and remarked keeps outcomes controllable.',
            'Watch the quiet ones. Helplessness is silent and gets less attention than disruption.',
          ],
          dont: [
            'Display ranked scores.',
            'Use effort praise as a consolation prize for low attainment; students decode it instantly.',
            'Set work where the outcome genuinely does not depend on what the student does.',
            'Let a student go a whole lesson without producing something you have seen and acknowledged.',
          ],
        },
        { t: 'quote', text: 'The difference between a student who has failed and a student who has given up is whether anything they do still seems to matter.', by: 'The practical test' },
      ],
    },
  ],
  sources: [
    'Seligman, M. E. P. & Maier, S. F. (1967). Failure to escape traumatic shock. Journal of Experimental Psychology, 74(1).',
    'Abramson, L. Y., Seligman, M. E. P. & Teasdale, J. D. (1978). Learned helplessness in humans: critique and reformulation.',
    'Dweck, C. S. (1975). The role of expectations and attributions in the alleviation of learned helplessness.',
    'Covington, M. V. (1992). Making the Grade: A Self-Worth Perspective on Motivation and School Reform.',
  ],
  related: ['teaching/theories/attribution-theory', 'teaching/theories/self-efficacy', 'teaching/classroom-management/hard-classes-and-individuals', 'teaching/special-education/needs/semh'],
}

export default guide
