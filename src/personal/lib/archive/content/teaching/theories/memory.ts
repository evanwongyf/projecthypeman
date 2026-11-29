import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Everything a student will ever know has to be encoded, stored and retrieved, and each of those three can fail independently. Teaching that treats memory as a single thing — “they just need to revise more” — misses which stage broke. This is the machinery underneath spacing, retrieval practice and most of what works.',
  nutshell: [
    'Three stages: **encoding** (getting it in), **storage** (keeping it), **retrieval** (getting it out). Classroom failures look alike and have different causes.',
    'Forgetting is mostly **retrieval failure**, not erasure: the cue is missing, not the memory.',
    'Bjork’s **new theory of disuse**: memories have **storage strength** (how well learned) and **retrieval strength** (how accessible now), and they behave differently.',
    'Retrieval **changes** memory: pulling something out makes it easier to pull out next time, more than restudying does.',
    'Memory is **reconstructive**: what is recalled is rebuilt, which is why confident recall can be wrong.',
  ],
  sections: [
    {
      id: 'stages',
      title: 'Three stages, three failures',
      blocks: [
        {
          t: 'table',
          head: ['Stage', 'What has to happen', 'How it fails in class', 'What fixes it'],
          rows: [
            ['Encoding', 'Attention, meaningful processing, connection to prior knowledge', 'Copying without thinking; listening while distracted; no prior knowledge to attach to', 'Elaboration, examples, dual coding, questions during input'],
            ['Storage', 'Consolidation over time, including during sleep', 'Learned on Friday, gone by Monday; interference from similar material', 'Spacing, sleep, varied contexts, distinctive examples'],
            ['Retrieval', 'A cue that reaches the trace', 'Knows it when prompted, blank in the test; tip of the tongue', 'Retrieval practice with the cues the test will use'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Diagnose before prescribing', text: 'Ask the student to recall it cold, then with a cue, then recognise it in a list. Recall fails but recognition works: a retrieval problem. All three fail: it was never encoded. Both work on Tuesday and nothing works in June: storage and spacing.' },
      ],
    },
    {
      id: 'strengths',
      title: 'Storage strength and retrieval strength',
      blocks: [
        { t: 'p', text: 'Bjork’s distinction explains several counter-intuitive classroom facts. Storage strength only ever increases; retrieval strength fluctuates and decays. Material that is highly accessible right now — just reread — gains little storage strength from further study. Material that is hard to retrieve, but retrievable with effort, gains the most.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Why cramming feels effective', body: 'It raises retrieval strength sharply and storage strength barely. The test tomorrow goes well; the test in June does not.' },
            { title: 'Why spacing works', body: 'Each return happens when retrieval strength has dropped, so the effortful retrieval adds more storage strength.' },
            { title: 'Why forgetting is useful', body: 'A small amount of forgetting between sessions is the condition for the gain. Learners who never forget anything between sessions are not spacing.' },
            { title: 'Why relearning is fast', body: 'Storage strength persists even when retrieval strength has gone. “I knew this once” is literally true, and relearning takes a fraction of the original time.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The implication teachers resist', text: 'If students can do it fluently at the end of the lesson, you have not yet produced durable learning — you have produced current performance. The check that matters is next week, unprompted.' },
      ],
    },
    {
      id: 'forgetting',
      title: 'Forgetting, interference and the curve',
      blocks: [
        { t: 'learn-lab', viz: 'forgetting-curve' },
        {
          t: 'terms',
          items: [
            { term: 'Ebbinghaus curve', def: 'Rapid initial forgetting, then a long flattening. Measured on nonsense syllables learned alone, so the exact shape does not transfer to meaningful classroom material — the principle does.' },
            { term: 'Proactive interference', def: 'Old learning blocks new: last year’s formula keeps coming instead of this year’s.' },
            { term: 'Retroactive interference', def: 'New learning disrupts old: after teaching the second method, the first becomes less reliable.' },
            { term: 'Context-dependent memory', def: 'Recall is better in the encoding context. An argument for varying where and how material is practised, not for taking exams in the classroom you learned in.' },
            { term: 'Encoding specificity', def: 'The cue at retrieval must match the cue at encoding. Practise with the cues the assessment will give.' },
            { term: 'Consolidation', def: 'Stabilisation over hours and days, with sleep playing a documented role. A reason that cramming the night before costs twice.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Interference is why interleaving feels hard', text: 'Teaching two similar methods close together creates interference, which is unpleasant and productive: students have to discriminate between them, which is exactly the skill the exam requires. Teaching them in separate blocks removes the interference and the learning.' },
      ],
    },
    {
      id: 'classroom',
      title: 'Designing a scheme of work around memory',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Decide what must be remembered', body: 'A short list per unit of the knowledge that later work depends on. Everything cannot be retained, and pretending otherwise produces revision lists nobody uses.' },
            { title: '2. Encode it properly first', body: 'Meaning before memorising: examples, non-examples, a diagram, an explanation in their own words.' },
            { title: '3. Schedule the returns', body: 'Next lesson, next week, next month, next term. Write the dates into the scheme rather than leaving it to revision season.' },
            { title: '4. Retrieve rather than review', body: 'Quiz, brain dump, blank diagram, past paper from memory. Looking back over notes is encoding dressed as retrieval.' },
            { title: '5. Vary the cue', body: 'Ask for it in different forms: definition to term, term to definition, in a diagram, in a problem, in an essay sentence.' },
            { title: '6. Check at a delay, not at the end', body: 'The end-of-lesson check tells you about retrieval strength today. A delayed check tells you whether to move on.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Make quizzing low stakes and frequent enough to be unremarkable.',
            'Teach students why spacing feels worse and works better.',
            'Use cumulative assessment so earlier material keeps being retrieved.',
            'Allow relearning: a student who has forgotten has not lost everything.',
          ],
          dont: [
            'Equate confident recognition with knowledge.',
            'Teach two confusable things one after the other without contrasting them explicitly.',
            'Leave retention to a revision programme in the final term.',
            'Treat forgetting as a failure of character.',
          ],
        },
      ],
    },
  ],
  sources: [
    'Bjork, R. A. & Bjork, E. L. (1992). A new theory of disuse and an old theory of stimulus fluctuation.',
    'Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17(3).',
    'Baddeley, A., Eysenck, M. W. & Anderson, M. C. (2020). Memory, 3rd edition.',
    'Dunlosky, J. et al. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1).',
  ],
  related: ['teaching/techniques/learning-strategies/retrieval-practice', 'teaching/techniques/learning-strategies/spaced-practice', 'teaching/theories/desirable-difficulties', 'teaching/theories/cognitivism'],
}

export default guide
