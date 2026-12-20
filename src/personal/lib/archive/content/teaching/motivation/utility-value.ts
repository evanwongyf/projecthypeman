import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Telling pupils why a subject matters is one of the oldest moves in teaching and one of the least effective. The utility-value intervention inverts it: the pupil writes, in their own words, how something in the course connects to their own life. Harackiewicz and colleagues ran it double-blind across four semesters of introductory biology with 1,040 students and closed **61% of the achievement gap** between first-generation under-represented-minority students and their peers — half a grade point, d = 0.55. In the same paper, a values-affirmation intervention produced nothing.',
  nutshell: [
    'The pupil **generates** the connection in writing. Being told the material is relevant is a different and weaker thing.',
    'Hulleman & Harackiewicz (2009), Science: raised interest and grades **for pupils with low success expectations**.',
    'Harackiewicz et al. (2016): N = 1,040, double-blind. Control gap **0.84** grade points (d = 0.98); treatment effect **0.51** points (d = 0.55); gap closed **61%**.',
    'The effect is an **interaction**, not a main effect. It is concentrated where expectancy or prior performance is low.',
    '**Word count was the only significant mediator.** The pupils who benefited wrote more.',
    'The same 2016 study found **no effect** for values affirmation — a nonreplication reported by the authors themselves.',
  ],
  sections: [
    {
      id: 'the-intervention',
      title: 'What the pupils actually do',
      blocks: [
        {
          t: 'callout',
          tone: 'tip',
          title: 'The whole technique, in one line',
          text: 'Pupils write, in their own words, about how something in the course connects to their own life. **Not** a lecture on why the subject matters — the pupil has to generate the connection.',
        },
        {
          t: 'terms',
          items: [
            { term: 'Utility value', def: 'In expectancy-value theory, the component of task value concerned with **usefulness to the person\u2019s own goals** — as distinct from intrinsic interest, attainment value (what doing it says about who I am), and cost.' },
            { term: 'Generated versus communicated', def: 'Generated: the pupil writes the connection. Communicated: the teacher states it. Studies in which relevance is *told* have not produced the same pattern, and for low-confidence pupils being told can backfire — it can read as a claim they have to live up to.' },
            { term: 'Expectancy moderation', def: 'The effect is largest for pupils who do **not** expect to succeed. For confident, well-prepared pupils there is little or nothing. This is why an average effect across a class understates it for some and overstates it for others.' },
          ],
        },
        {
          t: 'example',
          title: 'The kind of writing that counts',
          lines: [
            { label: 'Prompt', text: 'Choose a concept from the last two weeks and write a short piece — a paragraph, or a letter to someone you know — explaining how it connects to your own life or to something you care about.' },
            { label: 'A connection that works', text: '"Osmosis is why my grandmother has to watch her salt. The dialysis nurse explained the fluid thing to us and I did not understand it until this week." The pupil found it; nobody handed it to them.' },
            { label: 'A connection that works', text: '"Natural selection is the same argument my uncle makes about why his antibiotics stopped working. I think he is right but for the wrong reason."' },
            { label: 'What does not count', text: 'A teacher\u2019s slide headed "Why biology matters for your future career". That is the communicated version, and it is not what was tested.' },
          ],
        },
      ],
    },
    {
      id: 'the-evidence',
      title: 'Two studies, ten years apart',
      blocks: [
        { t: 'class-lab', viz: 'utility-gap' },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'Hulleman & Harackiewicz (2009), Science',
              body: 'A randomised field experiment in high school science. Abstract, verbatim: *"A relevance intervention, which encouraged students to make connections between their lives and what they were learning in their science courses, increased interest in science and course grades for students with low success expectations."* The moderation by expectancy is in the abstract itself — the effect was never claimed for everyone.',
              tag: 'high school',
            },
            {
              title: 'Harackiewicz et al. (2016), JPSP',
              body: 'Introductory biology, four semesters, **double-blind** randomised. N = 1,040. In the control condition the gap between first-generation under-represented-minority pupils and the rest was **0.84 grade points (d = 0.98)**. The intervention raised FG-URM performance by **0.51 grade points (d = 0.55)**, closing **61%** of that gap. Across URM pupils overall the effect was 0.20 points (d = 0.23), and the main effect of the intervention was small but significant (β = 0.08, p = .024).',
              tag: 'university',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The mediator is word count',
          text: '**Word count was the only significant mediator.** FG-URM pupils wrote more in the treatment condition (M = 506 words, 95% CI [476.99, 534.49]) than controls, and the intervention effect ran through that engagement. The finding is awkward and valuable: what mediated a half-grade-point gain was not a measured shift in reported value but how much the pupil engaged with the writing. It also tells you what to protect in implementation — the writing, at length, by the pupil.',
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The same paper reports a nonreplication',
          text: 'Harackiewicz et al. (2016) also tested a **values-affirmation** intervention and found **no significant effects**. The authors report it in the same paper as the positive result. Keep the two apart: utility value and values affirmation are different interventions with different evidence, and the frequent conflation of them in staff training does neither any favours.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Running it',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Make it writing, not discussion', body: 'The mediator was word count. A class discussion about relevance is not this intervention and has not been tested as one.' },
            { title: '2. Give a choice of concept', body: 'The pupil picks what to connect. Assigning the concept removes the generative step that the whole effect rests on.' },
            { title: '3. Do it more than once', body: 'The 2016 study spread the writing across a semester rather than running a single session. Treat it as a recurring task, two or three times a term.' },
            { title: '4. Do not mark it for quality of connection', body: 'A mark for a good connection turns a generative task into a performance for the teacher, and pupils will write what they think you want. Mark for completion if at all.' },
            { title: '5. Expect nothing from the confident pupils', body: 'The effect is an interaction. Pupils who already expect to do well have little to gain. That is not a failure of implementation.' },
            { title: '6. Never substitute telling them', body: 'This is the single most common corruption of the technique, and for low-confidence pupils it can make things worse.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Let the pupil choose the concept and find the connection.',
            'Ask for a real piece of writing — a paragraph at least.',
            'Repeat it across the term.',
            'Keep the stakes low or absent.',
          ],
          dont: [
            'Deliver a "why this subject matters" lesson and call it utility value.',
            'Quote a half-grade-point effect as though it applied to every pupil.',
            'Confuse it with values affirmation, which did not work in the same study.',
            'Expect it to substitute for teaching the content well.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'What to be careful about',
      blocks: [
        {
          t: 'list',
          items: UTILITY_CAVEATS(),
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'Why the design is unusually strong',
              body: 'Double-blind, randomised, four semesters, N = 1,040, in a real course with real grades as the outcome — and the authors published a null result for a second intervention alongside the positive one. By the standards of motivational field research this is about as good as the evidence gets.',
              tag: 'strength',
            },
            {
              title: 'Why the effect may still be fragile',
              body: 'Large, well-publicised social-psychological interventions have a history of shrinking under replication at scale. The mediator being word count rather than measured value is consistent with the effect being about engagement with a writing task — which may be more sensitive to how it is introduced than a value mechanism would be.',
              tag: 'caution',
            },
            {
              title: 'The interaction is the point',
              body: 'Reporting this as "writing about relevance raises grades by half a point" is wrong. It raises grades by about half a point **for first-generation under-represented-minority pupils in introductory biology**. For a confident pupil the honest estimate is close to zero.',
              tag: 'how to cite it',
            },
            {
              title: 'Where to use it first',
              body: 'A course with a visible attainment gap and a cohort that does not expect to succeed in it. That is the condition under which both studies found their effect, and it is a recognisable description of a great many classes.',
              tag: 'targeting',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/motivation/motivation-frameworks', note: 'expectancy-value, where utility value is one component' },
            { path: 'teaching/motivation/intrinsic-motivation', note: 'the component this is not' },
            { path: 'teaching/motivation/implementation-intentions', note: 'what to add once the goal is held' },
            { path: 'teaching/equity/primary-and-secondary-effects', note: 'the gap this is trying to close, decomposed' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Hulleman, C. S., & Harackiewicz, J. M. (2009). Promoting interest and performance in high school science classes. Science, 326(5958), 1410–1412. Abstract read directly (PubMed 19965759); the full text was not obtained for this page.',
    'Harackiewicz, J. M., Canning, E. A., Tibbetts, Y., Priniski, S. J., & Hyde, J. S. (2016). Closing achievement gaps with a utility-value intervention: disentangling race and social class. Journal of Personality and Social Psychology, 111(5), 745–765. Read in full; all 2016 figures on this page are from it.',
    'Eccles, J. S., & Wigfield, A. (2002). Motivational beliefs, values, and goals. Annual Review of Psychology, 53, 109–132.',
    'Canning, E. A., & Harackiewicz, J. M. (2015). Teach it, don\u2019t preach it: the differential effects of directly-communicated and self-generated utility-value information.',
  ],
  related: [
    'teaching/motivation/motivation-frameworks',
    'teaching/motivation/intrinsic-motivation',
    'teaching/motivation/designing-for-motivation',
    'teaching/motivation/implementation-intentions',
    'teaching/equity/primary-and-secondary-effects',
  ],
}

function UTILITY_CAVEATS(): string[] {
  return [
    'The effect is an **interaction**, not a main effect. It is concentrated in pupils with low expectations of success or low prior performance; for confident, well-prepared pupils there is little or nothing.',
    'A main effect of the intervention did appear in the 2016 study (β = 0.08, p = .024), but it is small beside the FG-URM effect.',
    'The writing has to be generated by the pupil. Studies in which relevance is *told* to pupils have not produced the same pattern, and for low-confidence pupils being told can backfire.',
    'Most of the strong evidence is from US high school science and introductory university biology.',
  ]
}

export default guide
