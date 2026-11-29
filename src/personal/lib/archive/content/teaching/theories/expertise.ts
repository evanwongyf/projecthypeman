import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Experts do not simply know more than novices; they know it differently, and that difference explains several things teachers find puzzling — why the clearest explanation can fail, why worked examples stop helping, and why being very good at a subject can make you worse at teaching it.',
  nutshell: [
    'Experts hold knowledge in **large chunks organised around deep structure**; novices hold isolated items organised by surface features.',
    'This frees working memory, which is why experts can plan, monitor and notice while performing.',
    'The **curse of knowledge**: once chunked, the steps become invisible, and experts systematically underestimate what a task requires.',
    '**Expertise reversal**: supports that help novices (full worked examples, heavy guidance) start to hinder experts.',
    'Teaching implication: **teach the components explicitly, then fade**, and get a novice to tell you where the explanation broke.',
  ],
  sections: [
    {
      id: 'differences',
      title: 'What actually differs',
      blocks: [
        {
          t: 'table',
          head: ['Dimension', 'Novice', 'Expert'],
          rows: [
            ['Unit of thought', 'Individual facts and steps', 'Chunks: patterns, schemas, scripts'],
            ['Problem sorting', 'By surface features: “the pulley question”', 'By deep structure: “conservation of energy”'],
            ['Working memory load', 'Saturated by the procedure', 'Spare capacity for monitoring and strategy'],
            ['Approach to a new problem', 'Starts calculating immediately', 'Spends longer representing the problem before acting'],
            ['Error detection', 'Often cannot tell a wrong answer from a right one', 'Notices that something is off before knowing why'],
            ['Memory for domain material', 'Ordinary', 'Exceptional for meaningful material, ordinary for random material'],
            ['Transfer', 'Tied to the context of learning', 'Recognises the structure in new contexts'],
          ],
          caption: 'Chase and Simon’s chess work and Chi’s physics-sorting studies are the classic demonstrations of rows two and six.',
        },
      ],
    },
    {
      id: 'curse',
      title: 'The curse of knowledge',
      blocks: [
        { t: 'p', text: 'Once a procedure is chunked, its steps are no longer consciously available. The expert teacher says “just rearrange it” because, for them, there is no sequence of moves to describe — there is one move. Studies of expert tutors find they routinely omit steps they cannot see themselves taking, and that the omitted steps are exactly where novices fail.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Symptom: “just”', body: 'The word “just” in an explanation almost always marks a chunked step that the novice cannot perform. “Just factorise it.” “Just look at the source.”' },
            { title: 'Symptom: timing errors', body: 'Experts badly underestimate how long a task takes a novice, which is why lesson plans overrun in exactly the same place each year.' },
            { title: 'Fix: task analysis', body: 'Write out every step of a task as if for someone who has never done it. Count them. The count is usually two to three times what you expected.' },
            { title: 'Fix: ask a novice', body: 'Have a student think aloud through the task. Where they stop is your missing step.' },
            { title: 'Fix: keep a misconception list', body: 'Record where each cohort breaks, and build the next explanation around those points.' },
            { title: 'Fix: teach with a near-novice', body: 'A trainee or a student who learned it last year often explains the hard part better than the expert, because they can still see it.' },
          ],
        },
      ],
    },
    {
      id: 'reversal',
      title: 'Expertise reversal, and what to do about it',
      blocks: [
        { t: 'p', text: 'Kalyuga and Sweller showed that instructional supports have an expiry date. A fully worked example helps a beginner and wastes an advanced learner’s capacity, because reconciling the given explanation with their own knowledge is itself a load. The same holds for diagrams, prompts, scaffolds and detailed instructions.' },
        {
          t: 'levels',
          caption: 'The guidance that is optimal changes as knowledge grows. Nothing here is a judgement about the learner.',
          items: [
            { name: 'No prior knowledge', body: 'Full worked examples, explicit instruction, heavy modelling, high success rates.' },
            { name: 'Partial', body: 'Completion problems: the example with the last steps removed, then the middle steps.' },
            { name: 'Developing', body: 'Problem pairs — a worked example followed immediately by a near-identical problem to attempt.' },
            { name: 'Secure', body: 'Problems with minimal guidance, interleaved types, self-explanation prompts.' },
            { name: 'Advanced', body: 'Open problems, problem posing, teaching others, deliberate practice on specific weaknesses.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'A practical rule', text: 'If students can already do it with support, remove the support rather than adding more practice with it. Fading is a planning decision, not something that happens on its own.' },
      ],
    },
    {
      id: 'building',
      title: 'How expertise is built',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Knowledge first, in quantity', body: 'Chunks are made of knowledge. There is no shortcut to expertise through strategies alone; strategy instruction works on top of content.' },
            { title: '2. Many varied examples', body: 'Chunks that generalise come from examples that vary in surface and share structure. One context produces context-bound knowledge.' },
            { title: '3. Comparison', body: 'Side-by-side comparison of problems is one of the most efficient ways to make deep structure visible.' },
            { title: '4. Practice to fluency on components', body: 'Automaticity in the sub-skills is what frees capacity for the harder thinking. This is the unglamorous part and it is not optional.' },
            { title: '5. Feedback at the level of structure', body: 'Not only “wrong”, but “you have treated this as a type X problem and it is a type Y”.' },
            { title: '6. Time', body: 'Years, not weeks. The honest expectation to set with students and with yourself.' },
          ],
        },
        { t: 'quote', text: 'The expert sees a position; the novice sees pieces. Teaching is mostly the business of building the positions.', by: 'After Chase and Simon' },
      ],
    },
  ],
  sources: [
    'Chase, W. G. & Simon, H. A. (1973). Perception in chess. Cognitive Psychology, 4.',
    'Chi, M. T. H., Feltovich, P. J. & Glaser, R. (1981). Categorization and representation of physics problems by experts and novices. Cognitive Science, 5.',
    'Kalyuga, S., Ayres, P., Chandler, P. & Sweller, J. (2003). The expertise reversal effect. Educational Psychologist, 38(1).',
    'Nathan, M. J. & Petrosino, A. (2003). Expert blind spot among preservice teachers. American Educational Research Journal.',
  ],
  related: ['teaching/theories/cognitive-load', 'teaching/techniques/instruction/worked-examples', 'teaching/theories/deliberate-practice', 'teaching/concepts/pedagogical-content-knowledge'],
}

export default guide
