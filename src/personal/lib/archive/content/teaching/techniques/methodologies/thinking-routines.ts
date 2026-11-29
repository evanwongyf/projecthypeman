import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Harvard’s Project Zero built a collection of short, repeatable structures that give students a way into thinking that would otherwise stay implicit: look closely, reason with evidence, consider other viewpoints, wonder. A routine is three or four steps, takes five to fifteen minutes, works in any subject, and becomes more useful the more often the same one is used.',
  nutshell: [
    'A routine is **short, repeatable, usable across subjects, and about a specific thinking move**.',
    'The power comes from **repetition**: a routine used twenty times becomes a habit of mind; used once it is an activity.',
    'Three roles: **tools** for thinking, **structures** for discussion, and **patterns** that become dispositions.',
    'They **make thinking visible** — to the teacher as assessment, and to the student as metacognition.',
    'Weakness: they are **content-free scaffolds**, so with thin knowledge they produce thin thinking. Pair with substantial material.',
  ],
  sections: [
    {
      id: 'core',
      title: 'The routines worth learning first',
      blocks: [
        {
          t: 'table',
          head: ['Routine', 'Steps', 'Thinking move', 'Good for'],
          rows: [
            ['See, Think, Wonder', 'What do you see? What do you think about it? What does it make you wonder?', 'Observation before interpretation', 'Images, sources, data, artefacts, a first encounter with anything'],
            ['Think, Puzzle, Explore', 'What do you think you know? What puzzles you? How could we explore it?', 'Activating and auditing prior knowledge', 'Starting a unit'],
            ['I used to think… Now I think…', 'Two sentences, written', 'Tracking conceptual change', 'Ending a unit; after a demonstration that overturned a prediction'],
            ['Claim, Support, Question', 'Make a claim, give support, raise a question it leaves open', 'Reasoning with evidence', 'History, science, English, any argument'],
            ['Circle of Viewpoints', 'Choose a perspective, speak as it, state what it would want to know', 'Perspective taking', 'Ethics, history, literature, geography disputes'],
            ['Connect, Extend, Challenge', 'How does this connect to what you knew? What extended your thinking? What challenges you?', 'Integration', 'After reading or a lesson sequence'],
            ['What makes you say that?', 'Any claim, followed by the question', 'Justification', 'Everywhere, all the time'],
            ['Headlines', 'Write a newspaper headline capturing the core of the topic', 'Summarising to the essential', 'End of a lesson or unit'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Pick three and use them to death', text: 'The common error is collecting routines. A department that uses See-Think-Wonder, Claim-Support-Question and I-used-to-think consistently across two years will get more from them than one that tries thirty once each.' },
      ],
    },
    {
      id: 'visible',
      title: 'Making thinking visible as assessment',
      blocks: [
        { t: 'p', text: 'Ritchhart’s argument is that thinking is invisible by default, so teachers assess products and students never see what good thinking looks like. A routine externalises it: the sentence stems, the written claims and the displayed responses are both the scaffold and the evidence.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'As formative assessment', body: '“I used to think… now I think…” written at the end of a unit tells you precisely which misconceptions were overturned and which survived, in two minutes of reading.' },
            { title: 'As a record', body: 'Displayed thinking from earlier in the year lets a class see how their collective understanding changed — rare, and powerful.' },
            { title: 'As a model', body: 'Students see how their peers reason, which is where most of them learn what an acceptable argument looks like.' },
            { title: 'As metacognition', body: 'Naming the move — “we are observing before interpreting” — teaches the move, not just the content.' },
            { title: 'For language learners', body: 'Fixed stems reduce the language demand of participating in reasoning.' },
            { title: 'For the teacher', body: 'They reveal what students actually did with the lesson, which is frequently not what the lesson intended.' },
          ],
        },
      ],
    },
    {
      id: 'culture',
      title: 'Cultures of thinking: the eight forces',
      blocks: [
        { t: 'p', text: 'Ritchhart argues routines alone will not change a classroom, and lists the forces that shape whether thinking is valued in a room: expectations, language, time, modelling, opportunities, routines, interactions and the physical environment. The routines are one of eight.' },
        {
          t: 'checklist',
          items: [
            'Expectations: do I say I want learning, or understanding, or thinking? Students act on what is expected.',
            'Language: do I use the vocabulary of thinking — claim, evidence, interpret, consider — routinely?',
            'Time: is there enough of it for thinking to happen, or does pace prevent it?',
            'Modelling: do students see me think, including when I am unsure?',
            'Opportunities: are the tasks ones that require thinking, or ones that can be completed by following instructions?',
            'Interactions: are students’ ideas taken up and built on, or evaluated and dropped?',
            'Environment: is thinking displayed on the walls, or only finished work?',
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The content caveat', text: 'Thinking routines are structures for thinking about something. Used with thin material, they produce fluent-sounding vacancy — the same criticism that applies to generic critical-thinking programmes. The routine is the vessel; the curriculum has to fill it.' },
      ],
    },
  ],
  sources: [
    'Ritchhart, R., Church, M. & Morrison, K. (2011). Making Thinking Visible. Jossey-Bass.',
    'Ritchhart, R. (2015). Creating Cultures of Thinking.',
    'Project Zero, Harvard Graduate School of Education. Thinking Routines Toolbox.',
    'Willingham, D. T. (2007). Critical thinking: why is it so hard to teach? American Educator.',
  ],
  related: ['teaching/techniques/questioning/discussion-protocols', 'teaching/techniques/learning-strategies/metacognition', 'teaching/theories/conceptual-change', 'teaching/techniques/methodologies/philosophy-for-children'],
}

export default guide
