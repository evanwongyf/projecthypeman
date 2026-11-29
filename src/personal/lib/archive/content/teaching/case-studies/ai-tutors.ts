import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Benjamin Bloom’s 1984 “two sigma problem” asked why one-to-one tutoring produces results so far beyond ordinary classrooms, and whether anything scalable could match it. Intelligent tutoring systems have been attempting the answer for forty years, and large language models have revived the claim. The evidence is better than the sceptics expect and much weaker than the marketing claims.',
  nutshell: [
    'Bloom reported tutored students outperforming classroom students by about **two standard deviations**; later work suggests the real figure is **smaller**, though human tutoring remains among the strongest interventions known.',
    'Classic **intelligent tutoring systems** (Cognitive Tutor, ASSISTments, ALEKS) have real, replicated effects of roughly **0.2 to 0.4** standard deviations in mathematics.',
    'Early **LLM tutor** studies show promise for engagement and for some learning gains, with serious caveats: hallucination, answer-giving, and short study durations.',
    'The mechanism that matters is **immediate, specific feedback on a well-specified task** — not conversation.',
    'The risk specific to generative tools: **students outsource the thinking**, which feels like help and removes the learning.',
  ],
  sections: [
    {
      id: 'twosigma',
      title: 'The two-sigma claim, revisited',
      blocks: [
        { t: 'p', text: 'Bloom’s 1984 paper summarised studies by his doctoral students in which students tutored one to one with mastery learning outperformed conventional classes by around two standard deviations. The figure became famous. Later reviewers have noted small samples, short durations, researcher-designed outcome measures and selective comparison conditions, and estimates from modern tutoring trials cluster far lower — though still high by the standards of education interventions.' },
        {
          t: 'bars',
          title: 'Effect sizes for tutoring and tutoring-like interventions',
          unit: 'standard deviations',
          refs: [{ at: 0.4, label: 'large for education' }],
          items: [
            { label: 'Bloom (1984), reported', value: 2.0, note: 'Rarely replicated at this magnitude' },
            { label: 'Human one-to-one tutoring, modern meta-analyses', value: 0.37, lo: 0.3, hi: 0.45, note: 'Nickow, Oreopoulos and Quan: teacher and paraprofessional tutoring strongest' },
            { label: 'Small-group tutoring (2–4)', value: 0.3, lo: 0.2, hi: 0.4 },
            { label: 'Intelligent tutoring systems (maths)', value: 0.3, lo: 0.15, hi: 0.45, note: 'Varies widely by system and implementation' },
            { label: 'Volunteer tutoring, lightly trained', value: 0.15, lo: 0.05, hi: 0.25 },
          ],
          caption: 'Indicative central estimates from the main syntheses. The ordering is stable; the precise values are not.',
        },
      ],
    },
    {
      id: 'its',
      title: 'What classic intelligent tutoring systems got right',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'A model of the domain', body: 'Cognitive Tutor was built on a cognitive model of how students solve algebra problems, including their characteristic errors. The system knows what step is next and why a student is wrong.' },
            { title: 'Step-level feedback', body: 'Feedback on each step rather than the final answer, immediately. This is the active ingredient in most of the evidence.' },
            { title: 'Mastery before progression', body: 'Knowledge tracing estimates mastery of each skill and holds the student until it is reached.' },
            { title: 'Hint hierarchies', body: 'Graduated hints, from a nudge to the answer, with the system recording how much help was needed.' },
            { title: 'Narrow by design', body: 'They work best in well-structured domains — algebra, physics, programming, grammar — and poorly in essay writing or interpretation.' },
            { title: 'Implementation still decides', body: 'The same system produces strong effects in one evaluation and none in another, depending on time allocated, teacher integration and whether students actually used it.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'The most useful finding for a teacher', text: 'What makes tutoring powerful is not individual attention in general; it is feedback at the level of the step, at the moment of the error, with the next task adjusted to the result. Any classroom routine that approximates this — live marking, mini-whiteboards, hinge questions, structured peer checking — borrows the same mechanism.' },
      ],
    },
    {
      id: 'llm',
      title: 'Large language model tutors',
      blocks: [
        {
          t: 'table',
          head: ['Claim', 'Current state of evidence'],
          rows: [
            ['They can explain almost anything at any level', 'Largely true, and genuinely new — but fluency is not accuracy'],
            ['They raise learning outcomes', 'Early studies are mixed to cautiously positive; several show gains for engagement and for well-structured practice, with few long-run or large-scale results yet'],
            ['They can replace a teacher', 'No evidence supports this; the classroom functions a tutor does not perform — motivation, accountability, relationship, assessment — are not incidental'],
            ['They can harm learning', 'Yes, where students obtain answers rather than guidance: one widely discussed study found students with unrestricted model access performed worse on a later unaided test than those without'],
            ['Tutor-mode systems help', 'Products restricted to Socratic prompting and refusing to give answers are a direct response to the finding above; evidence is still thin'],
            ['They widen or narrow gaps', 'Unknown, and it will depend on access, prompting skill and how schools regulate use — the two effects run in opposite directions'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The fluency trap', text: 'A confident, well-written wrong explanation is more dangerous in education than an obviously wrong one, because novices cannot evaluate it. The students least able to detect an error are exactly those being encouraged to learn from the system unsupervised.' },
      ],
    },
    {
      id: 'practice',
      title: 'Using these tools sensibly in a school',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Use adaptive practice systems for well-structured, high-volume practice: arithmetic fluency, grammar, vocabulary, retrieval.',
            'Keep the teacher in the loop: review the system’s data weekly and act on it in class.',
            'Teach students how to use a model as a tutor — asking for a hint, not an answer; asking it to question them; checking its claims.',
            'Protect some assessment that is unaided and in class, so you know what students can do alone.',
            'Evaluate locally with a simple before-and-after and a comparison group where possible.',
          ],
          dont: [
            'Buy on the promise of personalisation without asking what the system’s model of learning is.',
            'Let a generative tool mark work that decides a student’s pathway.',
            'Assume engagement data is learning data; time on platform is not progress.',
            'Deploy without a policy on data, age limits and acceptable use.',
          ],
        },
        { t: 'quote', text: 'Bloom’s question was never “can a machine talk to a student”. It was “can we give every student immediate, accurate feedback on the step they are on”. That is still the test.', by: 'The framing worth keeping' },
      ],
    },
  ],
  sources: [
    'Bloom, B. S. (1984). The 2 sigma problem. Educational Researcher, 13(6).',
    'Nickow, A., Oreopoulos, P. & Quan, V. (2020). The impressive effects of tutoring on preK-12 learning: a meta-analysis. NBER.',
    'VanLehn, K. (2011). The relative effectiveness of human tutoring, intelligent tutoring systems and other tutoring systems. Educational Psychologist, 46(4).',
    'Bastani, H. et al. (2024). Generative AI can harm learning. Working paper, University of Pennsylvania.',
  ],
  related: ['teaching/case-studies/moocs', 'teaching/techniques/instruction/mastery', 'teaching/assessment/feedback', 'teaching/concepts/technology-frameworks'],
}

export default guide
