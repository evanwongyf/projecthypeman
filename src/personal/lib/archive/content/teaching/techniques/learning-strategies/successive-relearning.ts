import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Retrieval practice works. Spacing works. Successive relearning is what you get when you stop treating them as two separate recommendations and combine them with a rule: practise retrieving each item until you get it right, stop that item for the day, and come back to it on another day. Rawson and Dunlosky\u2019s classroom studies put the resulting gain at around ten percentage points on real course exams — and, twenty-four days later, over 60% recall against under 20% for business as usual. It is also the technique with the clearest published ceiling: on novel problem solving, d = 0.28.',
  nutshell: [
    'Definition: **retrieval to a criterion, repeated across sessions on separate days**. Not retrieval in general; not spacing in general.',
    'The criterion is what makes it relearning rather than revision: one correct recall drops the item **for that session only**.',
    'Course exam gains of about **10 percentage points**, replicated across two courses.',
    'At 24 days: **over 60%** of relearned concepts recalled, **under 20%** for self-directed study.',
    'Spaced restudy on the same schedule helps less. **Retrieval is the active ingredient.**',
    'On probability problem solving: significant but **d = 0.28**, around 50% accuracy. That is the honest limit.',
    'Pupils dislike it before they try it and prefer it afterwards — including reporting *less* anxiety with it.',
  ],
  sections: [
    {
      id: 'the-definition',
      title: 'Why the criterion matters',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Successive relearning', def: 'Retrieval practice to a criterion — correct recall, then drop the item for that session — repeated across several sessions on separate days. The combination, **with a criterion**, is the technique.' },
            { term: 'Criterion', def: 'The rule that ends practice on an item. In the classroom studies it was **one correct recall per session**. An incorrect answer meant the item stayed in the pile and came round again.' },
            { term: 'Relearning', def: 'The item is retrieved again in a later session even though it was answered correctly in the last one. You are not learning it once; you are relearning it repeatedly, from a partly decayed state, which is precisely the condition that produces durable retention.' },
            { term: 'Business as usual', def: 'The comparison in Rawson et al. (2013): pupils studying the same material their own way, for as long as they chose. It is the realistic baseline, not a straw man.' },
          ],
        },
        { t: 'class-lab', viz: 'relearn-schedule' },
        {
          t: 'callout',
          tone: 'note',
          title: 'What the diagram is and is not',
          text: 'The curve is an **illustrative** exponential calibrated to the two published anchors from Rawson, Dunlosky & Sciartelli (2013): one session or a single cram lands near 18% at day 24, three criterion sessions near 62%. The shape between and beyond those points is a teaching device, not a measurement. No forgetting function with this parameterisation appears in the source.',
        },
      ],
    },
    {
      id: 'the-protocol',
      title: 'The protocol as it was actually run',
      blocks: [
        {
          t: 'steps',
          items: RELEARN_PROTOCOL(),
        },
        {
          t: 'example',
          title: 'Year 10 biology, osmosis unit',
          lines: [
            { label: 'Monday (taught)', text: 'Seven key terms go onto cards as they are introduced. Pupils are not told to "revise later" — the cards start today.' },
            { label: 'Tuesday, session 1', text: 'Five minutes. Each card attempted. Three correct, dropped. Four wrong, kept, cycled, eventually all seven correct once. Session ends.' },
            { label: 'Thursday, session 2', text: 'All seven back in the pile — including the ones that were correct on Tuesday. Two are wrong again. Those two are where the learning is.' },
            { label: 'Monday, session 3', text: 'All seven again. Six correct first time. Four minutes total.' },
            { label: 'The exam', text: 'No question asks for a definition. Pupils have to apply the concept to an unseen scenario. This is what Rawson et al. tested, and the gain still appeared.' },
          ],
        },
        {
          t: 'table',
          caption: 'What the classroom studies found. Every row is from a published study; see Sources.',
          head: ['Study', 'Finding'],
          rows: RELEARN_ROWS(),
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Pupils change their minds after using it',
          text: 'In Higham et al. (2022), pupils early in the course judged **restudy** more effective than successive relearning and reported more anxiety when using it. After using both, they judged **successive relearning** more effective and reported *less* anxiety with it. The aversion is to the unfamiliar difficulty, and it does not survive contact with the results.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Where it stops working',
      blocks: [
        {
          t: 'callout',
          tone: 'warn',
          title: 'The problem-solving result is the ceiling',
          text: 'Rawson, Dunlosky & Janes (2020) applied successive relearning to **probability problems** and found a significant advantage on a novel-problem criterion test a week later — at **d = 0.28**, with average performance around 50% or less. Successive relearning is well evidenced for conceptual and definitional content. For procedural problem solving it is a small effect on a low base, and it is not a substitute for worked examples and deliberate practice on the procedure itself.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'The criterion has to be imposed',
              body: 'When pupils decide for themselves when to drop a card, the retrieval benefit on exam performance can disappear. Learners stop too early, on an item they have just seen, and mistake familiarity for retrievability. The rule is the intervention.',
              tag: 'fidelity',
            },
            {
              title: 'Transfer is limited once time is matched',
              body: 'Higham et al. (2022) matched time on task and found the benefit significant on practised terms at 42 days and still significant (smaller) at 68 — but **minimal on transfer and new questions**. The durability claim is stronger than the transfer claim.',
              tag: 'scope',
            },
            {
              title: 'Mostly undergraduates',
              body: 'Introductory psychology, biopsychology, university statistics. Rawson, Wissman & Dunlosky (2021) extended it to eighth graders on statistics concepts, which is the main schools evidence. Younger pupils and the management of the card routine itself are under-studied.',
              tag: 'population',
            },
            {
              title: 'It is a time commitment, not a trick',
              body: 'Three or more sessions on separate days, per unit, maintained across a course. The ten-point gains come from pupils who actually did that. A single enthusiastic week is spaced restudy with extra steps.',
              tag: 'cost',
            },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Is there a criterion, and is it the rule rather than the pupil\u2019s judgement?',
            'Do correct items come **back** in the next session?',
            'Are the sessions at least a day apart, and are there at least three?',
            'Did the cards start when the content was taught, or at revision time?',
            'Is the content conceptual? If it is procedural, what else is carrying the load?',
            'Are pupils recalling the meaning in their own words rather than the exact wording?',
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'the active ingredient' },
            { path: 'teaching/techniques/learning-strategies/spaced-practice', note: 'the schedule' },
            { path: 'teaching/techniques/learning-strategies/interpolated-testing', note: 'retrieval inside a lesson rather than across days' },
            { path: 'teaching/theories/josts-law', note: 'why relearning from a decayed state is worth more' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Dunlosky, J., Greve, M., Badali, S., Wissman, K. T., & Rawson, K. A. Successive relearning. "In the Classroom" chapter (University of New Hampshire copy). Read in full; it is the source of the figures reviewed on this page.',
    'Rawson, K. A., Dunlosky, J., & Sciartelli, S. M. (2013). The power of successive relearning: improving performance on course exams and long-term retention. Educational Psychology Review, 25(4), 523–548.',
    'Janes, J. L., Dunlosky, J., Rawson, K. A., & Jasnow, A. (2020). Successive relearning improves performance on a high-stakes exam in a difficult biopsychology course.',
    'Higham, P. A., Zengel, B., Bartlett, L. K., & Hadwin, J. A. (2022). The benefits of successive relearning on multiple learning outcomes.',
    'Rawson, K. A., Dunlosky, J., & Janes, J. L. (2020). All good things must come to an end: a potential boundary condition on the potency of successive relearning.',
    'Rawson, K. A., Wissman, K. T., & Dunlosky, J. (2021). Successive relearning with eighth-grade students.',
  ],
  related: [
    'teaching/techniques/learning-strategies/retrieval-practice',
    'teaching/techniques/learning-strategies/spaced-practice',
    'teaching/techniques/learning-strategies/interpolated-testing',
    'teaching/theories/desirable-difficulties',
    'teaching/theories/josts-law',
    'teaching/assessment/formative-summative',
  ],
}

function RELEARN_PROTOCOL(): { title: string; body: string }[] {
  return [
    { title: '1. Set the criterion', body: 'One correct recall ends the item for that session. In Rawson et al. (2013) the criterion was applied within each session, across three or more sessions.' },
    { title: '2. Start when the content is introduced', body: 'Pupils began using the cards when the instructor introduced the concepts in class, not at revision time. The schedule only exists if it starts early.' },
    { title: '3. Recall the meaning, not the wording', body: 'Pupils were told they did not need a verbatim copy, and were encouraged to recall the meaning in their own words. Verbatim scoring would turn this into rote copying.' },
    { title: '4. Space the sessions by at least a day', body: 'Three or more sessions, each separated by at least one day. A day is the minimum that produces the decay the relearning works on.' },
    { title: '5. Score honestly, and keep the item if wrong', body: 'An incorrect answer meant the item stayed in the session and came round again. Generous self-scoring quietly removes the criterion.' },
  ]
}

function RELEARN_ROWS(): string[][] {
  return [
    ['Rawson, Dunlosky & Sciartelli (2013) — Introductory Psychology', 'Exam performance up **over 10 percentage points** against a business-as-usual baseline.'],
    ['Rawson et al. (2013) — comparison conditions', 'Spaced **restudy** on the same schedule helped, but less. Self-regulated practice on the same schedule also helped, but less. Retrieval is the active ingredient.'],
    ['Rawson et al. (2013) — delayed test', 'Twenty-four days after the exam: **over 60%** of successively relearned concepts recalled, **under 20%** of those studied the pupils\u2019 own way.'],
    ['Rawson et al. (2013) — transfer', 'No exam question asked for a definition. Pupils had to apply the concept, so the gain was on near transfer, not on the practised format.'],
    ['Janes, Dunlosky, Rawson & Jasnow (2020) — Biopsychology', 'About a **10 percentage point** boost in exam performance, replicating the pattern in a different course.'],
    ['Higham et al. (2022) — time on task matched', 'Significantly more practised terms recalled at **42 days**, still significant though smaller at **68 days**. Benefit minimal on transfer and new questions.'],
    ['Rawson, Dunlosky & Janes (2020) — probability problems', 'Significant advantage on a novel-problem test one week later, but **d = 0.28**, with average performance around 50% or less.'],
  ]
}

export default guide
