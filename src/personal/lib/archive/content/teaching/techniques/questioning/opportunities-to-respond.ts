import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Ask a class of thirty a question, take a hand, get an answer. Do that twenty times in a lesson and you have produced twenty responses — which is two thirds of one response per pupil, for the whole lesson. Change nothing about the questions and let everybody answer each one, and the same twenty questions produce six hundred responses. This is not a pedagogical insight; it is division. But it is the division that most classroom questioning fails, and the research literature on opportunities to respond is largely an attempt to put a number on how much it costs.',
  nutshell: [
    'An **opportunity to respond** is a teacher prompt that calls for an observable academic answer from a pupil.',
    'With hands up, the rate per *pupil* is the rate per *class* divided by the class size. That is the whole argument.',
    'The conventional targets: **4–6 responses per minute for new material** at about 80% accuracy, **8–12 per minute for review** at about 90%.',
    'Those targets are attributed to the Council for Exceptional Children (1987) — which is a **professional-development manual, not a study**. Treat them as a practice convention.',
    'Response cards have a real meta-analytic literature: Randolph (2007) over 18 studies, updated by Marsh et al. (2021) over 29.',
    'The published effect sizes for Randolph (2007) **disagree across secondary sources**, and this page says so rather than picking one.',
    'The reliable finding is directional: more responding, more achievement and participation, less off-task behaviour.',
  ],
  sections: [
    {
      id: 'the-arithmetic',
      title: 'The arithmetic',
      blocks: [
        { t: 'class-lab', viz: 'otr-rate' },
        {
          t: 'math',
          tex: 'R_{\\text{pupil}} \\;=\\; \\frac{p \\times m \\times k}{n}',
          caption:
            'Responses per pupil over a stretch of questioning. This is arithmetic rather than a research finding, and it is given here because the arithmetic is what the research is about.',
          plain:
            'Multiply the prompts per minute by the minutes, multiply by how many pupils answer each prompt, and divide by the number of pupils.',
          where: [
            { sym: 'R_{\\text{pupil}}', def: 'responses produced by one pupil' },
            { sym: 'p', def: 'prompts per minute' },
            { sym: 'm', def: 'minutes of questioning' },
            { sym: 'k', def: 'pupils who answer each prompt — 1 with hands up, n with a whole-class format' },
            { sym: 'n', def: 'pupils in the class' },
          ],
          syntax: [
            { sym: '\\frac{a}{b}', say: 'a divided by b' },
            { sym: 'p \\times m', say: 'the total number of prompts' },
          ],
          worked: {
            title: 'Hands up against mini-whiteboards',
            steps: [
              'Hands up: p = 2, m = 10, k = 1, n = 30.',
              'R = (2 × 10 × 1) ÷ 30 = 0.67 responses per pupil, for the whole ten minutes.',
              'Mini-whiteboards: the prompts are slower, so p = 1.6, but k = n = 30.',
              'R = (1.6 × 10 × 30) ÷ 30 = 16 responses per pupil.',
              'Fewer questions asked. Twenty-four times as many answered.',
            ],
            why: [
              'With hands up, k = 1 no matter how big the class is, so R falls as n rises. The bigger your class, the less each pupil answers.',
              'With a whole-class format, k = n, and n cancels: R depends only on how many prompts you give. Class size stops mattering.',
              'This is why the format change is worth more than any improvement in the questions themselves.',
            ],
            answer:
              'The cancellation of n is the point. A whole-class response format makes the rate per pupil independent of class size.',
          },
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'What counts as an opportunity to respond',
          text: 'An observable academic response to a teacher prompt. Writing an answer on a whiteboard counts. Saying it chorally counts. Nodding does not, and neither does listening to a classmate answer — which is the entire difficulty with hands up, and is not a claim that listening has no value.',
        },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evidence does and does not say',
      blocks: [
        {
          t: 'table',
          caption: 'Response cards: the meta-analytic record.',
          head: ['Source', 'Scope', 'Reported'],
          rows: [
            ['Randolph (2007), Journal of Positive Behavior Interventions 9(2), 113–128', '18 articles, theses or dissertations', 'Test achievement, quiz achievement, participation, intervals of off-task behaviour'],
            ['Marsh, Cumming, Randolph & Michaels (2021)', 'Updated to cover 2005–2019, 29 studies', 'The Visible Learning database records 0.73 for this update'],
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The effect sizes do not agree, and this page will not pretend otherwise',
          text: 'Randolph (2007) is cited by one secondary source for d = 1.08 on achievement; by another for 0.72 participation, 0.54 achievement and 0.67 disruptive behaviour — and that source gives the study count as 24 rather than 18; and by the Visible Learning database for 0.38 across 18 studies. The abstract itself says 18 studies. The full text was not obtainable for this page, so no single figure is quoted here as the answer. What is consistent across every version is the **direction**: achievement up, participation up, off-task behaviour down.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'The "4 to 6 per minute" figure',
              body: 'Universally attributed to the Council for Exceptional Children (1987): 4–6 responses per minute of new material at around 80% accuracy, 8–12 per minute for review at around 90%. The earliest readily verifiable relay is Gunter, Reffel, Barnett, Lee and Patrick (2004), and the CEC source is a professional-development manual rather than a study.',
              tag: 'the number everyone quotes',
            },
            {
              title: 'Which means what, exactly',
              body: 'It means the figure is a professional convention with a long citation chain, not an experimental result with a confidence interval. It is still a useful target — a lesson running at 0.07 responses per pupil per minute is not failing to hit 4; it is two orders of magnitude away. But do not present it as a finding.',
              tag: 'how to use it',
            },
            {
              title: 'Variants in the literature',
              body: 'Some sources give the review figure as 9–12 rather than 8–12, and cite Sutherland & Wehby (2001) instead of CEC. The spread tells you something about how carefully the number has been handled.',
              tag: 'provenance',
            },
            {
              title: 'What is solidly established',
              body: 'That response-card formats raise participation and achievement and reduce off-task behaviour relative to hand-raising, across two meta-analyses and a sizeable single-case literature. The size is uncertain. The sign is not.',
              tag: 'the safe claim',
            },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'The objections',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'Rate is not quality',
              body: 'Twelve responses a minute is achievable with twelve trivial questions. The measure counts responses, not thinking, and a teacher optimising the measure will produce exactly what the measure rewards. This is a Goodhart problem, and it is the serious objection.',
              tag: 'the real risk',
            },
            {
              title: 'Much of the base is single-case',
              body: 'The response-card literature leans heavily on single-case experimental designs with small numbers of pupils, often in special-education settings. That is a legitimate design with its own standards, but it is not a randomised trial and the effect sizes are computed differently.',
              tag: 'methodology',
            },
            {
              title: 'It competes with think time',
              body: 'Raising the response rate shortens the gap between question and answer. Rowe\u2019s work on wait time pushes the other way, and for good reason. The resolution is that they apply to different questions: a recall question wants rate, a reasoning question wants silence.',
              tag: 'the tension',
            },
            {
              title: 'Public answering has a cost',
              body: 'Choral response and raised boards make every pupil\u2019s answer visible, including the wrong ones. Mini-whiteboards held at the chest, shown on a signal, are the usual mitigation, and it is a real design decision rather than a detail.',
              tag: 'the pupils\u2019 side',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Hands up means the class is engaged"',
          text: 'Hands up tells you that some pupils are willing to answer. It is, structurally, a device by which the pupils who already know get the practice and the pupils who do not get to watch. That is the inverse of what you want, and no amount of enthusiasm in the room changes the division.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Raising the rate without lowering the quality',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Count once', body: 'Record ten minutes of your own questioning and count the responses. Divide by the class size. Most teachers are shocked by the number, and the shock is the useful part.' },
            { title: '2. Separate your question types', body: 'Which of your questions are checking recall, and which are asking for reasoning? Only the first kind wants a high rate.' },
            { title: '3. Give the recall questions a whole-class format', body: 'Mini-whiteboards, choral response, a show of fingers, a hinge question with ABCD cards. Every pupil answers every prompt and you can see the distribution.' },
            { title: '4. Give the reasoning questions wait time instead', body: 'Three seconds of silence, then cold call. Here the rate is supposed to be low; what you are buying is the length and quality of the answer.' },
            { title: '5. Watch the accuracy, not just the rate', body: 'The convention pairs 4–6 per minute with about 80% accuracy for new material. A high rate with 50% accuracy means the material is not ready to be drilled; a high rate with 98% means you have moved on too slowly.' },
            { title: '6. Use what you see', body: 'The point of a whole-class format is that you get a reading of the room every prompt. If you do not change anything in response to what the boards show, you have bought the responses and thrown away the information.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Work out your own responses-per-pupil figure before changing anything.',
            'Hold boards down, reveal on a signal, so nobody copies and nobody is last.',
            'Keep hands up for volunteering an idea, and take it off the table for checking understanding.',
            'Pair a high-rate recall phase with a low-rate reasoning phase in the same lesson.',
          ],
          dont: [
            'Treat 4–6 per minute as an inspection target. It is a convention from a 1987 manual.',
            'Raise the rate by lowering the demand until every question is guessable.',
            'Quote a specific effect size for Randolph (2007). The sources disagree.',
            'Use choral response for anything where being publicly wrong would cost a pupil something.',
          ],
        },
        {
          t: 'example',
          title: 'One lesson, counted',
          lines: [
            { label: 'Before', text: 'Twenty-five minutes of questioning, hands up, roughly two questions a minute, class of 29. Fifty responses in total. 1.7 per pupil. Eleven pupils answered nothing.' },
            { label: 'The change', text: 'The first twelve minutes become mini-whiteboards: eighteen prompts, every pupil answers each. The remaining thirteen minutes stay as they were, for the discussion questions.' },
            { label: 'After', text: '18 × 29 = 522 responses in the first phase, plus about 26 in the second. 18.9 per pupil. And the teacher has eighteen readings of where the class is, rather than eighteen readings of where the keenest pupil is.' },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/questioning/questioning', note: 'the wider questioning repertoire' },
            { path: 'teaching/techniques/questioning/checking-understanding', note: 'what to do with what the boards show you' },
            { path: 'teaching/techniques/questioning/hinge-questions', note: 'the question type built for a whole-class response' },
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'why producing an answer is worth more than hearing one' },
            { path: 'teaching/classroom-management/proactive-strategies', note: 'the off-task behaviour half of the finding' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Randolph, J. J. (2007). Meta-analysis of the research on response cards: effects on test achievement, quiz achievement, participation, and off-task behavior. Journal of Positive Behavior Interventions, 9(2), 113–128. Abstract obtained; full text not obtained.',
    'Marsh, R. J., Cumming, T. M., Randolph, J. J., & Michaels, S. (2021). Updated meta-analysis of the research on response cards. Reported figure from the Visible Learning database.',
    'Council for Exceptional Children (1987), as cited in Gunter, P. L., Reffel, J. M., Barnett, C. A., Lee, J. L., & Patrick, J. (2004). Academic response rates in elementary school classrooms. Education and Treatment of Children, 27(2), 105–113.',
    'Sutherland, K. S., & Wehby, J. H. (2001). Exploring the relationship between increased opportunities to respond to academic requests and the academic and behavioral outcomes of students with EBD. Remedial and Special Education, 22(2), 113–121.',
    'Rowe, M. B. (1986). Wait time: slowing down may be a way of speeding up. Journal of Teacher Education, 37(1), 43–50.',
  ],
  related: [
    'teaching/techniques/questioning/questioning',
    'teaching/techniques/questioning/checking-understanding',
    'teaching/techniques/questioning/hinge-questions',
    'teaching/techniques/learning-strategies/retrieval-practice',
    'teaching/classroom-management/proactive-strategies',
    'teaching/theories/goodharts-law',
  ],
}

export default guide
