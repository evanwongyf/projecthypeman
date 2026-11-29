import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Service learning joins community service to curriculum: students do something genuinely useful for other people, and the experience is deliberately connected to what they are learning and reflected on afterwards. Done well it produces civic and personal outcomes that are hard to achieve any other way. Done badly it is unpaid labour with a worksheet, or a photo opportunity that teaches students that helping is a performance.',
  nutshell: [
    'Four non-negotiables: a **real community need**, a **curriculum link**, **student voice in the design**, and **structured reflection**.',
    'Not the same as volunteering: the **academic connection and the reflection** are what make it learning.',
    'Best-evidenced outcomes: **civic engagement, social responsibility, attitudes to school and to others**; attainment effects are smaller and inconsistent.',
    'The main ethical risk is **using a community as a teaching resource**: reciprocity has to be designed in.',
    'Singapore’s **Values in Action** and the International Baccalaureate’s **CAS** are two large institutional versions.',
  ],
  sections: [
    {
      id: 'elements',
      title: 'What distinguishes it from a charity week',
      blocks: [
        {
          t: 'table',
          head: ['', 'Volunteering', 'Field trip', 'Service learning'],
          rows: [
            ['Primary beneficiary', 'The community', 'The student', 'Both, by design'],
            ['Curriculum link', 'Usually none', 'Usually present', 'Explicit and assessed'],
            ['Student role in design', 'Low', 'Low', 'Substantial'],
            ['Reflection', 'Incidental', 'Sometimes', 'Structured, before, during and after'],
            ['Duration', 'One-off or ongoing', 'One-off', 'Sustained enough to see consequences'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The reciprocity test', text: 'Ask the partner organisation what they get, in their own words, and whether they would ask for it again. If the honest answer is “it was nice for the children”, it is not service learning yet.' },
      ],
    },
    {
      id: 'cycle',
      title: 'The cycle',
      blocks: [
        {
          t: 'cycle',
          caption: 'The IPARD cycle used in many school programmes, including variants of Singapore’s Values in Action.',
          items: [
            { name: 'Investigate', body: 'Students identify and research a real need, with data rather than assumption. This stage prevents the common error of solving a problem nobody had.' },
            { name: 'Prepare and plan', body: 'Learn what is needed: the subject knowledge, the practical skills, the partner’s constraints, the safety requirements.' },
            { name: 'Act', body: 'Carry it out, with students holding real responsibility and real deadlines.' },
            { name: 'Reflect', body: 'Structured, repeated, and not only at the end: what happened, what it means, what I now think differently.' },
            { name: 'Demonstrate', body: 'Share the learning and the outcome with an audience: the partner, the school, the community.' },
          ],
        },
        {
          t: 'example',
          title: 'Reflection prompts that produce more than “it was fun”',
          lines: [
            { label: 'What?', text: 'What happened, factually? What did you do and what did others do?' },
            { label: 'So what?', text: 'What did it tell you about the issue, the people involved, and yourself? What surprised you?' },
            { label: 'Now what?', text: 'What would you change? What does this mean for what you do next?' },
            { label: 'Subject link', text: 'Which idea from the unit explains something you saw? Where did the theory not fit?' },
            { label: 'Uncomfortable question', text: 'Who benefited most — them or us? What does that tell you?' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'Evidence',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Civic outcomes', body: 'The strongest findings: increased civic knowledge, intention to vote and volunteer, and sense of social responsibility, with some long-run follow-ups.' },
            { title: 'Social and personal', body: 'Improvements in self-efficacy, attitudes to school and to other groups; meta-analyses report small to moderate effects.' },
            { title: 'Academic', body: 'Small average effects at best, larger where the curriculum link is tight and the task genuinely requires the subject knowledge.' },
            { title: 'Quality dependence', body: 'Effects track programme quality closely: duration, student voice, reflection quality and genuine partnership. Weak programmes show nothing.' },
            { title: 'Equity caution', body: 'Programmes can reinforce a “helper and helped” divide. Working *with* rather than *for* a community, and including students from that community, changes the dynamic.' },
            { title: 'Assessment', body: 'Assess the learning — the knowledge, the reflection, the analysis — not the hours served or the money raised.' },
          ],
        },
      ],
    },
    {
      id: 'running',
      title: 'Running one',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Start from the partner’s stated need, not from a classroom brainstorm.',
            'Give students real decisions, including ones you would have made differently.',
            'Build reflection into every session, in writing as well as discussion.',
            'Keep it long enough for students to see a consequence.',
            'Thank and feed back to the partner, and ask what to do differently.',
          ],
          dont: [
            'Treat a sponsored event as service learning; fundraising is not the same as service.',
            'Take photographs of vulnerable people for the school newsletter.',
            'Design a project that depends on students being more competent than they are.',
            'Let one-off charity days substitute for sustained engagement and call it values education.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'In Singapore and the IB', text: 'Values in Action is a compulsory part of Singapore schooling, and the IB requires Creativity, Activity, Service with reflective documentation. Both face the same risk: a requirement to log hours turns service into compliance. The quality features above are what separate the programmes that work from the ones that are endured.' },
      ],
    },
  ],
  sources: [
    'Billig, S. H. (2000). Research on K-12 school-based service-learning. Phi Delta Kappan.',
    'Celio, C. I., Durlak, J. & Dymnicki, A. (2011). A meta-analysis of the impact of service-learning on students. Journal of Experiential Education.',
    'Ministry of Education Singapore. Values in Action guidance.',
    'International Baccalaureate. Creativity, Activity, Service guide.',
  ],
  related: ['teaching/techniques/methodologies/outdoor-learning', 'teaching/philosophies/critical-pedagogy', 'teaching/concepts/twenty-first-century-competencies', 'teaching/techniques/active-learning/project-based'],
}

export default guide
