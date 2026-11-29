import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Emotion is not a distraction from learning; it is part of the machinery. Pekrun’s control-value theory explains which emotions a student feels in a lesson, why, and what each one does to their attention, memory and strategy use. It also explains the two emotions that dominate most classrooms — anxiety and boredom — and why they often have the same cause.',
  nutshell: [
    'Achievement emotions depend on two appraisals: **control** (can I affect this?) and **value** (does it matter?).',
    'The common pattern: **high value plus low control produces anxiety**; **low value produces boredom**, whatever the control.',
    'Emotions are **domain specific** and they shape attention, working memory, strategy use and motivation — not just comfort.',
    '**Test anxiety** mainly consumes working memory with worry; the fix is partly preparation and partly technique.',
    'Boredom is **under-researched and widespread**, and it predicts disengagement at least as strongly as anxiety.',
  ],
  sections: [
    {
      id: 'model',
      title: 'Control-value theory',
      blocks: [
        {
          t: 'table',
          head: ['', 'High value', 'Low value'],
          rows: [
            ['**High control**', 'Enjoyment, hope, pride — the target state', 'Mild relief; disengaged competence: “I can do it, I don’t care”'],
            ['**Low control**', 'Anxiety, shame, hopelessness — the danger zone', 'Boredom, apathy, withdrawal'],
          ],
          caption: 'Pekrun’s core prediction. Note that raising the stakes of an assessment without raising control moves students towards anxiety and shame, not effort.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Activity emotions', body: 'Felt during the work: enjoyment, boredom, frustration, anger. Driven by the task itself.' },
            { title: 'Outcome emotions', body: 'Felt before or after a result: hope, anxiety, pride, shame, relief, hopelessness.' },
            { title: 'Activating versus deactivating', body: 'Anxiety activates (sometimes usefully, usually not); hopelessness and boredom deactivate, which is why they are more corrosive.' },
            { title: 'Reciprocal over time', body: 'Emotions affect results, and results feed back into emotions. By secondary school these loops are years old.' },
          ],
        },
      ],
    },
    {
      id: 'anxiety',
      title: 'Test and subject anxiety',
      blocks: [
        { t: 'p', text: 'The leading account of test anxiety is attentional: worry occupies working memory that the task needs. This predicts the usual pattern — anxious students do worst on tasks with the highest working-memory demand, and the gap between their class performance and their exam performance is largest in those subjects. Mathematics anxiety is the best-studied domain case, with its own measurement tradition and a documented relationship to avoidance.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Preparation is the main treatment', body: 'Anxiety falls when control rises. Fluency in the component skills, familiarity with the format and successful practice under timed conditions do more than any coping technique.' },
            { title: 'Expressive writing', body: 'Ramirez and Beilock: ten minutes writing about exam worries immediately before a test improved performance for anxious students in several studies. Cheap, and worth trying.' },
            { title: 'Reappraisal of arousal', body: 'Teaching students to read a racing heart as readiness rather than danger has produced measurable effects. “Your body is getting you ready.”' },
            { title: 'Reduce working-memory load', body: 'Formula sheets, clear layouts, one instruction at a time. Anxiety and load interact, so cutting load cuts the damage.' },
            { title: 'Avoid making it worse', body: 'Countdown displays, public rank, talk about how much depends on this exam. These raise value without raising control, which is the anxiety recipe.' },
            { title: 'When to refer', body: 'Panic symptoms, avoidance of school, or anxiety across many situations is beyond classroom technique and needs pastoral or clinical support.' },
          ],
        },
      ],
    },
    {
      id: 'boredom',
      title: 'Boredom, taken seriously',
      blocks: [
        { t: 'p', text: 'Boredom is the most commonly reported classroom emotion in several large studies, and it predicts lower effort, shallower strategies and poorer results. It has at least two distinct causes with opposite remedies, which is why general advice to “make it engaging” fails.' },
        {
          t: 'table',
          head: ['Type', 'Cause', 'Looks like', 'Remedy'],
          rows: [
            ['Under-challenge boredom', 'Task too easy; already known', 'Finishing early, off-task after five minutes, doodling', 'Harder work, depth, choice, acceleration'],
            ['Over-challenge boredom', 'Task impossible; student has withdrawn', 'Head down, no start, “this is boring”', 'Lower the entry point, prerequisite repair, scaffolding'],
            ['Low-value boredom', 'No apparent point to it', 'Compliance without effort', 'Make the purpose and use explicit; utility-value tasks'],
            ['Monotony boredom', 'Same format every lesson', 'Energy drop at the same point each lesson', 'Vary task type and pace; shorter cycles'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The diagnostic question', text: 'Ask a bored student to do one hard item with you. If they can, it is under-challenge or value. If they cannot, it is over-challenge wearing the word “boring”, which is a safer thing for a teenager to say than “I can’t”.' },
      ],
    },
    {
      id: 'classroom',
      title: 'Designing for the emotional side of a lesson',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Students know what success looks like and believe it is reachable — control before challenge.',
            'The purpose of the task is stated, and is true.',
            'Errors are routine, public and unremarkable, so shame is not the price of trying.',
            'Pace and task type change often enough to avoid monotony, without novelty for its own sake.',
            'Assessment stakes are proportionate; high-stakes language is used sparingly.',
            'Students have a way to signal that they are stuck that does not cost them status.',
            'The teacher’s own emotional display is calm and consistent — emotions are contagious in both directions.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Emotion and the curriculum', text: 'Control-value theory also explains why wellbeing initiatives detached from teaching rarely move either wellbeing or attainment. The classroom lever is competence and clarity: students who can do the work feel better in the lesson, and students who feel safe can use what they know.' },
      ],
    },
  ],
  sources: [
    'Pekrun, R. (2006). The control-value theory of achievement emotions. Educational Psychology Review, 18.',
    'Eysenck, M. W. et al. (2007). Anxiety and cognitive performance: attentional control theory. Emotion, 7(2).',
    'Ramirez, G. & Beilock, S. L. (2011). Writing about testing worries boosts exam performance. Science, 331.',
    'Goetz, T. et al. (2014). Types of boredom: an experience sampling approach. Motivation and Emotion.',
  ],
  related: ['teaching/theories/self-efficacy', 'teaching/motivation/intrinsic-motivation', 'teaching/classroom-management/trauma-informed', 'teaching/theories/cognitive-load'],
}

export default guide
