import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Ron Berger’s classroom practice rests on a simple and uncomfortable idea: most school work is produced once, handed in, graded and forgotten, and almost nothing in that cycle teaches a student what excellent looks like or how to get there. Critique and multiple drafts replace it with a cycle in which work is improved publicly against models until it is genuinely good.',
  nutshell: [
    'Three rules for critique: **be kind, be specific, be helpful** — taught and enforced, not assumed.',
    'Work is drafted **multiple times**, with critique between drafts and a model of excellence visible throughout.',
    '**Austin’s Butterfly** is the canonical demonstration: a six-year-old’s drawing across six drafts, transformed by peer critique alone.',
    'The aim is a **culture of craftsmanship**: beautiful work, produced for a real audience, kept as a standard for next year.',
    'It is expensive in time, so use it on **a few pieces that matter**, not on everything.',
  ],
  sections: [
    {
      id: 'cycle',
      title: 'The cycle',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Study models', body: 'Examine exemplars — professional, or from previous years — and build the criteria from them together. Students who have not seen excellence cannot aim at it.' },
            { title: '2. First draft', body: 'Quick, and explicitly understood as a first draft. Naming it removes the fear of producing something imperfect.' },
            { title: '3. Critique', body: 'Gallery critique with the whole class, or structured peer critique in pairs, against the agreed criteria and the three rules.' },
            { title: '4. Redraft', body: 'Act on the critique. The redraft is where the learning happens and is the step most often cut for time.' },
            { title: '5. Repeat', body: 'Two to six drafts depending on the piece. Keep every draft; the sequence is the evidence of learning.' },
            { title: '6. Public finish', body: 'Display, perform, publish or send. A real audience raises the standard more reliably than any mark scheme.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Austin’s Butterfly', text: 'Berger’s widely shown example: a first-grader draws a butterfly from a photograph, receives specific peer critique — “the wings are more triangular”, “look at the shape again” — and redraws six times. The sixth is strikingly accurate. Show it to a class before starting; it makes the case faster than an explanation.' },
      ],
    },
    {
      id: 'critique',
      title: 'Running critique so it works',
      blocks: [
        {
          t: 'table',
          head: ['Format', 'How', 'Best for'],
          rows: [
            ['Gallery critique', 'All work displayed, silent viewing, then whole-class comments on two or three pieces', 'Establishing the standard early in a project'],
            ['Pair critique', 'Structured protocol, criteria sheet, written feedback', 'Routine use; every student gets feedback'],
            ['Fishbowl critique', 'One piece critiqued in front of the class while others observe the process', 'Teaching how to critique'],
            ['Silent written critique', 'Work circulates with sticky notes', 'Including quieter students; producing volume of feedback'],
            ['Expert critique', 'An outside professional comments', 'Raising stakes and standards at the start of a long project'],
          ],
        },
        {
          t: 'example',
          title: 'Teaching the three rules',
          lines: [
            { label: 'Be kind', text: 'Not “it’s nice”. Kind means honest in a way the person can hear: “the opening does not grab me yet” rather than “this is boring”.' },
            { label: 'Be specific', text: 'Not “add more detail”. Specific means “in paragraph two, you say the room was scary — show one thing in the room that made it so.”' },
            { label: 'Be helpful', text: 'Not “I would have done it differently”. Helpful means the writer knows what to do next.' },
            { label: 'Model the failure', text: 'Give three bad critiques and ask the class what is wrong with each. Faster than explaining the rules.' },
          ],
        },
      ],
    },
    {
      id: 'why',
      title: 'Why it works, and the risks',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The model does the heavy lifting', body: 'Students cannot improve towards a standard they have not seen. Exemplars plus co-constructed criteria is the best-evidenced part of the approach.' },
            { title: 'Feedback that is acted on', body: 'The redraft is what distinguishes this from marking. Feedback that is never used is a cost with no return.' },
            { title: 'Error becomes normal', body: 'When the first draft is expected to be weak, the fear that stops students starting disappears.' },
            { title: 'A real audience', body: 'Work going somewhere outside the book changes effort more than grades do.' },
            { title: 'Risk: social cost', body: 'Public critique can humiliate. Train the rules hard, start with teacher work or anonymous work, and never critique a struggling student’s piece first.' },
            { title: 'Risk: time', body: 'Six drafts of everything is impossible. Choose two or three pieces a year to take all the way; do the rest normally.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Relation to feedback research', text: 'Hattie and Timperley’s finding that feedback is powerful but variable is explained partly here: feedback at the task and process level, acted on in a redraft, is the version that works. Feedback as a grade plus a comment, filed away, is the version that does not.' },
      ],
    },
  ],
  sources: [
    'Berger, R. (2003). An Ethic of Excellence. Heinemann.',
    'Berger, R., Rugen, L. & Woodfin, L. (2014). Leaders of Their Own Learning. EL Education.',
    'Hattie, J. & Timperley, H. (2007). The power of feedback. Review of Educational Research.',
    'Wiliam, D. (2011). Embedded Formative Assessment.',
  ],
  related: ['teaching/assessment/feedback', 'teaching/assessment/self-peer', 'teaching/assessment/rubrics', 'teaching/techniques/active-learning/project-based'],
}

export default guide
