import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Traditional apprenticeship works because the work is visible: the apprentice watches the smith, tries, is corrected, and takes on more. Collins, Brown and Newman asked what it would take to teach thinking the same way, given that thinking is invisible. Cognitive apprenticeship is their answer: make expert thought audible, support the learner while they try it, then withdraw.',
  nutshell: [
    'Six methods: **modelling, coaching, scaffolding, articulation, reflection and exploration**, in roughly that order.',
    'The core problem it solves: in academic work the **process is hidden**, so novices copy the product and miss the reasoning.',
    'Design has four parts: **content, method, sequencing and sociology** — including who the learner is working alongside.',
    'Sequencing principles: **global before local, increasing complexity, increasing diversity**.',
    'It is the theory behind think-alouds, worked examples with commentary, writing conferences and lab apprenticeships.',
  ],
  sections: [
    {
      id: 'methods',
      title: 'The six methods',
      blocks: [
        {
          t: 'levels',
          caption: 'Support is heaviest at the top of the list and lightest at the bottom.',
          items: [
            { name: 'Modelling', body: 'The expert performs the task with the thinking said out loud, including false starts: “I don’t know what this question wants yet, so I’ll look at the marks …”.' },
            { name: 'Coaching', body: 'The learner works; the expert watches and intervenes with hints, reminders and feedback at the moment of need.' },
            { name: 'Scaffolding and fading', body: 'Temporary supports — frames, checklists, partial solutions — removed deliberately rather than left in place.' },
            { name: 'Articulation', body: 'The learner says their reasoning out loud or in writing. This is where tacit knowledge becomes available for correction.' },
            { name: 'Reflection', body: 'The learner compares their process with the expert’s or a peer’s, not only their answer.' },
            { name: 'Exploration', body: 'The learner sets their own problems and goals inside the domain. The point of the whole sequence.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The missing middle in most classrooms', text: 'Teachers model and then set independent work. Articulation and reflection are the two most often skipped, and they are the ones that convert a procedure into something the student can steer.' },
      ],
    },
    {
      id: 'thinkaloud',
      title: 'Modelling that actually reveals thinking',
      blocks: [
        { t: 'p', text: 'A think-aloud that only narrates the steps teaches the procedure. A think-aloud that narrates the decisions teaches the expertise: why this method and not that one, what made the problem look familiar, where the risk of error is, how to check.' },
        {
          t: 'example',
          title: 'Two versions of the same model',
          lines: [
            { label: 'Procedural (weak)', text: '“First I write the equation. Then I collect like terms. Then I divide both sides by three.”' },
            { label: 'Expert (strong)', text: '“Before I do anything I look at the shape of this. There are brackets on both sides, so my instinct is to expand — but the right-hand bracket has the same factor, so I can divide first and save work. I’ll check at the end by putting my answer back in, because that is where I usually slip.”' },
            { label: 'Afterwards', text: '“What did I do before I started writing? Why did I not expand? What was I worried about?” Modelling only teaches if the class is asked to notice the decisions.' },
          ],
        },
      ],
    },
    {
      id: 'design',
      title: 'Designing a cognitive apprenticeship',
      blocks: [
        {
          t: 'table',
          head: ['Dimension', 'Questions to answer', 'Classroom form'],
          rows: [
            ['Content', 'What domain knowledge, heuristics, control strategies and learning strategies does the expert use?', 'Teach heuristics explicitly, not just facts and procedures.'],
            ['Method', 'Which of the six methods, and when?', 'Model → coach → scaffold → articulate → reflect → explore.'],
            ['Sequencing', 'Global before local; simple to complex; narrow to diverse.', 'Show the whole task first, even if students can only do part of it.'],
            ['Sociology', 'Who works with whom, and towards what culture?', 'Authentic tasks, a community of practice, peers at different levels, work made public.'],
          ],
        },
        {
          t: 'checklist',
          items: [
            'Students have seen the whole task performed before practising a part of it.',
            'My modelling includes at least one decision point and one mistake.',
            'There is a stage where students explain their process to someone.',
            'Scaffolds have a planned removal date.',
            'Students compare their process, not just their answers.',
            'The final stage asks them to pose their own problem.',
          ],
        },
      ],
    },
    {
      id: 'where',
      title: 'Where it fits best',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Writing', body: 'Teacher composes a paragraph live, including crossing out, before students write theirs. Then a writing conference: the student reads and explains their choices.' },
            { title: 'Mathematics', body: 'Worked example with commentary, then a faded example, then a problem pair, then student-generated problems.' },
            { title: 'Science practicals', body: 'Model the decisions about controls and measurement, not only the method steps.' },
            { title: 'Reading', body: 'Reciprocal teaching: predicting, questioning, clarifying, summarising, with roles handed to students one at a time.' },
            { title: 'Vocational and technical', body: 'Closest to the original: the only change is making the reasoning explicit rather than letting it be absorbed.' },
            { title: 'Research supervision', body: 'The classic case of apprenticeship into a community of practice, and the one that most often fails by leaving the process tacit.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Relationship to gradual release', text: '“I do, we do, you do” is a compressed cognitive apprenticeship. The full model adds articulation, reflection and exploration, and insists that the modelling shows thinking rather than steps.' },
      ],
    },
  ],
  sources: [
    'Collins, A., Brown, J. S. & Newman, S. E. (1989). Cognitive apprenticeship: teaching the crafts of reading, writing and mathematics.',
    'Collins, A., Brown, J. S. & Holum, A. (1991). Cognitive apprenticeship: making thinking visible. American Educator.',
    'Palincsar, A. S. & Brown, A. L. (1984). Reciprocal teaching of comprehension-fostering activities. Cognition and Instruction, 1(2).',
    'Lave, J. & Wenger, E. (1991). Situated Learning. Cambridge University Press.',
  ],
  related: ['teaching/techniques/instruction/modelling', 'teaching/techniques/instruction/i-do-we-do-you-do', 'teaching/theories/situated', 'teaching/techniques/instruction/worked-examples'],
}

export default guide
