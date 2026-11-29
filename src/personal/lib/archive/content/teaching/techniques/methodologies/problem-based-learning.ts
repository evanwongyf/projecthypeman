import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Problem-based learning was invented at McMaster University medical school in the late 1960s for a specific reason: medical graduates knew a great deal of biochemistry and could not diagnose patients. PBL puts the problem first, in small tutorial groups, with the curriculum emerging from what the problem requires. It is the most rigorously studied of the student-centred methodologies, and the findings are nuanced rather than flattering to either side.',
  nutshell: [
    'The structure: a **realistic problem**, a **small group**, a **tutor who facilitates rather than teaches**, and **self-directed study between sessions**.',
    'The seven-jump sequence from Maastricht is the standard protocol, and the protocol is what distinguishes PBL from unstructured group work.',
    'Evidence in medical education: **equal or slightly worse on factual knowledge**, **better on clinical reasoning, application and retention**, and **better rated by students**.',
    'In schools, PBL works where **prior knowledge is sufficient and the facilitation is skilled**, and fails where either is missing.',
    'The crucial variable is **scaffolding**, not freedom: the best results come from heavily structured versions.',
  ],
  sections: [
    {
      id: 'protocol',
      title: 'The seven jumps',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Clarify terms', body: 'The group reads the problem and agrees what the unfamiliar words mean.' },
            { title: '2. Define the problem', body: 'What exactly needs explaining? Stated as a question the group owns.' },
            { title: '3. Brainstorm', body: 'Prior knowledge on the table, including wrong ideas, before anyone looks anything up.' },
            { title: '4. Structure the explanations', body: 'Organise the brainstormed ideas into a tentative model. This is where the group discovers what it does not know.' },
            { title: '5. Formulate learning objectives', body: 'The group writes the questions it will go away and answer. The curriculum is generated here, within the tutor’s guardrails.' },
            { title: '6. Self-study', body: 'Individual research between sessions, using real sources. Typically the largest time investment.' },
            { title: '7. Report and synthesise', body: 'The group reconvenes, teaches each other, resolves the problem and identifies remaining gaps.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Step 3 is the engine', text: 'Activating prior knowledge before looking anything up is what makes the later reading stick — the same mechanism as productive failure and pre-questioning. Groups that skip to research learn far less.' },
      ],
    },
    {
      id: 'evidence',
      title: 'What the research found',
      blocks: [
        {
          t: 'table',
          head: ['Outcome', 'PBL versus conventional teaching'],
          rows: [
            ['Factual knowledge recall', 'Equal or slightly lower'],
            ['Application and clinical reasoning', 'Higher'],
            ['Long-term retention', 'Higher in several studies'],
            ['Student and graduate satisfaction', 'Clearly higher'],
            ['Time and staffing cost', 'Substantially higher: small groups need many tutors'],
            ['Novice learners with little prior knowledge', 'Worse — this is the Kirschner, Sweller and Clark critique, and it holds'],
            ['Scaffolded variants in schools', 'Positive, with effects comparable to other active approaches'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The honest reading', text: 'PBL is well suited to professional education where students already have a knowledge base and need to learn to use it. Transplanted into school classrooms as a general method, without that base and without trained facilitators, it reliably underperforms. The question is never “is PBL good” but “do these students have enough to reason with”.' },
      ],
    },
    {
      id: 'school',
      title: 'Making it work in a school',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Teach the knowledge first', body: 'A compressed explicit unit, then the problem. Inverting the medical model for younger students is usually the right call.' },
            { title: 'Shrink the problem', body: 'One or two lessons rather than six weeks. Long projects multiply the ways it can drift.' },
            { title: 'Structure the group', body: 'Assigned roles, a visible protocol on the table, a product due at a stated time.' },
            { title: 'Train the facilitation', body: 'The tutor asks questions and refuses to answer them. This is a distinct skill and the usual point of failure.' },
            { title: 'Make self-study accountable', body: 'Something each student brings back that is individually identifiable.' },
            { title: 'Close with explicit teaching', body: 'The teacher consolidates the canonical explanation at the end. Leaving the group’s synthesis as the final word is how misconceptions are cemented.' },
          ],
        },
        {
          t: 'example',
          title: 'A two-lesson school version',
          lines: [
            { label: 'Problem', text: '“A town’s river floods twice a year. The council has £2 million and four proposals. Which should they fund?”' },
            { label: 'Lesson 1, steps 1–5', text: 'Clarify, define, brainstorm what they already know about flooding and cost, structure it, and write four questions the group must answer.' },
            { label: 'Between', text: 'Each student answers one question from supplied sources — not an open internet search.' },
            { label: 'Lesson 2, steps 6–7', text: 'Report back, decide, justify against criteria, then the teacher teaches the geography properly and names what the groups missed.' },
          ],
        },
      ],
    },
    {
      id: 'compare',
      title: 'PBL, project-based learning and inquiry',
      blocks: [
        {
          t: 'table',
          head: ['', 'Problem-based', 'Project-based', 'Inquiry'],
          rows: [
            ['Origin', 'Medical education, 1960s', 'Progressive education; Kilpatrick’s project method', 'Science education'],
            ['Driver', 'An ill-structured problem to explain', 'A product to make for an audience', 'A question to investigate'],
            ['Output', 'An explanation and new knowledge', 'An artefact, performance or presentation', 'Findings and a method'],
            ['Typical length', 'One to three sessions', 'Weeks', 'A lesson to a term'],
            ['Risk', 'Groups research the wrong things', 'Craft and presentation displace content', 'Activity without conceptual gain'],
            ['Shared requirement', 'Prior knowledge, structure, facilitation, explicit consolidation', '', ''],
          ],
        },
      ],
    },
  ],
  sources: [
    'Barrows, H. S. (1996). Problem-based learning in medicine and beyond: a brief overview.',
    'Schmidt, H. G., Rotgans, J. I. & Yew, E. H. J. (2011). The process of problem-based learning. Medical Education.',
    'Dochy, F. et al. (2003). Effects of problem-based learning: a meta-analysis. Learning and Instruction.',
    'Hmelo-Silver, C. E., Duncan, R. G. & Chinn, C. A. (2007). Scaffolding and achievement in problem-based and inquiry learning.',
  ],
  related: ['teaching/techniques/active-learning/project-based', 'teaching/taxonomies/levels-of-inquiry', 'teaching/theories/productive-failure', 'teaching/theories/cognitive-load'],
}

export default guide
