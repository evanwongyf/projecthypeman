import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Malcolm Knowles popularised andragogy — the art of teaching adults — by setting out assumptions about how adult learners differ from children. The assumptions do not survive scrutiny as a theory of development, but as a checklist for designing training, tutoring and adult classes they remain the most useful thing available, and the places where they fail are themselves instructive.',
  nutshell: [
    'Six assumptions: adults need to **know why**, are **self-directing**, bring **experience**, are **ready to learn what life requires**, are **problem-centred**, and are **internally motivated**.',
    'As description, these are **tendencies rather than facts**: plenty of adults want to be told, and plenty of children are self-directing.',
    'Experience is **a resource and an obstacle**: adults have more to connect to and more to unlearn.',
    'The strongest practical implications: **state the purpose, use their problems, respect their expertise, give control over pace and order**.',
    'The novice–expert distinction often matters more than age: an adult beginner needs the same explicit instruction a child beginner does.',
  ],
  sections: [
    {
      id: 'assumptions',
      title: 'The six assumptions, and what each implies',
      blocks: [
        {
          t: 'table',
          head: ['Assumption', 'Design implication', 'Where it breaks'],
          rows: [
            ['Need to know', 'Open with the why and the use, not the syllabus', 'Sometimes the why is only visible after the learning'],
            ['Self-concept as self-directing', 'Offer choices in order, pace, format and depth', 'Anxious or novice learners often want direction, and say so'],
            ['Role of experience', 'Elicit it, use it as examples, let them teach each other', 'Experience can be wrong; expertise in one area can block learning in another'],
            ['Readiness tied to life role', 'Tie content to the job, the exam, the child, the task at hand', 'Readiness can be created by a good hook; it is not purely given'],
            ['Problem-centred orientation', 'Organise around tasks and cases rather than topics', 'Some foundational content has to precede the problems'],
            ['Internal motivation', 'Appeal to competence, autonomy, progression', 'Many adult learners are there because an employer or a visa requires it'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Andragogy is not a pedagogy for adults only', text: 'Knowles himself later softened the dichotomy, describing andragogy and pedagogy as a continuum rather than two kinds of human. Most of his recommendations are simply good teaching, and most work with teenagers too.' },
      ],
    },
    {
      id: 'design',
      title: 'Designing a session for adults',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Establish the why in the first three minutes', body: 'The problem this solves, what they will be able to do, and what it costs them not to know it.' },
            { title: '2. Find out what is in the room', body: 'A quick audit of experience and expectations. Adults resent being taught what they already know far more than children do.' },
            { title: '3. Use their cases', body: 'Ask for a real problem from the group and work it. It is both motivating and a diagnostic of level.' },
            { title: '4. Keep exposition short', body: 'Ten to fifteen minutes, then do something. Adult attention is not longer than a teenager’s; it is just better disguised.' },
            { title: '5. Give control where you can', body: 'Choice of task, order of modules, depth of extension. Control over pace matters most to adults juggling work and family.' },
            { title: '6. Protect dignity', body: 'Public error is more costly to an adult with a professional identity. Use private practice, pairs and low-stakes retrieval.' },
            { title: '7. End with application', body: 'What will you do differently on Monday, written down. Transfer does not happen because the session was enjoyable.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The returning learner', text: 'Many adult learners carry a bad school experience, and the room itself can trigger it. Avoid the markers of school — hands up, public correction, red pen — in the first sessions, and get an early success on the board.' },
      ],
    },
    {
      id: 'theory',
      title: 'What sits behind it',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Mezirow: transformative learning', body: 'Adults change their frames of reference through disorienting dilemmas and critical reflection. The deeper account of what Knowles described procedurally.' },
            { title: 'Kolb: experiential learning', body: 'Concrete experience, reflective observation, abstract conceptualisation, active experimentation — the cycle most adult training is loosely built on.' },
            { title: 'Schön: the reflective practitioner', body: 'Professional knowledge is largely tacit and built in action; training should work on reflection-in-action, not only on propositional knowledge.' },
            { title: 'Lave and Wenger: communities of practice', body: 'Much adult learning at work is participation, not instruction. The curriculum is partly the community.' },
            { title: 'Cognitive load theory', body: 'The constraint that applies equally at every age. Adult novices need worked examples as much as children do.' },
            { title: 'Self-determination theory', body: 'Explains the motivational claims of andragogy more precisely, and with better evidence.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Evidence status', text: 'Andragogy has been criticised for decades as a set of assumptions rather than a tested theory, and comparative studies do not support a sharp adult–child divide. It persists because the design advice it generates is sound, even where the theory behind it is not.' },
      ],
    },
  ],
  sources: [
    'Knowles, M. S. (1980). The Modern Practice of Adult Education: From Pedagogy to Andragogy.',
    'Knowles, M. S., Holton, E. F. & Swanson, R. A. (2020). The Adult Learner, 9th edition.',
    'Merriam, S. B. & Baumgartner, L. M. (2020). Learning in Adulthood, 4th edition.',
    'Taylor, B. & Kroth, M. (2009). Andragogy’s transition into the future. Journal of Adult Education.',
  ],
  related: ['teaching/guides/contexts/adults', 'teaching/theories/transformative-learning', 'teaching/theories/experiential', 'teaching/theories/situated'],
}

export default guide
