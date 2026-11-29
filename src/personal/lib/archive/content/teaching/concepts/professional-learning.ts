import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Schools spend a great deal of time and money on professional development, and most of it changes nothing. The research on what does change practice is unusually consistent, unusually ignored, and awkward: it says that information is cheap, that habits are hard, and that the one-day course is close to useless on its own.',
  nutshell: [
    'Insight is not enough: teachers agreeing with an idea predicts almost nothing about whether they use it.',
    'What works: **sustained over time, subject specific, with practice, feedback and follow-up** — a mechanism, not a format.',
    'Sims and Fletcher-Wood’s mechanism framework: **build insight, motivate, develop technique, embed practice**. Most training does the first two.',
    '**Instructional coaching** has the strongest evidence of any teacher development approach, and is expensive.',
    'Treat professional learning as **behaviour change**, which means goals, cues, repetition, feedback and time.',
  ],
  sections: [
    {
      id: 'why-fails',
      title: 'Why most CPD fails',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'It stops at insight', body: 'A compelling session produces agreement. Agreement does not produce the new behaviour on a wet Thursday in period five, when the old habit is automatic and the new one takes effort.' },
            { title: 'It is generic', body: 'Cross-subject sessions on general pedagogy change less than subject-specific work on how to teach a particular topic to students who find it hard.' },
            { title: 'It is one-off', body: 'Reviews consistently find duration and follow-up among the clearest correlates of effect. A single day is a launch, not a programme.' },
            { title: 'It has no practice', body: 'Teachers are asked to implement something they have never rehearsed. Other skilled professions rehearse before performing.' },
            { title: 'It is not followed up', body: 'Without observation and feedback, implementation decays within weeks, and nobody notices because nobody is looking.' },
            { title: 'Too many things at once', body: 'Three initiatives in one year means none of them reaches automaticity.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The evaluation problem', text: 'CPD is usually evaluated by participant satisfaction, which correlates poorly with learning and not at all with changed practice. Kirkpatrick’s levels are a reminder that reaction is the weakest of four possible measures.' },
      ],
    },
    {
      id: 'mechanisms',
      title: 'The mechanisms that make the difference',
      blocks: [
        {
          t: 'levels',
          caption: 'Sims and Fletcher-Wood’s grouping, drawing on behaviour-change research. Effective programmes contain mechanisms from all four, not just the first two.',
          items: [
            { name: 'Build insight', body: 'Managing cognitive load in the session, revisiting prior learning, presenting evidence. Necessary and the easiest to deliver.' },
            { name: 'Motivate', body: 'Credible source, social norms, goal setting, a clear reason this matters for these students.' },
            { name: 'Develop technique', body: 'Instruction, modelling, rehearsal, feedback. The part most CPD omits entirely.' },
            { name: 'Embed practice', body: 'Prompts, cues, action planning, context-specific repetition, monitoring. How a technique becomes a habit rather than an intention.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Rehearsal feels awkward and works', text: 'Practising a thirty-second explanation or a behaviour script with a colleague, twice, with feedback, produces more change than an hour of discussion. The discomfort is the usual objection and is worth naming and pushing through.' },
      ],
    },
    {
      id: 'coaching',
      title: 'Instructional coaching',
      blocks: [
        { t: 'p', text: 'Coaching — regular, short, one-to-one cycles with a specific action step, observation and feedback — has the best evidence base in teacher development. Kraft, Blazar and Hogan’s meta-analysis found substantial average effects on instruction and smaller but real effects on student attainment, with effects shrinking at scale as programmes grow and coach quality dilutes.' },
        {
          t: 'steps',
          items: [
            { title: '1. Short, frequent cycles', body: 'Fortnightly rather than termly, fifteen to twenty minutes, not a long review meeting.' },
            { title: '2. One action step at a time', body: 'Specific and small enough to do in the next lesson: “pause for three seconds after the question before naming a student”.' },
            { title: '3. Rehearse it in the meeting', body: 'Say it, try it, get feedback, try again. Leaving with a plan is weaker than leaving with a practised move.' },
            { title: '4. Observe briefly and specifically', body: 'Ten minutes watching for the one thing, not an hour judging the lesson.' },
            { title: '5. Separate from appraisal', body: 'Coaching that feeds a performance judgement becomes performance, and the honesty disappears.' },
            { title: '6. Train the coaches', body: 'The common failure at scale. Coaching quality is the active ingredient, not the schedule.' },
          ],
        },
      ],
    },
    {
      id: 'design',
      title: 'Designing a year of professional learning',
      blocks: [
        {
          t: 'checklist',
          items: [
            'One or two priorities for the whole year, aligned with the school improvement plan.',
            'Subject or phase specific wherever possible.',
            'Time in the timetable, not only in twilight sessions.',
            'Rehearsal built into every session, however brief.',
            'A follow-up mechanism named before the first session: coaching, trios, lesson study, drop-ins.',
            'Teacher choice over the specifics within the shared priority.',
            'Evaluation at the level of practice and student work, not of participant satisfaction.',
            'Induction of new staff into the same priorities, with the same support.',
          ],
        },
        {
          t: 'table',
          head: ['Format', 'Evidence', 'Best used for'],
          rows: [
            ['One-day course', 'Weak alone', 'Introducing an idea, if followed up'],
            ['Instructional coaching', 'Strongest', 'Changing specific classroom technique'],
            ['Lesson study', 'Mixed; strong on teacher knowledge', 'Deepening subject pedagogy collaboratively'],
            ['Professional learning communities', 'Depends entirely on structure and focus', 'Sustaining a shared priority over time'],
            ['Reading groups', 'Weak for practice change', 'Building shared language and insight'],
            ['External qualifications', 'Variable', 'Depth for individuals; weak spread to colleagues without a mechanism'],
          ],
        },
      ],
    },
  ],
  sources: [
    'Sims, S. & Fletcher-Wood, H. (2021). Identifying the characteristics of effective teacher professional development. School Effectiveness and School Improvement.',
    'Kraft, M. A., Blazar, D. & Hogan, D. (2018). The effect of teacher coaching on instruction and achievement. Review of Educational Research.',
    'Timperley, H. et al. (2007). Teacher Professional Learning and Development: Best Evidence Synthesis. New Zealand Ministry of Education.',
    'Education Endowment Foundation (2021). Effective Professional Development: guidance report.',
  ],
  related: ['teaching/guides/growth/coaching', 'teaching/concepts/implementation', 'teaching/case-studies/lesson-study-japan', 'teaching/taxonomies/kirkpatrick'],
}

export default guide
