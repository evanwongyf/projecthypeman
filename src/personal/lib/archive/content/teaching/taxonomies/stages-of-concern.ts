import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Every school change — a new scheme, a new platform, a new behaviour policy — meets a staff room full of people at different stages of worry. The Concerns-Based Adoption Model, developed by Hall and Hord, describes seven stages of concern teachers move through, and makes the point that an answer aimed at the wrong stage is heard as noise.',
  nutshell: [
    'Seven stages: **awareness, informational, personal, management, consequence, collaboration, refocusing**.',
    'Early concerns are about **self**, then about **the task**, and only then about **impact on students**.',
    'Leaders usually communicate at the consequence stage while most staff are at the personal and management stages.',
    'CBAM also offers **levels of use** (non-use to renewal) and **innovation configurations** (what it actually looks like in practice).',
    'The practical rule: **answer the concern people have**, not the one you wish they had.',
  ],
  sections: [
    {
      id: 'stages',
      title: 'The seven stages of concern',
      blocks: [
        {
          t: 'levels',
          caption: 'The typical question at each stage, and the response that moves it on.',
          items: [
            { name: '0 Awareness', body: '“I’ve heard nothing about this.” Response: tell them, briefly, why it exists and what will change.' },
            { name: '1 Informational', body: '“What is it, exactly?” Response: clear description, examples, no sales pitch, no jargon.' },
            { name: '2 Personal', body: '“What does this mean for me? Am I going to look incompetent? Does my workload go up?” Response: honesty about time, support and judgement — the stage most often skipped and most often fatal.' },
            { name: '3 Management', body: '“How do I fit this into Tuesday period four?” Response: logistics, templates, protected time, reduced elsewhere.' },
            { name: '4 Consequence', body: '“Is it working for my students?” Response: data, exemplars, and permission to adapt.' },
            { name: '5 Collaboration', body: '“What is everyone else doing that works?” Response: structured sharing, observation, co-planning.' },
            { name: '6 Refocusing', body: '“I have a better version.” Response: take it seriously — this is where improvement actually comes from.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The mismatch that sinks initiatives', text: 'A leader presents research evidence (stage 4) to staff who are asking whether they will be judged on this in their next observation (stage 2). The evidence is not refuted; it is simply not the question being asked, and the initiative is read as not listening.' },
      ],
    },
    {
      id: 'diagnosis',
      title: 'Finding out where people are',
      blocks: [
        {
          t: 'example',
          title: 'One open question, read for stage',
          lines: [
            { label: 'Ask', text: '“When you think about the new approach, what are you concerned about?” Then stop talking.' },
            { label: '“I don’t really know what it involves.”', text: 'Informational.' },
            { label: '“I just don’t have the time, and my results are fine.”', text: 'Personal — note the defensiveness, not the argument.' },
            { label: '“Where does it go in a fifty-minute lesson with a practical?”', text: 'Management.' },
            { label: '“Has it worked anywhere with our intake?”', text: 'Consequence.' },
            { label: '“Can I see someone doing it?”', text: 'Collaboration.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Stage 2 needs a named answer', text: 'Personal concerns dissolve when three things are explicit: how long the learning curve is, what support exists, and whether people will be judged on it while learning. Leave any one vague and the concern stays.' },
      ],
    },
    {
      id: 'levels-of-use',
      title: 'Levels of use, and innovation configurations',
      blocks: [
        {
          t: 'table',
          head: ['Level of use', 'What you would see'],
          rows: [
            ['Non-use', 'No action, no intention'],
            ['Orientation', 'Reading, asking, attending briefings'],
            ['Preparation', 'Planning a first attempt with a date'],
            ['Mechanical use', 'Clumsy, step-by-step, teacher focused on themselves'],
            ['Routine', 'Stable use, no changes being made'],
            ['Refinement', 'Adjusting it to improve student outcomes'],
            ['Integration', 'Coordinating with colleagues for collective effect'],
            ['Renewal', 'Seeking a major modification or a better alternative'],
          ],
          caption: 'Mechanical use is the stage where initiatives are judged and abandoned. It is also the stage where everyone is, six weeks in.',
        },
        { t: 'p', text: 'An innovation configuration map sets out, in a table, what the practice looks like at ideal, acceptable and unacceptable levels — in observable terms. It prevents the common outcome where everyone agrees they are doing the new thing and no two classrooms look alike.' },
      ],
    },
    {
      id: 'leading',
      title: 'Leading a change with the model',
      blocks: [
        {
          t: 'checklist',
          items: [
            'The change is described in observable terms, with examples of acceptable variation.',
            'Staff concerns were surveyed before launch, not after.',
            'Personal concerns were answered explicitly, including the workload trade and the appraisal question.',
            'Something was removed to make room.',
            'Mechanical-use stage is anticipated out loud: “the first half term will feel clunky; that is expected”.',
            'Early adopters are used for collaboration, not held up as a standard.',
            'The initiative is reviewed on impact data at a pre-agreed point, with a real option to stop.',
          ],
        },
        { t: 'quote', text: 'Change is a process, not an event — and the unit of change is the individual.', by: 'Hall and Hord, the two claims CBAM rests on' },
      ],
    },
  ],
  sources: [
    'Hall, G. E. & Hord, S. M. (2020). Implementing Change: Patterns, Principles and Potholes, 5th edition.',
    'Fuller, F. F. (1969). Concerns of teachers: a developmental conceptualisation. American Educational Research Journal, 6(2).',
    'George, A. A., Hall, G. E. & Stiegelbauer, S. M. (2006). Measuring Implementation in Schools: the Stages of Concern Questionnaire.',
    'Education Endowment Foundation (2019). Putting evidence to work: a school’s guide to implementation.',
  ],
  related: ['teaching/concepts/school-leadership', 'teaching/concepts/school-climate-and-culture', 'teaching/taxonomies/kirkpatrick', 'teaching/case-studies/lesson-study-japan'],
}

export default guide
