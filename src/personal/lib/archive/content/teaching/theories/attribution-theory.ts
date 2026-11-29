import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'After a result, every student explains it to themselves. Bernard Weiner’s attribution theory says the explanation matters more than the result: whether a failure is put down to ability, effort, task difficulty or luck decides how the student feels, what they expect next time, and whether they try again. Attributions are learned, they are shaped by what teachers say, and they can be retrained.',
  nutshell: [
    'Weiner classifies causes on three dimensions: **locus** (internal or external), **stability** (fixed or changeable) and **controllability**.',
    '**Stability drives expectancy**: a stable cause predicts the same result next time. **Locus drives self-esteem**. **Controllability drives shame, guilt and helping behaviour**.',
    'The damaging pattern is failure attributed to **stable, internal, uncontrollable ability**.',
    'The useful pattern is failure attributed to **unstable, controllable strategy and effort** — provided the student actually has a better strategy available.',
    '**Attributional retraining** works, with effects on persistence and grades, but it must be honest, not a slogan.',
  ],
  sections: [
    {
      id: 'dimensions',
      title: 'The three dimensions',
      blocks: [
        {
          t: 'table',
          head: ['Cause', 'Locus', 'Stability', 'Controllable?', 'Effect of using it after failure'],
          rows: [
            ['Ability (“I’m not a maths person”)', 'Internal', 'Stable', 'No', 'Hopelessness; withdrawal of effort'],
            ['Effort (“I didn’t work”)', 'Internal', 'Unstable', 'Yes', 'Guilt, and a reason to try again'],
            ['Strategy (“I reread instead of testing myself”)', 'Internal', 'Unstable', 'Yes', 'The most useful of all: specific and fixable'],
            ['Task difficulty', 'External', 'Stable', 'No', 'Accurate sometimes; fatalistic if used always'],
            ['Luck', 'External', 'Unstable', 'No', 'No learning in either direction'],
            ['Teacher bias', 'External', 'Stable', 'No', 'Resentment; disengagement — and occasionally true'],
          ],
          caption: 'Note that effort and strategy differ. “Try harder” with no new method produces effort that fails again, which strengthens the ability attribution.',
        },
        { t: 'callout', tone: 'warn', title: 'The effort trap', text: 'If a student works hard and still fails, effort attribution turns into the worst case: “I tried my best and it still wasn’t enough, so it must be me.” Always pair effort talk with a specific strategy change.' },
      ],
    },
    {
      id: 'teacher-signals',
      title: 'What teachers unintentionally signal',
      blocks: [
        { t: 'p', text: 'Graham’s research found that sympathy after failure, unsolicited help, and praise for easy success all communicate low expectations. The student reads: they think I cannot do this. Mild irritation and a demand to redo the work communicate the opposite.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Praise for easy work', body: '“Well done!” for a task the student found trivial signals that you expected less. Praise the difficulty handled, not the completion.' },
            { title: 'Over-helping', body: 'Stepping in before being asked says you did not think they could. Ask first, and wait longer than feels comfortable.' },
            { title: 'Excessive sympathy', body: '“Don’t worry, not everyone is good at this” is an ability attribution wrapped in kindness.' },
            { title: 'Public comparison', body: 'Ranking makes ability the salient cause of every outcome in the room.' },
            { title: 'Specific, process praise', body: '“You checked your working against the question — that is why you caught it” attributes success to a controllable act.' },
            { title: 'Honest high demand', body: '“This is not good enough yet, and I know you can do it because of X. Redo this part” is the strongest message of belief available.' },
          ],
        },
      ],
    },
    {
      id: 'retraining',
      title: 'Attributional retraining that holds up',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Find the attribution', body: 'Ask after a result: “Why do you think that happened?” Listen for ability language, and for whether the cause named is within their control.' },
            { title: '2. Offer a plausible alternative', body: 'Not “you can do anything”, but a specific, true alternative cause: the revision method, the timing, the missing prior topic.' },
            { title: '3. Make the alternative testable', body: 'Agree a change for the next assessment: a different revision method, three timed questions a week, a prior-knowledge fix.' },
            { title: '4. Point at the result afterwards', body: 'Whatever happens, name the link: “you changed X and this moved”. This is the step that is usually missed, and it is the one that does the work.' },
            { title: '5. Protect the attribution under stress', body: 'Students revert to ability talk after a bad result. Expect it, and revisit the evidence they have built.' },
          ],
        },
        {
          t: 'example',
          title: 'A two-minute conversation after a poor test',
          lines: [
            { label: 'Student', text: '“I’m just bad at this.”' },
            { label: 'Teacher', text: '“Let’s look. Which questions did you lose marks on?”' },
            { label: 'Student', text: '“The last three.”' },
            { label: 'Teacher', text: '“All three were simultaneous equations, and you got the first six right. So it isn’t the subject, it’s one method — and one you learned when you were away.”' },
            { label: 'Teacher', text: '“Here is the plan: ten minutes with me Thursday, then four questions a night until Monday. Then we will see whether that was the cause.”' },
            { label: 'Afterwards', text: '“Look at the mark on that section now. That changed because you practised a specific thing. That is what being good at maths is made of.”' },
          ],
        },
      ],
    },
    {
      id: 'related-ideas',
      title: 'How it relates to mindset and helplessness',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Growth mindset (Dweck)', def: 'A belief about whether ability is fixed. It shapes which attribution a student reaches for; attribution theory describes the machinery underneath.' },
            { term: 'Learned helplessness (Seligman, Abramson)', def: 'What follows from repeated failure attributed to stable, global, internal causes: the student stops trying even when success becomes available.' },
            { term: 'Self-worth theory (Covington)', def: 'Students protect their sense of worth by avoiding effort, because trying and failing proves low ability while not trying does not.' },
            { term: 'Self-efficacy (Bandura)', def: 'A belief about capability at a specific task. Past attributions are one of its four sources.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Honesty is the constraint', text: 'Retraining fails when the new attribution is false. If the student really has a gap three years wide, telling them it is about effort is a lie they will disprove. Name the real cause, then make a plan against it.' },
      ],
    },
  ],
  sources: [
    'Weiner, B. (1985). An attributional theory of achievement motivation and emotion. Psychological Review, 92(4).',
    'Graham, S. (1990). Communicating low ability in the classroom. In Attribution Theory: Applications to Achievement.',
    'Perry, R. P. & Hamm, J. M. (2017). An attribution perspective on competence and motivation.',
    'Covington, M. V. (1992). Making the Grade: A Self-Worth Perspective on Motivation and School Reform.',
  ],
  related: ['teaching/theories/learned-helplessness', 'teaching/theories/self-efficacy', 'teaching/motivation/motivation-frameworks', 'teaching/classroom-management/relationships-and-rewards'],
}

export default guide
