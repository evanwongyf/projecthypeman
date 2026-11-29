import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Philosophy for Children, started by Matthew Lipman in the 1970s, turns a class into a community of enquiry: a stimulus, student-generated questions, a vote, and a facilitated discussion in which the teacher asks almost nothing except for reasons. It is one of the few whole-class discussion methods with randomised evaluation evidence, and one of the easiest to run badly.',
  nutshell: [
    'Structure: **stimulus → thinking time → student questions → choose one → enquiry → review**.',
    'The teacher is a **facilitator who presses for reasons, examples and counter-examples**, not a source of answers.',
    'Lipman’s four dimensions of thinking: **critical, creative, caring, collaborative**.',
    'The EEF trial in England found **small gains in reading and maths**, concentrated among disadvantaged pupils; a later larger trial found **no significant effect**, which is the usual scaling pattern.',
    'Value beyond attainment: **talk, reasoning, listening and the experience of changing your mind in public**.',
  ],
  sections: [
    {
      id: 'session',
      title: 'The shape of a session',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Settle and remind', body: 'Circle, ground rules visible: one voice, reasons, build on each other, you may change your mind.' },
            { title: '2. Stimulus', body: 'A picture book, short story, image, object, news item or video. It should be ambiguous rather than instructive.' },
            { title: '3. Thinking time and question making', body: 'Silence, then pairs or small groups write questions. The questions belong to the students; the teacher does not improve them.' },
            { title: '4. Airing and voting', body: 'Questions displayed, briefly explained by their authors, then a vote. Voting is part of the method: the class owns the agenda.' },
            { title: '5. Enquiry', body: 'Twenty to thirty minutes of discussion. The facilitator asks for reasons, examples, counter-examples, distinctions and agreement or disagreement with named peers.' },
            { title: '6. Last words and review', body: 'A round of final thoughts with no replies, then a short review of how well the community thought together.' },
          ],
        },
        {
          t: 'example',
          title: 'Facilitator moves, and nothing else',
          lines: [
            { label: 'Press for reason', text: '“What makes you say that?”' },
            { label: 'Ask for an example', text: '“Can you think of a case where that would be true?”' },
            { label: 'Ask for a counter-example', text: '“Is there a case where it would not be?”' },
            { label: 'Seek a distinction', text: '“Is that the same as what Maya said, or different?”' },
            { label: 'Invite disagreement', text: '“Does anyone see it differently? Say who you are disagreeing with.”' },
            { label: 'Hold the silence', text: 'Wait. Ten seconds feels like a minute, and it is where the thinking happens.' },
          ],
        },
      ],
    },
    {
      id: 'questions',
      title: 'What makes a question philosophical',
      blocks: [
        {
          t: 'table',
          head: ['Type', 'Example', 'Can it be resolved by?'],
          rows: [
            ['Factual', 'How long do elephants live?', 'Looking it up — not for enquiry'],
            ['Interpretive', 'Why did the character leave?', 'Evidence in the text — good for English, not for enquiry'],
            ['Evaluative but shallow', 'Was that mean?', 'Quick agreement — can be opened up'],
            ['Philosophical', 'Is it ever right to break a promise?', 'Reasoning and argument — the target'],
            ['Philosophical', 'Can something be alive if it never moves?', 'Conceptual analysis — excellent with young children'],
            ['Philosophical', 'Would you still be you if you forgot everything?', 'Reasoning about identity — works from about age eight'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Teach question types explicitly', text: 'Children generate better enquiry questions when they have been taught the difference between a question with a findable answer and one that needs argument. Ten minutes on this once a term improves every session afterwards.' },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evidence shows',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The 2015 EEF trial', body: 'Around 3,000 pupils; reported gains equivalent to roughly two months in reading and maths, larger for disadvantaged pupils, with teachers reporting improved confidence and listening.' },
            { title: 'The 2021 re-trial', body: 'A larger effectiveness trial found no significant impact on attainment. The pattern — promising efficacy trial, null effectiveness trial — is common and is a lesson about scaling, not a refutation of the approach.' },
            { title: 'Other outcomes', body: 'Studies report effects on reasoning quality, classroom talk and self-esteem, though with weaker designs than the attainment trials.' },
            { title: 'What likely matters', body: 'Facilitation quality, frequency (weekly, sustained over at least a year) and whether the ground rules are genuinely established.' },
            { title: 'Why it might work', body: 'Extended exploratory talk, exposure to reasoning vocabulary, and practice at holding and revising a position — the same mechanisms as in dialogic teaching.' },
            { title: 'Honest expectation', body: 'Run it for the talk and the reasoning, which are reliably improved. Treat any attainment gain as a bonus.' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'Running it without the usual failures',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Keep the questions genuinely the students’, even when they choose the one you did not want.',
            'Insist on reasons every time, including from confident students.',
            'Use a circle, so students address each other rather than the teacher.',
            'Review how the community thought, not just what it concluded.',
            'Run it weekly for a year; short bursts achieve little.',
          ],
          dont: [
            'Answer the question yourself, however tempting.',
            'Correct a factual error mid-enquiry unless it derails everything; note it and address it afterwards.',
            'Let it become a debate with winners.',
            'Use it as a wet-break activity. It needs the same planning as any other lesson.',
          ],
        },
        { t: 'quote', text: 'The aim is not that children do philosophy. It is that they experience thinking as something done together, out loud, with reasons.', by: 'The claim at its most defensible' },
      ],
    },
  ],
  sources: [
    'Lipman, M. (2003). Thinking in Education, 2nd edition. Cambridge University Press.',
    'Education Endowment Foundation (2015, 2021). Philosophy for Children: evaluation reports.',
    'SAPERE. Handbook for Philosophy for Children practitioners.',
    'Trickey, S. & Topping, K. J. (2004). Philosophy for children: a systematic review. Research Papers in Education.',
  ],
  related: ['teaching/taxonomies/talk-types', 'teaching/techniques/questioning/socratic', 'teaching/subjects/talk', 'teaching/philosophies/existentialism-and-humanism'],
}

export default guide
